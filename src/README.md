# CandleMaster Pro

This is a Next.js application built for trading analysis. Copyright (c) 2024 **RoxDev**.

## Development Notes

During implementation, some common technical challenges in Next.js applications were encountered, especially related to universal rendering (Server-Side Rendering and Client-Side Rendering). Here's how they were addressed.

### Solving Hydration Errors

"Hydration" is the process by which React makes static, server-rendered HTML interactive in the browser. A hydration error occurs when the server HTML does not match the client's, which can happen when using browser APIs (`window`), dynamic values (`Math.random()`, `new Date()`), or locale-dependent formats (`toLocaleString()`).

To ensure a smooth, error-free user experience, the following solutions were implemented:

#### 1. Conditional Rendering in Chart Components

-   **Problem:** Components like `candlestick-chart.tsx`, which use charting libraries (`recharts`), attempted to render on the server, but their final rendering depended on the browser environment and calculations, causing discrepancies.
-   **Solution:** An `isClient` state was used, which is activated only after the component has mounted in the browser (using the `useEffect` hook). The charts now only render when `isClient` is `true`, ensuring all chart rendering logic occurs exclusively on the client-side.

#### 2. Consistent Number Formatting

-   **Problem:** In `backtesting-card.tsx`, `toLocaleString()` was used to format currency values. This method can generate different formats on the server (e.g., `15,230.50` in `en-US`) and the client (e.g., `15.230,5` in `es-ES`), causing a hydration error.
-   **Solution:** The format was standardized by specifying a fixed locale, such as `'en-US'`. Additionally, the same conditional rendering pattern (`isClient`) was applied to ensure these dynamic values are only displayed on the client, avoiding any potential mismatch.
