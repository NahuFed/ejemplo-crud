# Ejemplo CRUD de Emails

Proyecto de ejemplo minimal para practicar CRUD con json-server y JavaScript modular.

## Estructura por responsabilidades

- `src/api/emailsApi.js`: llamadas HTTP a la API
- `src/ui/emailsUI.js`: manejo del DOM (render, formulario, mensajes)
- `src/utils/validators.js`: validaciones de datos
- `src/app.js`: orquestacion del flujo de la aplicacion

## Endpoints

La entidad de ejemplo es `emails` en `db.json`.

## Como ejecutar

1. Levantar la API (puerto 3002):

```bash
npx json-server --watch db.json --port 3002
```

2. Abrir `index.html` en el navegador (o con Live Server).

## Operaciones CRUD

- Listar emails
- Crear email
- Editar email
- Eliminar email

## Nota didactica

El listado usa delegacion de eventos: se agrega un solo listener al contenedor de filas y se decide la accion por `data-action`.
