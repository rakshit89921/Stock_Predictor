export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  pe: number;
  week52High: number;
  week52Low: number;
}

export interface StockData {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface TechnicalIndicator {
  rsi: number;
  macd: number;
  movingAverage20: number;
  movingAverage50: number;
  bollingerUpper: number;
  bollingerLower: number;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  score: number;
  timestamp: string;
  source: string;
}

export interface AIPrediction {
  symbol: string;
  direction: 'up' | 'down';
  confidence: number;
  timeframe: '24h' | '1w' | '1m';
  targetPrice: number;
  reasoning: string;
}