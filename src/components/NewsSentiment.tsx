import React from 'react';
import { mockNews } from '../utils/mockData';
import { TrendingUp, TrendingDown, Minus, Clock, ExternalLink } from 'lucide-react';

const NewsSentiment: React.FC = () => {
  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'negative': return <TrendingDown className="w-4 h-4 text-red-400" />;
      default: return <Minus className="w-4 h-4 text-yellow-400" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-400 bg-green-900/20 border-green-500/20';
      case 'negative': return 'text-red-400 bg-red-900/20 border-red-500/20';
      default: return 'text-yellow-400 bg-yellow-900/20 border-yellow-500/20';
    }
  };

  const overallSentiment = mockNews.reduce((acc, news) => acc + news.score, 0) / mockNews.length;

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-white">Market News & Sentiment</h3>
        <div className="flex items-center gap-2">
          <span className="text-gray-300 text-sm">Overall Sentiment:</span>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            overallSentiment > 0.2 ? 'text-green-400 bg-green-900/20' :
            overallSentiment < -0.2 ? 'text-red-400 bg-red-900/20' :
            'text-yellow-400 bg-yellow-900/20'
          }`}>
            {overallSentiment > 0.2 ? 'Bullish' : overallSentiment < -0.2 ? 'Bearish' : 'Neutral'}
            ({(overallSentiment * 100).toFixed(0)}%)
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {mockNews.map((news) => (
          <div 
            key={news.id} 
            className="bg-gray-700 rounded-lg p-4 border border-gray-600 hover:border-blue-500/50 transition-all hover:shadow-lg cursor-pointer"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                {getSentimentIcon(news.sentiment)}
                <span className={`px-2 py-1 rounded text-xs font-medium border ${getSentimentColor(news.sentiment)}`}>
                  {news.sentiment.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Clock className="w-3 h-3" />
                {new Date(news.timestamp).toLocaleDateString()}
                <span className="text-gray-500">•</span>
                <span>{news.source}</span>
              </div>
            </div>
            
            <h4 className="text-white font-semibold mb-2 line-clamp-2">{news.title}</h4>
            <p className="text-gray-300 text-sm mb-3 line-clamp-2">{news.summary}</p>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-xs">Sentiment Score:</span>
                <div className="flex items-center gap-1">
                  <div className="w-20 bg-gray-600 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full ${
                        news.score > 0 ? 'bg-green-400' : news.score < 0 ? 'bg-red-400' : 'bg-yellow-400'
                      }`}
                      style={{ width: `${Math.abs(news.score) * 100}%` }}
                    ></div>
                  </div>
                  <span className={`text-xs font-medium ${
                    news.score > 0 ? 'text-green-400' : news.score < 0 ? 'text-red-400' : 'text-yellow-400'
                  }`}>
                    {(news.score * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
              <button className="text-blue-400 hover:text-blue-300 transition-colors">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsSentiment;