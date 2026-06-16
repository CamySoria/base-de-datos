# Registro de Personal — XAMPP (PHP + MySQL)

Aplicación web para registrar empleados (ID, número de empleado, nombre,
apellidos, CURP, RFC, puesto, área, etc.) usando **PHP + MySQL + XAMPP**.

## Estructura del proyecto

```
empleados-xampp/
├── index.html         <- Interfaz visual
├── api.php             <- API que hace el CRUD (GET, POST, PUT, DELETE)
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── db/
    ├── empleados_db.sql   <- Script para crear la base de datos y tabla
    └── conexion.php       <- Configuración de conexión a MySQL
```

## Pasos para correrlo

### 1. Copiar la carpeta a XAMPP
Copia toda la carpeta `empleados-xampp` dentro de:

```
C:\xampp\htdocs\
```

Quedando algo como:

```
C:\xampp\htdocs\empleados-xampp\
```

### 2. Iniciar Apache y MySQL
Abre el **Panel de Control de XAMPP** y dale "Start" a:
- Apache
- MySQL

### 3. Crear la base de datos
1. Abre tu navegador en: `http://localhost/phpmyadmin`
2. Click en la pestaña **SQL**.
3. Abre el archivo `db/empleados_db.sql` (con VS Code o cualquier editor),
   copia todo su contenido y pégalo en el cuadro de phpMyAdmin.
4. Click en **Continuar / Ejecutar**.

Esto crea la base de datos `empleados_db` y la tabla `empleados`.

### 4. Verificar la conexión
El archivo `db/conexion.php` ya está configurado para XAMPP por defecto:

```php
$host = 'localhost';
$dbname = 'empleados_db';
$usuario = 'root';
$password = '';
```

Si tu MySQL tiene contraseña para `root`, cámbiala en este archivo.

### 5. Abrir la página
En tu navegador abre:

```
http://localhost/empleados-xampp/
```

Ahí podrás:
- Ver la tabla de empleados registrados.
- Dar clic en "Nuevo empleado" para llenar el formulario.
- Editar o eliminar un registro existente.
- Buscar por nombre, área o puesto.

## Ver los datos en phpMyAdmin

1. Ve a `http://localhost/phpmyadmin`
2. Click en la base de datos `empleados_db`
3. Click en la tabla `empleados`
4. Pestaña **Examinar** para ver todos los registros guardados

## Campos incluidos

ID del empleado, número de empleado, nombre, apellido paterno, apellido
materno, sexo, fecha de nacimiento, CURP, RFC, domicilio, teléfono, correo
electrónico, puesto, área, fecha de ingreso, tipo de contrato, estatus y
observaciones.
