import React, { useState, useEffect } from 'react';
import { majorIndexes } from '../utils/mockData';
import { Stock } from '../types';

const Ticker: React.FC = () => {
  const [tickerData, setTickerData] = useState<Stock[]>(majorIndexes);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerData(prevData =>
        prevData.map(stock => ({
          ...stock,
          price: stock.price + (Math.random() - 0.5) * stock.price * 0.001,
          change: stock.change + (Math.random() - 0.5) * 2,
          changePercent: stock.changePercent + (Math.random() - 0.5) * 0.1,
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-800 border-b border-gray-700 py-4 overflow-hidden">
      <div className="flex animate-pulse">
        <div className="flex gap-8 min-w-max px-6">
          {tickerData.map((index) => (
            <div key={index.symbol} className="flex items-center gap-2">
              <span className="text-white font-semibold">{index.symbol}</span>
              <span className="text-white">{index.price.toFixed(2)}</span>
              <span className={`flex items-center gap-1 text-sm font-medium ${
                index.change >= 0 ? 'text-green-400' : 'text-red-400'
              }`}>
                {index.change >= 0 ? '+' : ''}{index.change.toFixed(2)}
                ({index.changePercent.toFixed(2)}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Ticker;