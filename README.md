# Book API - Sistema de Gestión de Biblioteca

## Descripción del proyecto

Book API es una aplicación backend desarrollada en Node.js que implementa una API TCP para la gestión de una biblioteca. El sistema permite administrar libros, autores y editoriales utilizando archivos JSON como fuente de persistencia local.

El proyecto fue desarrollado aplicando el patrón MVC, separando responsabilidades entre modelos, controladores, vistas, validadores y utilidades. La comunicación entre cliente y servidor se realiza mediante el módulo `net` de Node.js, usando el puerto `8080`.

---

## Tecnologías utilizadas

- Node.js
- Módulo `net`
- Módulo `fs`
- Módulo `path`
- Módulo `readline`
- JSON
- UUID
- Patrón MVC

---

## Estructura del proyecto

```text
book-api/
│
├── controllers/
│   ├── authorsController.js
│   ├── booksController.js
│   └── publishersController.js
│
├── data/
│   ├── authors.json
│   ├── books.json
│   └── publishers.json
│
├── models/
│   ├── authorsModel.js
│   ├── booksModel.js
│   └── publishersModel.js
│
├── utils/
│   └── commandParser.js
│
├── validators/
│   ├── authorValidator.js
│   ├── bookValidator.js
│   └── publisherValidator.js
│
├── views/
│   └── responseFormatter.js
│
├── .gitignore
├── client.js
├── package-lock.json
├── package.json
├── README.md
└── server.js
```
