# Sistema Backend de Turnos y Reservas

Proyecto integrador del curso de Programación Backend I.

## Descripción

Sistema backend orientado a la administración de servicios y reservas.

## Tecnologías actuales

- JavaScript
- Node.js 24
- ECMAScript Modules (ESM)

## Requisitos

- Node.js 24
- npm

---

## Ejecución de la aplicación

### Instalación

**Clonar el repositorio:**

```bash
git clone <URL_DEL_REPOSITORIO>
cd <NOMBRE_DEL_PROYECTO>
```

* **Instalar las dependencias:**

``npm install``

* **Ejecutar el proyecto**

``npm start``

* **Modo desarrollo**

``npm run dev``

---

## Variables de entorno

Se incluye un archivo **.env.example** en la raíz del proyecto el cual incluye las siguientes variables

* **Port** - Debe ser un valor numérico entre **1** y **65535**
* **NODE_ENV** - Debe contener alguno de los siguientes valores: **development, production, test**

Para configurar las variables de entorno, se debe crear una copia del archivo `.env.example` llamada `.env`, en la misma ubicación.. Es importante que las variables incluyan valores válidos y no vacíos o de lo contrario la aplicación no iniciará correctamente.
