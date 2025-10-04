import React from 'react';
import { technicalIndicators } from '../utils/mockData';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface TechnicalIndicatorsProps {
  symbol: string;
}

const TechnicalIndicators: React.FC<TechnicalIndicatorsProps> = ({ symbol }) => {
  const indicators = technicalIndicators[symbol];
  
  if (!indicators) return null;

  const getRSIStatus = (rsi: number) => {
    if (rsi > 70) return { text: 'Overbought', color: 'text-red-400', bg: 'bg-red-900/20' };
    if (rsi < 30) return { text: 'Oversold', color: 'text-green-400', bg: 'bg-green-900/20' };
    return { text: 'Neutral', color: 'text-yellow-400', bg: 'bg-yellow-900/20' };
  };

  const getMACDStatus = (macd: number) => {
    return macd > 0 
      ? { text: 'Bullish', color: 'text-green-400', icon: TrendingUp }
      : { text: 'Bearish', color: 'text-red-400', icon: TrendingDown };
  };

  const rsiStatus = getRSIStatus(indicators.rsi);
  const macdStatus = getMACDStatus(indicators.macd);

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <h3 className="text-xl font-semibold text-white mb-6">Technical Indicators - {symbol}</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* RSI */}
        <div className="bg-gray-700 rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-300 text-sm">RSI (14)</span>
            <span className={`text-xs px-2 py-1 rounded ${rsiStatus.bg} ${rsiStatus.color}`}>
              {rsiStatus.text}
            </span>
          </div>
          <div className="text-2xl font-bold text-white">{indicators.rsi.toFixed(1)}</div>
          <div className="w-full bg-gray-600 rounded-full h-2 mt-2">
            <div 
              className="h-2 rounded-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500"
              style={{ width: `${(indicators.rsi / 100) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* MACD */}
        <div className="bg-gray-700 rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-300 text-sm">MACD</span>
            <span className={`text-xs px-2 py-1 rounded bg-gray-600 ${macdStatus.color} flex items-center gap-1`}>
              <macdStatus.icon className="w-3 h-3" />
              {macdStatus.text}
            </span>
          </div>
          <div className="text-2xl font-bold text-white">{indicators.macd.toFixed(2)}</div>
        </div>

        {/* Moving Averages */}
        <div className="bg-gray-700 rounded-lg p-4">
          <span className="text-gray-300 text-sm">Moving Averages</span>
          <div className="mt-2 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-300 text-sm">MA 20:</span>
              <span className="text-white font-semibold">${indicators.movingAverage20.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300 text-sm">MA 50:</span>
              <span className="text-white font-semibold">${indicators.movingAverage50.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Bollinger Bands */}
        <div className="bg-gray-700 rounded-lg p-4 md:col-span-2 lg:col-span-3">
          <span className="text-gray-300 text-sm">Bollinger Bands</span>
          <div className="mt-2 grid grid-cols-2 gap-4">
            <div className="flex justify-between">
              <span className="text-gray-300 text-sm">Upper Band:</span>
              <span className="text-green-400 font-semibold">${indicators.bollingerUpper.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300 text-sm">Lower Band:</span>
              <span className="text-red-400 font-semibold">${indicators.bollingerLower.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalIndicators;