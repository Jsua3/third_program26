# Proyecto: pro_3_nodejs

Este proyecto es una API REST modular desarrollada con **NestJS**, **TypeScript** y **TypeORM**, conectada a una base de datos **MySQL** llamada `gestion_proyectos`.

## Estructura del Proyecto

- `src/app.module.ts`: Módulo raíz que configura la conexión a la base de datos y aplica el middleware global.
- `src/usuarios/`: Módulo encargado de la gestión de usuarios.
- `src/tareas/`: Módulo encargado de la gestión de tareas y su relación con los usuarios.
- `src/common/middleware/`: Contiene el `LoggerMiddleware` para registrar las peticiones HTTP.

## Requisitos Previos

1.  Tener instalado Node.js y npm.
2.  Tener instalado y en ejecución un servidor MySQL.
3.  Crear la base de datos `gestion_proyectos` en MySQL.

## Configuración de Base de Datos

La configuración se encuentra en `src/app.module.ts`. Por defecto usa:
- **Host:** localhost
- **Puerto:** 3306
- **Usuario:** root
- **Contraseña:** (vacía)
- **Base de Datos:** gestion_proyectos

## Entidades y Relaciones

- **Usuario:** Contiene `id`, `nombre`, `email` y `rol`. Tiene una relación **OneToMany** con Tareas.
- **Tarea:** Contiene `id`, `titulo`, `descripcion` y `estado`. Tiene una relación **ManyToOne** con Usuario.

## Instalación de Dependencias Necesarias

Si estás empezando este proyecto desde cero, asegúrate de instalar las dependencias de NestJS y TypeORM:

```bash
npm install @nestjs/typeorm typeorm mysql2
```

## Ejecución

Para iniciar la aplicación en modo desarrollo:

```bash
npm run start:dev
```

## Endpoints Principales

### Usuarios
- `GET /usuarios`: Obtener todos los usuarios.
- `POST /usuarios`: Crear un nuevo usuario.
- `GET /usuarios/:id`: Obtener un usuario específico.
- `DELETE /usuarios/:id`: Eliminar un usuario.

### Tareas
- `GET /tareas`: Obtener todas las tareas.
- `POST /tareas`: Crear una nueva tarea (requiere `usuarioId` en el body).
- `GET /tareas/:id`: Obtener una tarea específica.
- `DELETE /tareas/:id`: Eliminar una tarea.
