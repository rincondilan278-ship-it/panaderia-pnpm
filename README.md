# Panadería Artesanal

## Week 05 — Networking y TanStack Query v5

Aplicación móvil desarrollada para el bootcamp de
React Native del SENA.

## Dominio

Panadería: gestión de productos e inventario mediante
una API REST.

## Tecnologías

- React Native
- Expo SDK 58
- TypeScript
- Axios
- TanStack Query v5
- React Navigation
- MockAPI
- pnpm

## Funcionalidades

- Consulta de productos desde una API REST.
- Navegación entre catálogo, detalle y formulario.
- Registro de nuevos productos mediante POST.
- Actualización automática del catálogo.
- Manejo de estados de carga, error y lista vacía.
- Pull-to-refresh.
- Botón para reintentar peticiones.
- Validación de formularios.
- Estadísticas de inventario.

## API REST

Servicio: MockAPI

Base URL:
https://6b10cc8b1d9340df4e95fce3.mockapi.io/api/v1/

Endpoints utilizados:

- GET /products
- GET /products/:id
- POST /products

## Instalación

```bash
cd starter
pnpm install
pnpm start
```

## Verificación de TypeScript

```bash
pnpm typecheck
```

## Arquitectura

- services: configuración de Axios.
- hooks: consultas y mutaciones.
- navigation: navegación tipada.
- screens: interfaces de usuario.
- types: modelos de datos.
- theme: colores y estilos compartidos.

## Objetivo académico

Implementar comunicación con una API REST utilizando
Axios y TanStack Query v5, aplicando buenas prácticas
de organización, tipado y separación de responsabilidades.