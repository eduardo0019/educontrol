# API REST – EduControl

Todas las rutas excepto login y health requieren `Authorization: Bearer <token>`.

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/auth/login` | Iniciar sesión `{email,password}` |
| GET | `/api/auth/me` | Perfil del token |
| GET | `/api/usuarios` | Listar usuarios (admin) |
| GET/POST | `/api/docentes` | Consultar/crear docentes |
| GET/POST | `/api/alumnos` | Consultar/crear alumnos |
| GET/POST | `/api/secciones` | Consultar/crear secciones |
| GET/POST | `/api/cursos` | Consultar/crear cursos |
| GET/POST | `/api/matriculas` | Consultar/crear matrículas |
| GET/POST | `/api/notas` | Consultar/crear notas |
| PUT | `/api/:recurso/:id` | Actualizar registro (admin) |
| DELETE | `/api/:recurso/:id` | Eliminar registro (admin) |

Recursos: `usuarios`, `docentes`, `alumnos`, `secciones`, `cursos`, `matriculas`, `notas`.

Los nombres de campos del cuerpo JSON coinciden con las columnas SQL. Para crear usuario se envía `password` en lugar de `password_hash`.
