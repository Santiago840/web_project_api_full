# Tripleten web_project_api_full

Aplicación web interactiva que permite a los usuarios compartir fotografías de lugares que han visitado, explorar publicaciones de otros usuarios y personalizar su perfil.

El proyecto fue desarrollado como una aplicación Full Stack, implementando autenticación de usuarios, operaciones CRUD y conexión entre frontend y backend mediante una API REST.

## 🚀 Demo

- **Frontend:** https://web-project-api-full-frontend-70l5.onrender.com
- **Backend (API):** https://web-project-api-full-x4g2.onrender.com

## 🛠️ Tecnologías utilizadas

### Frontend
- React
- JavaScript
- HTML5
- CSS3
- Vite
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Celebrate / Joi
- Winston

### Herramientas
- Git y GitHub
- Visual Studio Code
- Postman
- MongoDB Atlas
- Render
- ESLint

## ✨ Funcionalidades

- Registro e inicio de sesión de usuarios.
- Autenticación mediante tokens JWT.
- Rutas protegidas.
- Visualización de tarjetas con fotografías.
- Creación y eliminación de tarjetas.
- Opción para dar y quitar «Me gusta».
- Edición del nombre y descripción del perfil.
- Actualización de la fotografía de perfil.
- Visualización ampliada de imágenes.
- Diseño adaptable a diferentes dispositivos.

## 📂 Estructura del proyecto

```text
web_project_api_full/
│
├── backend/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── validators/
│   ├── app.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

## 💻 Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone URL_DE_TU_REPOSITORIO
```

### 2. Instalar dependencias del backend

```bash
cd backend
npm install
```

Configura las variables de entorno en un archivo `.env`:

```env
NODE_ENV=development
PORT=3000
MONGODB_URI=tu_uri_de_mongodb
JWT_SECRET=tu_clave_secreta
```

Iniciar el backend:

```bash
npm run dev
```

### 3. Instalar dependencias del frontend

En otra terminal:

```bash
cd frontend
npm install
```

Configura la URL de la API en un archivo `.env`:

```env
VITE_API_URL=http://localhost:3000
```

Iniciar el frontend:

```bash
npm run dev
```

## ☁️ Despliegue

El proyecto se encuentra desplegado utilizando Render.

- Frontend: aplicación React compilada con Vite.
- Backend: servidor API desarrollado con Express.
- Base de datos: MongoDB Atlas.

## 👨‍💻 Autor

**Santiago Emmanuel Chávez Murrieta**

Desarrollador Frontend Junior con conocimientos en desarrollo Full Stack, JavaScript, React, Node.js y bases de datos.

- GitHub: [Santiago840](https://github.com/Santiago840/web_project_api_full)
- LinkedIn: [Santiago Chávez](https://www.linkedin.com/in/santiago-chavez-murrieta/)

---

Desarrollado como parte del programa de formación de TripleTen.