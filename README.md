# CandleMaster Pro

This is a Next.js starter project for a sophisticated trading analysis application, built with Firebase Studio. 

Development and design by **RoxDev**.

## Solving Hydration Errors

During development, "hydration errors" can occur. These happen when the server-generated HTML does not match the initial client-side render. This is a common issue in Next.js when components rely on browser-specific APIs or values that change with each render.

Here are the steps taken to resolve these errors in the application.

### What is a Hydration Error?

"Hydration" is the process React uses to make static, server-rendered HTML interactive in the browser by attaching JavaScript event handlers. If the server and client HTML are not identical, React doesn't know how to "hydrate" the page and throws an error.

Common causes include:
- Using `window` or `document` during the initial render.
- Using dynamic values like `Math.random()` or `new Date()`.
- Formatting dates or numbers with `toLocaleString()`, which can vary between server and client locales.

### Step 1: `candlestick-chart.tsx`

-   **Problem:** The chart component (`ComposedChart` from `recharts`) attempted to render on the server, but its final output depended on client-side calculations, causing a mismatch.
-   **Solution:** An `isClient` state was implemented, initialized to `false` and updated to `true` within a `useEffect` hook. The chart now only renders when `isClient` is `true`, ensuring that rendering occurs exclusively in the browser and not on the server.

### Step 2: `backtesting-card.tsx`

This component had two hydration issues.

1.  **Inconsistent Number Formatting:**
    -   **Problem:** The `toLocaleString()` method was used to format the `profitLoss` value. This method can produce different results on the server and client depending on each environment's locale settings. The server might use a US locale (`15,230.50`) while the client uses a European locale (`15.230,5`), causing a mismatch.
    -   **Solution:** An explicit locale (`en-US`) was specified in the call: `backtestingResults.profitLoss.toLocaleString('en-US')`. This ensures consistent number formatting across both environments.

2.  **Rendering of Dynamic Values:**
    -   **Problem:** Similar to the chart, values like `winRate` and `profitFactor` were rendered immediately. While not inherently as dynamic as a date, it is a best practice to ensure all dynamic or calculated data is rendered on the client-side to prevent any potential mismatch.
    -   **Solution:** The same `isClient` pattern was applied as in the chart. The values inside the card now display a loading state (`...`) on the server and only render their actual values on the client, thereby preventing the hydration error.
