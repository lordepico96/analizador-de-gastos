# Analizador de gastos
Proyecto de JavaScript con módulos ES y métodos de arreglos.

## Ejecución
Abrir esta carpeta en VS Code y ejecutar `npm start` en la terminal. Requiere Node.js 18 o superior. No requiere instalar dependencias.
Para buscar otro ID: `npm start -- 7`.
Para ejecutar las pruebas: `npm test`.

## Estructura
- main.js: ejecuta el análisis y muestra resultados en consola.
- src/datos.js: contiene los nueve gastos originales, con la categoría Alimentación unificada.
- src/analizador.js: funciones de validación, cálculo, agrupación y búsqueda.
- package.json: configuración de módulos y comandos npm.
- test/analizador.test.js: pruebas automáticas.

En caso de empate se devuelve el primer gasto o categoría encontrado. La aplicación funciona en consola; no incluye interfaz gráfica ni persistencia de datos.
