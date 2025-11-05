export type OHLCVData = {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

export const ohlcvData: OHLCVData[] = [
  { date: '2023-11-01', open: 150.75, high: 155.25, low: 149.50, close: 154.80, volume: 1.2e6 },
  { date: '2023-11-02', open: 154.80, high: 160.00, low: 153.25, close: 159.50, volume: 1.5e6 },
  { date: '2023-11-03', open: 159.60, high: 162.10, low: 158.40, close: 161.20, volume: 1.1e6 },
  { date: '2023-11-04', open: 161.20, high: 163.50, low: 159.80, close: 160.50, volume: 1.3e6 },
  { date: '2023-11-05', open: 160.50, high: 161.00, low: 157.30, close: 158.00, volume: 1.4e6 },
  { date: '2023-11-06', open: 158.00, high: 159.90, low: 155.50, close: 156.20, volume: 1.6e6 },
  { date: '2023-11-07', open: 156.30, high: 158.70, low: 154.10, close: 157.90, volume: 1.25e6 },
  { date: '2023-11-08', open: 157.90, high: 162.40, low: 157.50, close: 161.80, volume: 1.7e6 },
  { date: '2023-11-09', open: 161.80, high: 165.00, low: 160.75, close: 164.30, volume: 2.1e6 },
  { date: '2023-11-10', open: 164.30, high: 164.50, low: 161.20, close: 162.10, volume: 1.8e6 },
];

export const keyLevels = [
  { level: 155, type: 'support' },
  { level: 165, type: 'resistance' },
];

export const indicators = {
  rsi: 58.4,
  ma: { short: 159.8, long: 157.2 },
  atr: 3.5,
  volume: 1.8e6,
};

export const signals = [
  { id: 1, type: 'BUY', pattern: 'Bullish Engulfing', price: 159.50, time: '2023-11-02 14:30' },
  { id: 2, type: 'SELL', pattern: 'Bearish Harami', price: 160.50, time: '2023-11-04 09:45' },
];

export const backtestingResults = {
  winRate: 68,
  profitLoss: 15230.50,
  profitFactor: 2.1,
  performance: [
    { month: 'Jan', profit: 1200 },
    { month: 'Feb', profit: -500 },
    { month: 'Mar', profit: 2500 },
    { month: 'Apr', profit: 1800 },
    { month: 'May', profit: -800 },
    { month: 'Jun', profit: 3100 },
  ],
};

export const alerts = [
  { id: 1, icon: 'TrendingUp', message: 'New BUY signal detected for AAPL on Bullish Engulfing pattern.', time: '2 minutes ago' },
  { id: 2, icon: 'Gauge', message: 'RSI for GOOGL crossed above 70, indicating overbought conditions.', time: '15 minutes ago' },
  { id: 3, icon: 'CandlestickChart', message: 'Doji pattern formed on TSLA at a key resistance level.', time: '45 minutes ago' },
  { id: 4, icon: 'TrendingDown', message: 'New SELL signal detected for MSFT on Bearish Harami pattern.', time: '1 hour ago' },
];
