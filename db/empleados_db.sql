-- Crear base de datos recuerda todo esto lo tienes que hacer despues pega lo demas 
CREATE DATABASE IF NOT EXISTS empleados_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE empleados_db;

-- esto lo pegas despues de crear la base de datos
CREATE TABLE IF NOT EXISTS empleados (
    id_empleado INT AUTO_INCREMENT PRIMARY KEY,
    numero_empleado VARCHAR(20),
    nombre VARCHAR(100) NOT NULL,
    apellido_paterno VARCHAR(100),
    apellido_materno VARCHAR(100),
    sexo VARCHAR(10),
    fecha_nacimiento DATE,
    curp VARCHAR(18),
    rfc VARCHAR(13),
    domicilio VARCHAR(255),
    telefono VARCHAR(20),
    correo_electronico VARCHAR(100),
    puesto VARCHAR(100),
    area VARCHAR(100),
    fecha_ingreso DATE,
    tipo_contrato VARCHAR(50),
    estatus VARCHAR(20) DEFAULT 'Activo',
    observaciones TEXT
) ENGINE=InnoDB;
