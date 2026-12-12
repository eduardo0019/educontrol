const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email y contraseña son obligatorios' });
    const [rows] = await db.execute(
      `SELECT u.id_usuario,u.nombre,u.apellido,u.email,u.password_hash,u.estado,r.nombre_rol
       FROM usuario u JOIN rol r ON r.id_rol=u.id_rol WHERE u.email=? LIMIT 1`, [email]
    );
    const user = rows[0];
    if (!user || !user.estado || !(await bcrypt.compare(password, user.password_hash)))
      return res.status(401).json({ message: 'Credenciales incorrectas' });
    const payload = { id: user.id_usuario, rol: user.nombre_rol, nombre: user.nombre, apellido: user.apellido, email: user.email };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '8h' });
    res.json({ token, user: payload });
  } catch (e) { next(e); }
};
exports.me = (req, res) => res.json({ user: req.user });
