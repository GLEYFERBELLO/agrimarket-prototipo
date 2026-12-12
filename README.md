# AgriMarket Colombia

AgriMarket es un prototipo web de mercado agrícola local, desarrollado con React
y Vite.

## Recorridos disponibles

- **Comprador:** busca un producto en el catálogo, abre su ficha y guarda una
  solicitud con datos de ejemplo. Puedes consultar su estado por código o
  teléfono después de recargar. Los datos se guardan en el mismo navegador.
- **Productor:** abre `/registro` para probar el formulario de demostración.
  El acceso, el panel, la gestión de productos y los reportes se integran desde
  las ramas del equipo.

## Ejecutar el proyecto

Usa Node.js 22.12 o posterior. Ejecuta `npm ci` para instalar las dependencias y
`npm run dev` para abrir el sitio en local.

```sh
npm ci
npm run dev
```

## Pruebas

```sh
npm test
npm run test:coverage
npm run build
```

El informe de cobertura se abre en `coverage/index.html`.
