# API Videojuegos 🎮🕹

## 📌 Descripción del proyecto
Desarrollar una API REST para la gestión de un catálogo de videojuegos y los estudios que desarrollan los videojuegos.
La aplicación debe permitir:
- Registrar usuarios y autenticarlos utilizando JSON Web Token (JWT).
- Realizar operaciones CRUD sobre los videojuegos y estudios.
- Las operaciones POST, PUT y DELETE solo pueden llevarla a cabo los usuarios autenticados.
- Las operaciones GET puede realizarla cualquier usuario, ya sea autenticado o sin autenticar.

## 👩🏼‍💻 Tecnologías utilizadas 
- Node.js
- Express
- MySQL
- mysql2
- Json Web Token (JWT)
- bcrypt
- Zod

## 📁 Estructura del proyecto
```text
src/
├── controllers/
├── db/
├── errors/
├── middlewares/
├── repositories/
├── routes/
├── schemas/
├── services/
├── app.js
└── server.js

sql/
└── init.sql

tests/
├── auth.rest
├── games.rest
└── studios.rest
```

### Arquitectura del proyecto
La aplicación sigue una arquitectura por capas con separación de responsabilidades:

- controllers: se encargan de recibir las peticiones HTTP y generan las respuestas.
- repositories: realizan el acceso a la base de datos mediante consultas SQL parametrizadas.
- services: contienen la lógica relacionada con autenticación, generación de JWT y cifrado de contraseñas.
- routes: definen los endpoints de la API.
- middlewares: implementan autenticación, validación, tratamiento de errores y limitación de peticiones.
- schemas: validan los datos de entrada utilizando Zod.
- db: gestiona la conexión con MySQL.
- tests: contienen los archivos necesarios para comprobar el correcto funcionamiento de los endpoints de la API.

##  ⚙ Ejecutar el proyecto

Clonar el repositorio

```bash
git clone https://github.com/Vero7nicaRS/api-videojuegos.git
```

Instalar las dependencias:

```bash
npm install
```

Configurar la base de datos:
1. Abrir MySQL Workbench.
2. Ejecutar el fichero: 
```bash 
sql/init.sql 
```
Este archivo crea la base de datos y las tablas necesarias para el funcionamiento de la aplicación.

Configurar las variables de entorno:

Crear un archivo ```.env ``` tomando como referencia el archivo ```.env.example```

```env
PORT= 3000

DB_HOST= localhost
DB_USER= root
DB_PASSWORD= agregar_contrasenya
DB_DATABASE= bd_tarea01_backend_avanzado
DB_PORT=3306

JWT_SECRET= jwt_contrasenya_secreta
JWT_EXPIRATION= 24h
```

Ejecutar el proyecto:
Introducir la siguiente línea de comando: 

```bash
npm run dev
```

Abrir la API en el navegador:
```text
http://localhost:3000
```

## Endpoints desarrollados
### Auth

| Método | Endpoint | Autenticación |
|--------|----------|---------------|
| POST | /api/auth/register | No |
| POST | /api/auth/login | No |

### Studios

| Método | Endpoint | Autenticación |
|--------|----------|---------------|
| GET | /api/studios | No |
| GET | /api/studios/:id | No |
| GET | /api/studios/:id/games | No |
| POST | /api/studios | Sí |
| PUT | /api/studios/:id | Sí |
| DELETE | /api/studios/:id | Sí |

### Games

| Método | Endpoint | Autenticación |
|--------|----------|---------------|
| GET | /api/games | No |
| GET | /api/games/:id | No |
| POST | /api/games | Sí |
| PUT | /api/games/:id | Sí |
| DELETE | /api/games/:id | Sí |

## 🔐 Autenticación
La autenticación se realiza mediante JSON Web Token (JWT).

- El registro almacena la contraseña utilizando bcrypt.
- El login devuelve un JWT con una validez de 24 horas.
- Los endpoints POST, PUT y DELETE requieren enviar la cabecera:
```bash
Authorization: Bearer <token>
```

## ✔ Validaciones
Se utiliza Zod para validar los datos recibidos por la API.

Entre las validaciones implementadas se encuentran:
- Usuario alfanumérico que contenga entre 3 y 50 caracteres. 
- Correo electrónico válido.
- Contraseña con un mínimo de 8 caracteres, una letra mayúscula y un número.
- Validación de estudios y videojuegos antes de insertarlos o modificarlos.


## 💡 Decisiones técnicas
- Se ha utilizado MySQL como base de datos.
- La aplicación se ha estructurado en base a las responsabilidades de los ficheros: controladores, repositorios, servicios y middleware.
- La carpeta **services** se ha incorporado para centralizar la lógica relacionada con la autenticación, el cifrado de contraseñas y la gestión de tokens JWT, permitiendo separar estas responsabilidades del acceso a la base de datos realizado desde los repositorios.

## 👩🏽‍💻 Autor

Verónica Rodríguez Sánchez

Asignatura: Desarrollo avanzado de backend y apis

Máster en Desarrollo de Aplicaciones Web