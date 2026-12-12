CREATE DATABASE IF NOT EXISTS educontrol_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE educontrol_db;

CREATE TABLE rol (
  id_rol INT AUTO_INCREMENT PRIMARY KEY,
  nombre_rol VARCHAR(50) NOT NULL UNIQUE,
  descripcion TEXT
) ENGINE=InnoDB;

CREATE TABLE usuario (
  id_usuario INT AUTO_INCREMENT PRIMARY KEY,
  dni VARCHAR(8) NOT NULL UNIQUE,
  nombre VARCHAR(100) NOT NULL,
  apellido VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  estado TINYINT(1) NOT NULL DEFAULT 1,
  fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  id_rol INT NOT NULL,
  INDEX idx_usuario_rol (id_rol),
  CONSTRAINT fk_usuario_rol FOREIGN KEY (id_rol) REFERENCES rol(id_rol)
) ENGINE=InnoDB;

CREATE TABLE docente (
  id_docente INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL UNIQUE,
  especialidad VARCHAR(150),
  grado_academico VARCHAR(100),
  telefono VARCHAR(20),
  INDEX idx_docente_usuario (id_usuario),
  CONSTRAINT fk_docente_usuario FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario)
) ENGINE=InnoDB;

CREATE TABLE alumno (
  id_alumno INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL UNIQUE,
  dni_apoderado VARCHAR(8),
  telefono VARCHAR(20),
  fecha_nacimiento DATE,
  INDEX idx_alumno_usuario (id_usuario),
  CONSTRAINT fk_alumno_usuario FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario)
) ENGINE=InnoDB;

CREATE TABLE seccion (
  id_seccion INT AUTO_INCREMENT PRIMARY KEY,
  nombre_seccion VARCHAR(50) NOT NULL,
  periodo_academico VARCHAR(20) NOT NULL,
  capacidad_maxima INT NOT NULL DEFAULT 30,
  estado TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB;

CREATE TABLE curso (
  id_curso INT AUTO_INCREMENT PRIMARY KEY,
  id_seccion INT NOT NULL,
  id_docente INT NOT NULL,
  nombre VARCHAR(150) NOT NULL,
  descripcion TEXT,
  estado TINYINT(1) NOT NULL DEFAULT 1,
  fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_curso_seccion (id_seccion),
  INDEX idx_curso_docente (id_docente),
  CONSTRAINT fk_curso_seccion FOREIGN KEY (id_seccion) REFERENCES seccion(id_seccion),
  CONSTRAINT fk_curso_docente FOREIGN KEY (id_docente) REFERENCES docente(id_docente)
) ENGINE=InnoDB;

CREATE TABLE matricula (
  id_matricula INT AUTO_INCREMENT PRIMARY KEY,
  id_alumno INT NOT NULL,
  id_seccion INT NOT NULL,
  fecha_matricula DATE NOT NULL,
  estado TINYINT(1) NOT NULL DEFAULT 1,
  INDEX idx_matricula_alumno (id_alumno),
  INDEX idx_matricula_seccion (id_seccion),
  UNIQUE KEY uq_matricula_alumno_seccion (id_alumno, id_seccion),
  CONSTRAINT fk_matricula_alumno FOREIGN KEY (id_alumno) REFERENCES alumno(id_alumno),
  CONSTRAINT fk_matricula_seccion FOREIGN KEY (id_seccion) REFERENCES seccion(id_seccion)
) ENGINE=InnoDB;

CREATE TABLE nota_curso (
  id_nota INT AUTO_INCREMENT PRIMARY KEY,
  id_curso INT NOT NULL,
  id_alumno INT NOT NULL,
  nombre_evaluacion VARCHAR(100) NOT NULL,
  calificacion DECIMAL(5,2) NOT NULL,
  ponderacion DECIMAL(5,2) NOT NULL DEFAULT 1.00,
  fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_nota_curso (id_curso),
  INDEX idx_nota_alumno (id_alumno),
  CONSTRAINT chk_calificacion CHECK (calificacion >= 0 AND calificacion <= 20),
  CONSTRAINT chk_ponderacion CHECK (ponderacion > 0),
  CONSTRAINT fk_nota_curso FOREIGN KEY (id_curso) REFERENCES curso(id_curso),
  CONSTRAINT fk_nota_alumno FOREIGN KEY (id_alumno) REFERENCES alumno(id_alumno)
) ENGINE=InnoDB;

INSERT INTO rol (nombre_rol, descripcion) VALUES
('ADMINISTRADOR', 'Administración completa del sistema'),
('DOCENTE', 'Consulta cursos y alumnos; registra y gestiona notas'),
('ALUMNO', 'Consulta sus cursos y calificaciones');

-- Hash bcrypt para Demo123* (coste 10)
INSERT INTO usuario (dni,nombre,apellido,email,password_hash,estado,id_rol) VALUES
('00000001','Admin','EduControl','admin@educontrol.test','$2a$10$ZHa/RGi/wC5SwFhfHBOQrONPbiDGu6ae5BBsUyj1mqi3gfF4/uVX6',1,1),
('00000002','Diana','Docente','docente@educontrol.test','$2a$10$ZHa/RGi/wC5SwFhfHBOQrONPbiDGu6ae5BBsUyj1mqi3gfF4/uVX6',1,2),
('00000003','Alex','Alumno','alumno@educontrol.test','$2a$10$ZHa/RGi/wC5SwFhfHBOQrONPbiDGu6ae5BBsUyj1mqi3gfF4/uVX6',1,3);

INSERT INTO docente (id_usuario, especialidad, grado_academico, telefono) VALUES
(2,'Matemática','Licenciatura','999111222');
INSERT INTO alumno (id_usuario, dni_apoderado, telefono, fecha_nacimiento) VALUES
(3,'11112222','999333444','2010-05-12');
INSERT INTO seccion (nombre_seccion,periodo_academico,capacidad_maxima,estado)
VALUES ('1A','2026-I',30,1);
INSERT INTO curso (id_seccion,id_docente,nombre,descripcion,estado)
VALUES (1,1,'Matemática','Curso de demostración',1);
INSERT INTO matricula (id_alumno,id_seccion,fecha_matricula,estado)
VALUES (1,1,CURDATE(),1);
INSERT INTO nota_curso (id_curso,id_alumno,nombre_evaluacion,calificacion,ponderacion)
VALUES (1,1,'Práctica 1',18.00,1.00);
