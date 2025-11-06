# CandleMaster Pro

Esta es una aplicación de Next.js creada para análisis de trading.

## Notas sobre el Desarrollo

Durante la implementación, surgieron algunos desafíos técnicos comunes en aplicaciones de Next.js, especialmente relacionados con la renderización universal (Server-Side Rendering y Client-Side Rendering). A continuación, se documenta cómo se abordaron.

### Solución de Errores de Hidratación

La "hidratación" es el proceso mediante el cual React hace que el HTML estático (pre-renderizado en el servidor) se vuelva interactivo en el navegador. Un error de hidratación ocurre cuando el HTML del servidor no coincide con el del cliente, lo que puede pasar al usar APIs del navegador (`window`), valores dinámicos (`Math.random()`, `new Date()`) o formatos dependientes de la configuración regional (`toLocaleString()`).

Para asegurar una experiencia de usuario fluida y sin errores, se implementaron las siguientes soluciones:

#### 1. Renderizado Condicional en Componentes de Gráficos

- **Problema:** Componentes como `candlestick-chart.tsx`, que utilizan librerías de gráficos (`recharts`), intentaban renderizarse en el servidor, pero su renderizado final dependía de cálculos y del entorno del navegador, causando discrepancias.
- **Solución:** Se utilizó un estado `isClient` que se activa solo después de que el componente se ha montado en el navegador (usando el hook `useEffect`). Los gráficos ahora solo se renderizan cuando `isClient` es `true`, garantizando que toda la lógica de renderizado de los gráficos ocurra exclusivamente en el lado del cliente.

#### 2. Formato de Números Consistente

- **Problema:** En `backtesting-card.tsx`, se usaba `toLocaleString()` para formatear valores monetarios. Este método puede generar formatos diferentes en el servidor (ej. `15,230.50` en `en-US`) y en el cliente (ej. `15.230,5` en `es-ES`), provocando un error de hidratación.
- **Solución:** Se estandarizó el formato especificando una configuración regional (`locale`) fija, como `'en-US'`. Además, se aplicó el mismo patrón de renderizado condicional (`isClient`) para asegurar que estos valores dinámicos solo se muestren en el cliente, evitando cualquier posible desajuste.
