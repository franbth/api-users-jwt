# 🧑‍💻 API Users - Node.js + JWT

API REST desarrollada con Node.js y Express para la gestión de usuarios, con autenticación mediante JWT y control de roles.

---

## 🚀 Tecnologías utilizadas

* Node.js
* Express
* MySQL
* JWT (jsonwebtoken)
* bcrypt

---

## 📦 Funcionalidades

* Registro de usuarios
* Login con generación de token JWT
* CRUD de usuarios
* Soft delete (estado lógico)
* Autenticación con middleware
* Autorización por roles (admin / user)

---

## 🔐 Autenticación

Se utiliza JWT. Para acceder a rutas protegidas:

```http
Authorization: Bearer TOKEN
```

---

## 📌 Endpoints principales

### Usuarios

* POST /api/users → crear usuario
* GET /api/users → listar usuarios
* GET /api/users/:id → obtener usuario
* PUT /api/users/:id → actualizar usuario
* DELETE /api/users/:id → eliminar (admin)

### Auth

* POST /api/auth/login → login y obtención de token

---

## ⚙️ Instalación

```bash
git clone https://github.com/TU_USUARIO/api-users-jwt.git
cd api-users-jwt
npm install
```

---

## ▶️ Ejecutar

```bash
npm run dev
```

---

## 🗄️ Base de datos

Crear base:

```sql
CREATE DATABASE api_users;
```

Tabla:

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    nombre VARCHAR(50) NOT NULL,
    estado BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    tipo VARCHAR(10) DEFAULT 'user'
);
```

---

## 🔒 Variables de entorno (recomendado)

Crear archivo `.env`:

```env
JWT_SECRET=generadorDeFirma
PORT=3000
```

---

## 📈 Mejoras futuras

* Middleware de roles reutilizable
* Paginación
* Validaciones más robustas
* Tests
* Docker

---

## 👨‍💻 Autor

Francisco Buthet
