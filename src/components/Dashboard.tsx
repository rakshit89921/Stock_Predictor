import React, { useState, useEffect } from 'react';
import { watchlistStocks } from '../utils/mockData';
import StockChart from './StockChart';
import TechnicalIndicators from './TechnicalIndicators';
import NewsSentiment from './NewsSentiment';
import AIPredictions from './AIPredictions';
import { Stock } from '../types';
import { TrendingUp, TrendingDown, DollarSign, BarChart3, Activity } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [selectedStock, setSelectedStock] = useState('TSLA');
  const [liveStocks, setLiveStocks] = useState<Stock[]>(watchlistStocks);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStocks(prevStocks =>
        prevStocks.map(stock => ({
          ...stock,
          price: stock.price + (Math.random() - 0.5) * stock.price * 0.002,
          change: stock.change + (Math.random() - 0.5) * 0.5,
          changePercent: stock.changePercent + (Math.random() - 0.5) * 0.1,
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(2)}T`;
    if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`;
    if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`;
    return `$${marketCap.toFixed(2)}`;
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1e9) return `${(volume / 1e9).toFixed(2)}B`;
    if (volume >= 1e6) return `${(volume / 1e6).toFixed(2)}M`;
    if (volume >= 1e3) return `${(volume / 1e3).toFixed(2)}K`;
    return volume.toString();
  };

  return (
    <div className="p-6 space-y-8">
      {/* Market Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {liveStocks.map((stock) => (
          <div
            key={stock.symbol}
            onClick={() => setSelectedStock(stock.symbol)}
            className={`bg-gray-800 rounded-xl p-6 border cursor-pointer transition-all hover:shadow-lg ${
              selectedStock === stock.symbol 
                ? 'border-blue-500 shadow-blue-500/20' 
                : 'border-gray-700 hover:border-gray-600'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-white font-bold text-lg">{stock.symbol}</h3>
                <p className="text-gray-400 text-sm">{stock.name}</p>
              </div>
              {stock.change >= 0 ? (
                <TrendingUp className="w-6 h-6 text-green-400" />
              ) : (
                <TrendingDown className="w-6 h-6 text-red-400" />
              )}
            </div>
            
            <div className="mb-3">
              <div className="text-2xl font-bold text-white">${stock.price.toFixed(2)}</div>
              <div className={`flex items-center gap-1 text-sm font-medium ${
                stock.change >= 0 ? 'text-green-400' : 'text-red-400'
              }`}>
                {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}
                ({stock.changePercent.toFixed(2)}%)
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-gray-400">
                <span>Volume:</span>
                <span>{formatVolume(stock.volume)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Market Cap:</span>
                <span>{formatMarketCap(stock.marketCap)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>P/E Ratio:</span>
                <span>{stock.pe.toFixed(1)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Market Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="w-8 h-8 text-green-400" />
            <div>
              <h3 className="text-white font-semibold">Total Portfolio Value</h3>
              <p className="text-gray-400 text-sm">Across all positions</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-white">$2,847,293</div>
          <div className="text-green-400 text-sm font-medium">+12.34% today</div>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="w-8 h-8 text-blue-400" />
            <div>
              <h3 className="text-white font-semibold">Active Positions</h3>
              <p className="text-gray-400 text-sm">Open market positions</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-white">24</div>
          <div className="text-blue-400 text-sm font-medium">8 winning positions</div>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <Activity className="w-8 h-8 text-purple-400" />
            <div>
              <h3 className="text-white font-semibold">AI Accuracy</h3>
              <p className="text-gray-400 text-sm">Last 30 days</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-white">73.2%</div>
          <div className="text-purple-400 text-sm font-medium">+2.1% vs last month</div>
        </div>
      </div>

      {/* Main Chart */}
      <StockChart symbol={selectedStock} />

      {/* Technical Indicators */}
      <TechnicalIndicators symbol={selectedStock} />

      {/* Two Column Layout for News and AI Predictions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <NewsSentiment />
        <AIPredictions />
      </div>
    </div>
  );
};

export default Dashboard;