import React from 'react';
import { aiPredictions } from '../utils/mockData';
import { TrendingUp, TrendingDown, Target, Brain, Clock } from 'lucide-react';

const AIPredictions: React.FC = () => {
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center gap-3 mb-6">
        <Brain className="w-6 h-6 text-purple-400" />
        <h3 className="text-xl font-semibold text-white">AI Market Predictions</h3>
        <span className="text-xs px-2 py-1 rounded bg-purple-900/20 text-purple-400 border border-purple-500/20">
          BETA
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {aiPredictions.map((prediction) => (
          <div 
            key={prediction.symbol} 
            className="bg-gray-700 rounded-lg p-5 border border-gray-600 hover:border-purple-500/50 transition-all hover:shadow-lg"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  prediction.direction === 'up' ? 'bg-green-900/30' : 'bg-red-900/30'
                }`}>
                  {prediction.direction === 'up' ? 
                    <TrendingUp className="w-5 h-5 text-green-400" /> : 
                    <TrendingDown className="w-5 h-5 text-red-400" />
                  }
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">{prediction.symbol}</h4>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Clock className="w-3 h-3" />
                    {prediction.timeframe}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-2xl font-bold text-white">
                  {prediction.confidence}%
                </div>
                <div className="text-xs text-gray-400">Confidence</div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300 text-sm">Target Price:</span>
                <span className="text-white font-semibold">${prediction.targetPrice.toFixed(2)}</span>
              </div>
              
              <div className="w-full bg-gray-600 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    prediction.direction === 'up' ? 'bg-green-400' : 'bg-red-400'
                  }`}
                  style={{ width: `${prediction.confidence}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-3">
              <h5 className="text-white text-sm font-medium mb-2">AI Analysis:</h5>
              <p className="text-gray-300 text-xs leading-relaxed">{prediction.reasoning}</p>
            </div>

            <div className="mt-4 flex justify-between items-center">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                prediction.direction === 'up' ? 
                'text-green-400 bg-green-900/20 border border-green-500/20' : 
                'text-red-400 bg-red-900/20 border border-red-500/20'
              }`}>
                {prediction.direction === 'up' ? 'BULLISH' : 'BEARISH'} SIGNAL
              </span>
              
              <button className="text-purple-400 hover:text-purple-300 text-xs font-medium transition-colors">
                View Details →
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-purple-900/10 border border-purple-500/20 rounded-lg">
        <div className="flex items-start gap-3">
          <Brain className="w-5 h-5 text-purple-400 mt-0.5" />
          <div>
            <h4 className="text-purple-400 font-medium text-sm mb-1">AI Model Information</h4>
            <p className="text-gray-300 text-xs leading-relaxed">
              Our AI models analyze technical indicators, news sentiment, market trends, and historical patterns 
              to generate predictions. Results are for informational purposes only and should not be considered 
              as financial advice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIPredictions;