# Library Management System - Selenium Testing

Proyecto desarrollado para la asignatura Programación III.

Este proyecto consiste en una aplicación web de gestión de biblioteca con autenticación de usuarios y operaciones CRUD sobre libros. Además, incluye pruebas automatizadas utilizando Selenium WebDriver con JavaScript.

---

## Tecnologías utilizadas

### Backend

- Node.js
- Express
- SQLite

### Frontend

- HTML5
- CSS3
- JavaScript

### Automatización

- Selenium WebDriver
- Mocha
- Mochawesome

---

## Estructura del proyecto

```
Tarea4_P3/

backend/
frontend/
selenium/

README.md
```

---

## Requisitos

- Node.js 20+
- Google Chrome
- npm

---

## Instalación

### Clonar el repositorio

```bash
git clone https://github.com/JaredRamirez853/Tarea4_P3.git
```

Entrar al proyecto

```bash
cd Tarea4_P3
```

---

## Backend

Entrar al backend

```bash
cd backend
```

Instalar dependencias

```bash
npm install
```

Iniciar servidor

```bash
npm run dev
```

El servidor quedará disponible en

```
http://localhost:3000
```

---

## Frontend

Abrir la carpeta frontend utilizando Live Server de Visual Studio Code.

La aplicación abrirá en una dirección similar a:

```
http://127.0.0.1:5500/frontend/login.html
```

Usuario

```
admin
```

Contraseña

```
admin123
```

---

## Selenium

Entrar a la carpeta

```bash
cd selenium
```

Instalar dependencias

```bash
npm install
```

Ejecutar todas las pruebas

```bash
npm test
```

---

## Reporte HTML

Después de ejecutar las pruebas se genera automáticamente el reporte en:

```
selenium/mochawesome-report/mochawesome.html
```

---

## Capturas automáticas

Las capturas de pantalla de cada escenario de prueba se almacenan automáticamente en:

```
selenium/screenshots/
```

---

## Historias de Usuario

El proyecto automatiza las siguientes historias:

- HU-1 Inicio de sesión
- HU-2 Registrar libro
- HU-3 Consultar libros
- HU-4 Editar libro
- HU-5 Eliminar libro

Se incluyen pruebas de:

- Camino feliz
- Prueba negativa
- Prueba de límites

---

## Autor

Jared Ramírez Sosa

Instituto Tecnológico de las Américas (ITLA)

Programación III