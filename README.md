# EduControl – Proyecto final Interfaces 3

Sistema académico con Angular 20, Node.js + Express y MySQL. Incluye tres roles: ADMINISTRADOR, DOCENTE y ALUMNO. La tabla `asignacion_curso` fue excluida; cada curso tiene un docente responsable mediante `curso.id_docente`.

## Requisitos
- Node.js 20.19+ (recomendado) y npm
- Angular CLI 20 (`npm install -g @angular/cli@20`)
- MySQL 8+

## 1. Base de datos
1. Crear/importar la base ejecutando `database/educontrol.sql` en MySQL Workbench.
2. El script crea `educontrol_db`, sus 8 tablas, relaciones e índices, además de roles y usuarios demo.

## 2. Backend
```bash
cd backend
cp .env.example .env
# Edita DB_HOST, DB_USER, DB_PASSWORD y JWT_SECRET
npm install
npm run dev
```
API: `http://localhost:3000/api`. Health: `http://localhost:3000/api/health`.

Usuarios de demostración (contraseña para todos: `Demo123*`):
- admin@educontrol.test
- docente@educontrol.test
- alumno@educontrol.test

Los usuarios demo se crean en SQL con un hash bcrypt válido para `password`.

## 3. Frontend
En otra terminal:
```bash
cd frontend
npm install
npm start
```
Abrir `http://localhost:4200`.

## Funcionalidades incluidas
- Login con JWT, almacenamiento de token y perfil.
- Guards de autenticación y rol.
- Dashboard administrativo.
- CRUD genérico de usuarios, docentes, alumnos, secciones, cursos, matrículas y notas.
- Consulta de cursos y notas para alumno; consulta de cursos/alumnos y gestión de notas para docente.
- Lazy loading de áreas funcionales.
- API REST con validación básica, consultas parametrizadas y contraseñas bcrypt.

## Notas de implementación
- El CRUD de usuarios está restringido al administrador; la API nunca devuelve `password_hash`.
- Los docentes solo pueden gestionar notas de sus cursos y los alumnos solo consultan sus propios cursos/notas.
- Para simplificar el entorno académico, los formularios del frontend son formularios JSON básicos; se pueden adaptar visualmente según la rúbrica.
- Cambia los usuarios demo y `JWT_SECRET` antes de cualquier despliegue.
