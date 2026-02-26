# 📇 Gestión de Contactos y Entidades

Aplicación web desarrollada en **Angular 20** para la gestión de entidades y contactos dentro de una empresa.

El proyecto utiliza **componentes standalone**, **Angular Material** y **Lazy Loading**, siguiendo una arquitectura modular y escalable.

---

## 🚀 Tecnologías Utilizadas

- Angular 20
- TypeScript
- Angular Material
- Standalone Components
- Lazy Loading
- RxJS

---

## 🏗️ Arquitectura

La aplicación está estructurada por responsabilidades, manteniendo separación entre presentación y lógica de negocio.

- Componentes standalone organizados por dominio
- Rutas configuradas con Lazy Loading
- Servicios desacoplados por entidad
- Tipado fuerte mediante modelos (interfaces)
- Arquitectura modular y mantenible

---

## 📁 Estructura del Proyecto

```
src/
 ├── app/
 │    ├── components/
 │    │    ├── entidades/
 │    │    └── contactos/
 │    ├── services/
 │    ├── models/
 │    ├── app.routes.ts
 │    └── app.config.ts
```

### Components

Contiene los componentes standalone organizados por funcionalidad (entidades y contactos), incluyendo formularios reactivos y tablas con Angular Material.

### Services

Centralizan la comunicación con la API REST y encapsulan la lógica relacionada a cada dominio.

### Models

Definen las interfaces utilizadas para el tipado fuerte con TypeScript.

---

## 🧩 Funcionalidades

### Entidades

- Crear entidad
- Listar entidades
- Editar entidad
- Eliminar entidades seleccionadas

### Contactos

- Crear contacto
- Listar contactos
- Editar contacto
- Eliminar contacto


---

## 🎨 Interfaz de Usuario

Construida con **Angular Material**, incluyendo:

- Tablas (MatTable)
- Formularios reactivos
- Diálogos (MatDialog)
- Notificaciones (MatSnackBar)
- Paginación y búsqueda

---

## ⚙️ Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/tu-repo.git
cd tu-repo
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar la aplicación

```bash
ng serve
```

La aplicación estará disponible en:

```
http://localhost:4200
```

---

## 🛠️ Comandos Útiles

### Servidor de desarrollo

```bash
ng serve
```

### Build de producción

```bash
ng build
```

### Ejecutar pruebas

```bash
ng test
```

---

## 👨‍💻 Autor

Aplicación desarrollada en Angular 20 aplicando arquitectura moderna con componentes standalone y lazy loading.
