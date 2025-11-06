# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Solución de Errores de Hidratación (Hydration Errors)

Durante el desarrollo, pueden surgir "errores de hidratación". Estos ocurren cuando el HTML generado por el servidor no coincide con el que renderiza el cliente la primera vez. Esto es común en Next.js cuando se usan componentes que dependen de APIs del navegador o de valores que cambian en cada renderizado.

A continuación se detallan los pasos que se tomaron para solucionar estos errores en la aplicación.

### ¿Qué es un error de hidratación?

La "hidratación" es el proceso que usa React para hacer que el HTML estático (pre-renderizado en el servidor) sea interactivo en el navegador, añadiendo los controladores de eventos de JavaScript. Si el HTML del servidor y el del cliente no son idénticos, React no sabe cómo "hidratar" la página y muestra un error.

Las causas comunes son:
- Uso de `window` o `document` en el renderizado inicial.
- Uso de valores dinámicos como `Math.random()` o `new Date()`.
- Formateo de fechas o números con `toLocaleString()`, que puede variar entre el servidor y el cliente.

### Paso 1: `candlestick-chart.tsx`

- **Problema:** El componente del gráfico (`ComposedChart` de `recharts`) intentaba renderizarse en el servidor, pero su renderizado final dependía de cálculos del lado del cliente, causando una discrepancia.
- **Solución:** Se implementó un estado `isClient` que se inicializa en `false` y se actualiza a `true` dentro de un hook `useEffect`. El gráfico ahora solo se renderiza cuando `isClient` es `true`, asegurando que el renderizado ocurra únicamente en el navegador y no en el servidor.

### Paso 2: `backtesting-card.tsx`

Este componente tenía dos problemas de hidratación.

1.  **Formato de número inconsistente:**
    - **Problema:** El método `toLocaleString()` se usó para formatear el valor de `profitLoss`. Este método puede producir resultados diferentes en el servidor y en el cliente según la configuración regional (`locale`) de cada entorno. El servidor podría usar un `locale` de EE. UU. (`15,230.50`) y el cliente un `locale` europeo (`15.230,5`), causando un desajuste.
    - **Solución:** Se especificó un `locale` explícito (`en-US`) en la llamada: `backtestingResults.profitLoss.toLocaleString('en-US')`. Esto garantiza que el formato del número sea consistente en ambos entornos.

2.  **Renderizado de valores dinámicos:**
    - **Problema:** Similar al gráfico anterior, los valores como la tasa de ganancia (`winRate`) y el factor de beneficio (`profitFactor`) se renderizaban inmediatamente. Aunque no son inherentemente dinámicos como una fecha, es una buena práctica asegurarse de que todos los datos dinámicos o calculados se rendericen del lado del cliente para evitar cualquier posible desajuste.
    - **Solución:** Se aplicó el mismo patrón `isClient` que en el gráfico. Los valores dentro de la tarjeta ahora muestran un estado de carga (`...`) en el servidor y solo se renderizan con sus valores reales en el cliente, evitando así el error de hidratación.
