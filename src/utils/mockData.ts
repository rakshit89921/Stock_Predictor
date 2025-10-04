import { Stock, StockData, TechnicalIndicator, NewsItem, AIPrediction } from '../types';

export const majorIndexes: Stock[] = [
  { symbol: 'NIFTY', name: 'NIFTY 50', price: 19850.25, change: 125.30, changePercent: 0.63, volume: 0, marketCap: 0, pe: 0, week52High: 20000, week52Low: 17500 },
  { symbol: 'SENSEX', name: 'BSE Sensex', price: 66589.93, change: 421.15, changePercent: 0.64, volume: 0, marketCap: 0, pe: 0, week52High: 67500, week52Low: 58500 },
  { symbol: 'NASDAQ', name: 'NASDAQ', price: 14932.47, change: -89.54, changePercent: -0.60, volume: 0, marketCap: 0, pe: 0, week52High: 16000, week52Low: 13000 },
  { symbol: 'DJI', name: 'Dow Jones', price: 35486.70, change: 156.82, changePercent: 0.44, volume: 0, marketCap: 0, pe: 0, week52High: 37000, week52Low: 32000 },
];

export const watchlistStocks: Stock[] = [
  {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: 248.50,
    change: 12.35,
    changePercent: 5.23,
    volume: 45678900,
    marketCap: 789500000000,
    pe: 45.8,
    week52High: 299.29,
    week52Low: 138.80
  },
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 195.89,
    change: -2.11,
    changePercent: -1.07,
    volume: 34567890,
    marketCap: 3040000000000,
    pe: 29.2,
    week52High: 199.62,
    week52Low: 164.08
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 142.56,
    change: 3.47,
    changePercent: 2.49,
    volume: 25678900,
    marketCap: 1780000000000,
    pe: 26.1,
    week52High: 151.55,
    week52Low: 121.46
  },
  {
    symbol: 'RELIANCE',
    name: 'Reliance Industries',
    price: 2456.75,
    change: -18.25,
    changePercent: -0.74,
    volume: 12345678,
    marketCap: 16600000000000,
    pe: 24.5,
    week52High: 2856.15,
    week52Low: 2220.05
  }
];

export const generateStockData = (symbol: string): StockData[] => {
  const data: StockData[] = [];
  let basePrice = watchlistStocks.find(s => s.symbol === symbol)?.price || 100;
  
  for (let i = 30; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    const volatility = 0.02;
    const change = (Math.random() - 0.5) * basePrice * volatility;
    basePrice += change;
    
    const open = basePrice;
    const close = basePrice + (Math.random() - 0.5) * basePrice * 0.01;
    const high = Math.max(open, close) + Math.random() * basePrice * 0.005;
    const low = Math.min(open, close) - Math.random() * basePrice * 0.005;
    
    data.push({
      timestamp: date.toISOString().split('T')[0],
      open,
      high,
      low,
      close,
      volume: Math.floor(Math.random() * 10000000) + 1000000
    });
  }
  
  return data;
};

export const technicalIndicators: Record<string, TechnicalIndicator> = {
  TSLA: {
    rsi: 62.5,
    macd: 3.2,
    movingAverage20: 245.8,
    movingAverage50: 238.9,
    bollingerUpper: 265.2,
    bollingerLower: 231.4
  },
  AAPL: {
    rsi: 45.8,
    macd: -1.1,
    movingAverage20: 197.2,
    movingAverage50: 189.5,
    bollingerUpper: 205.8,
    bollingerLower: 185.3
  },
  GOOGL: {
    rsi: 58.9,
    macd: 2.1,
    movingAverage20: 140.8,
    movingAverage50: 138.2,
    bollingerUpper: 148.5,
    bollingerLower: 135.7
  },
  RELIANCE: {
    rsi: 38.2,
    macd: -12.5,
    movingAverage20: 2478.5,
    movingAverage50: 2501.2,
    bollingerUpper: 2589.8,
    bollingerLower: 2367.1
  }
};

export const mockNews: NewsItem[] = [
  {
    id: '1',
    title: 'Tesla Reports Strong Q4 Earnings, Beats Expectations',
    summary: 'Tesla announced better than expected quarterly results with strong vehicle deliveries and improved margins.',
    sentiment: 'positive',
    score: 0.85,
    timestamp: '2025-01-08T10:30:00Z',
    source: 'Reuters'
  },
  {
    id: '2',
    title: 'Apple Faces Supply Chain Challenges in Asian Markets',
    summary: 'Apple suppliers in Asia report potential delays due to logistics constraints affecting iPhone production.',
    sentiment: 'negative',
    score: -0.62,
    timestamp: '2025-01-08T09:15:00Z',
    source: 'Bloomberg'
  },
  {
    id: '3',
    title: 'Google AI Partnership Expands Cloud Services Revenue',
    summary: 'Alphabet announces new enterprise AI partnerships driving significant growth in cloud computing division.',
    sentiment: 'positive',
    score: 0.78,
    timestamp: '2025-01-08T08:45:00Z',
    source: 'TechCrunch'
  },
  {
    id: '4',
    title: 'Reliance Industries Announces Green Energy Investment',
    summary: 'Reliance commits $10 billion to renewable energy projects over the next five years.',
    sentiment: 'positive',
    score: 0.72,
    timestamp: '2025-01-08T07:20:00Z',
    source: 'Economic Times'
  }
];

export const aiPredictions: AIPrediction[] = [
  {
    symbol: 'TSLA',
    direction: 'up',
    confidence: 78,
    timeframe: '24h',
    targetPrice: 265.00,
    reasoning: 'Strong earnings momentum and positive sentiment analysis from recent news coverage.'
  },
  {
    symbol: 'AAPL',
    direction: 'down',
    confidence: 62,
    timeframe: '24h',
    targetPrice: 188.50,
    reasoning: 'Supply chain concerns and negative news sentiment may pressure stock in short term.'
  },
  {
    symbol: 'GOOGL',
    direction: 'up',
    confidence: 71,
    timeframe: '24h',
    targetPrice: 148.20,
    reasoning: 'AI partnership news and strong technical indicators suggest upward momentum.'
  },
  {
    symbol: 'RELIANCE',
    direction: 'up',
    confidence: 65,
    timeframe: '1w',
    targetPrice: 2520.00,
    reasoning: 'Green energy investment announcement and oversold technical conditions.'
  }
];