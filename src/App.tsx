import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Ticker from './components/Ticker';
import Dashboard from './components/Dashboard';
import StockChart from './components/StockChart';
import TechnicalIndicators from './components/TechnicalIndicators';
import NewsSentiment from './components/NewsSentiment';
import AIPredictions from './components/AIPredictions';
import { watchlistStocks } from './utils/mockData';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'live-prices':
        return (
          <div className="p-6 space-y-8">
            <h2 className="text-2xl font-bold text-white">Live Stock Prices</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {watchlistStocks.slice(0, 2).map(stock => (
                <StockChart key={stock.symbol} symbol={stock.symbol} />
              ))}
            </div>
          </div>
        );
      case 'predictions':
        return (
          <div className="p-6">
            <AIPredictions />
          </div>
        );
      case 'analytics':
        return (
          <div className="p-6 space-y-8">
            <h2 className="text-2xl font-bold text-white">Market Analytics</h2>
            <TechnicalIndicators symbol="TSLA" />
            <TechnicalIndicators symbol="AAPL" />
          </div>
        );
      case 'indicators':
        return (
          <div className="p-6">
            <TechnicalIndicators symbol="TSLA" />
          </div>
        );
      case 'news':
        return (
          <div className="p-6">
            <NewsSentiment />
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="ml-64">
        <Ticker />
        <main className="min-h-screen">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;