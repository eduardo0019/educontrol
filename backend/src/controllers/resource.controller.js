const db = require('../config/db');

const resources = {
  usuarios: { table: 'usuario', pk: 'id_usuario', roles: ['ADMINISTRADOR'],
    columns: ['dni','nombre','apellido','email','estado','id_rol'], secret: true },
  docentes: { table: 'docente', pk: 'id_docente', roles: ['ADMINISTRADOR'],
    columns: ['id_usuario','especialidad','grado_academico','telefono'] },
  alumnos: { table: 'alumno', pk: 'id_alumno', roles: ['ADMINISTRADOR','DOCENTE'],
    columns: ['id_usuario','dni_apoderado','telefono','fecha_nacimiento'] },
  secciones: { table: 'seccion', pk: 'id_seccion', roles: ['ADMINISTRADOR'],
    columns: ['nombre_seccion','periodo_academico','capacidad_maxima','estado'] },
  cursos: { table: 'curso', pk: 'id_curso', roles: ['ADMINISTRADOR','DOCENTE','ALUMNO'],
    columns: ['id_seccion','id_docente','nombre','descripcion','estado'] },
  matriculas: { table: 'matricula', pk: 'id_matricula', roles: ['ADMINISTRADOR'],
    columns: ['id_alumno','id_seccion','fecha_matricula','estado'] },
  notas: { table: 'nota_curso', pk: 'id_nota', roles: ['ADMINISTRADOR','DOCENTE','ALUMNO'],
    columns: ['id_curso','id_alumno','nombre_evaluacion','calificacion','ponderacion'] }
};

function config(req, res) {
  const cfg = resources[req.params.resource];
  if (!cfg) { res.status(404).json({ message: 'Recurso no encontrado' }); return null; }
  if (!cfg.roles.includes(req.user.rol)) { res.status(403).json({ message: 'Acceso denegado' }); return null; }
  return cfg;
}
exports.list = async (req, res, next) => {
  try {
    const c = config(req,res); if (!c) return;
    let sql = `SELECT * FROM ${c.table}`;
    const params = [];
    if (req.user.rol === 'DOCENTE' && req.params.resource === 'cursos') {
      sql += ' WHERE id_docente = (SELECT id_docente FROM docente WHERE id_usuario = ?)';
      params.push(req.user.id);
    } else if (req.user.rol === 'ALUMNO' && req.params.resource === 'cursos') {
      sql += ' WHERE id_seccion IN (SELECT m.id_seccion FROM matricula m JOIN alumno a ON a.id_alumno=m.id_alumno WHERE a.id_usuario=?)';
      params.push(req.user.id);
    } else if (req.user.rol === 'ALUMNO' && req.params.resource === 'notas') {
      sql += ' WHERE id_alumno = (SELECT id_alumno FROM alumno WHERE id_usuario=?)'; params.push(req.user.id);
    } else if (req.user.rol === 'DOCENTE' && req.params.resource === 'notas') {
      sql += ' WHERE id_curso IN (SELECT c.id_curso FROM curso c JOIN docente d ON d.id_docente=c.id_docente WHERE d.id_usuario=?)'; params.push(req.user.id);
    }
    const [rows] = await db.execute(sql, params);
    if (c.secret) rows.forEach(r => delete r.password_hash);
    res.json(rows);
  } catch(e) { next(e); }
};
exports.create = async (req,res,next) => {
  try {
    const c=config(req,res); if(!c) return;
    const teacherNote = req.params.resource === 'notas' && req.user.rol === 'DOCENTE';
    if (req.user.rol !== 'ADMINISTRADOR' && !teacherNote) return res.status(403).json({message:'No tienes permisos para crear este registro'});
    const body={...req.body};
    if (teacherNote) {
      const [owned] = await db.execute('SELECT id_curso FROM curso WHERE id_curso=? AND id_docente=(SELECT id_docente FROM docente WHERE id_usuario=?)',[body.id_curso,req.user.id]);
      if (!owned.length) return res.status(403).json({message:'Solo puedes registrar notas en tus cursos'});
    }
    if (c.secret) {
      if (!body.password) return res.status(400).json({message:'La contraseña es obligatoria'});
      body.password_hash = await require('bcryptjs').hash(body.password,10); delete body.password;
    }
    const keys=Object.keys(body).filter(k=>c.columns.includes(k) || (c.secret && k==='password_hash'));
    if (!keys.length) return res.status(400).json({message:'No hay campos válidos'});
    const vals=keys.map(k=>body[k]);
    const [result]=await db.execute(`INSERT INTO ${c.table} (${keys.join(',')}) VALUES (${keys.map(()=>'?').join(',')})`,vals);
    res.status(201).json({id:result.insertId,message:'Registro creado'});
  } catch(e) { next(e); }
};
exports.update = async (req,res,next) => {
  try {
    const c=config(req,res); if(!c) return;
    const teacherNote = req.params.resource === 'notas' && req.user.rol === 'DOCENTE';
    if(req.user.rol!=='ADMINISTRADOR' && !teacherNote) return res.status(403).json({message:'Solo administrador'});
    if (teacherNote) {
      const [owned] = await db.execute('SELECT id_nota FROM nota_curso n JOIN curso c ON c.id_curso=n.id_curso JOIN docente d ON d.id_docente=c.id_docente WHERE n.id_nota=? AND d.id_usuario=?',[req.params.id,req.user.id]);
      if (!owned.length) return res.status(403).json({message:'No puedes modificar esta nota'});
    }
    const body={...req.body};
    if(c.secret && body.password){body.password_hash=await require('bcryptjs').hash(body.password,10);delete body.password;}
    const keys=Object.keys(body).filter(k=>c.columns.includes(k) || (c.secret && k==='password_hash'));
    if(!keys.length) return res.status(400).json({message:'No hay campos válidos'});
    const vals=keys.map(k=>body[k]); vals.push(req.params.id);
    const [result]=await db.execute(`UPDATE ${c.table} SET ${keys.map(k=>`${k}=?`).join(',')} WHERE ${c.pk}=?`,vals);
    res.json({affectedRows:result.affectedRows,message:'Registro actualizado'});
  } catch(e){next(e);}
};
exports.remove = async (req,res,next) => {
  try {
    const c=config(req,res); if(!c) return;
    const teacherNote = req.params.resource === 'notas' && req.user.rol === 'DOCENTE';
    if(req.user.rol!=='ADMINISTRADOR' && !teacherNote) return res.status(403).json({message:'Solo administrador'});
    if (teacherNote) {
      const [owned] = await db.execute('SELECT id_nota FROM nota_curso n JOIN curso c ON c.id_curso=n.id_curso JOIN docente d ON d.id_docente=c.id_docente WHERE n.id_nota=? AND d.id_usuario=?',[req.params.id,req.user.id]);
      if (!owned.length) return res.status(403).json({message:'No puedes eliminar esta nota'});
    }
    const [result]=await db.execute(`DELETE FROM ${c.table} WHERE ${c.pk}=?`,[req.params.id]);
    res.json({affectedRows:result.affectedRows,message:'Registro eliminado'});
  } catch(e){next(e);}
};
