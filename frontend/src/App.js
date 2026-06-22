import React, { useState } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './App.css';

const API = 'https://stock-visualizer-api-9zn2.onrender.com';
const PERIODS = [
  { label: '1W', value: '5d' },
  { label: '1M', value: '1mo' },
  { label: '3M', value: '3mo' },
  { label: '1Y', value: '1y' },
];

function App() {
  const [symbol, setSymbol] = useState('');
  const [period, setPeriod] = useState('1mo');
  const [stock, setStock] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchStock = async () => {
    if (!symbol) return;
    setLoading(true);
    setError('');
    setStock(null);
    try {
      const res = await axios.get(`${API}/stock/${symbol}?period=${period}`);
      setStock(res.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    }
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') fetchStock();
  };

  const getChange = () => {
    if (!stock || stock.data.length < 2) return null;
    const first = stock.data[0].close;
    const last = stock.data[stock.data.length - 1].close;
    const change = last - first;
    const pct = ((change / first) * 100).toFixed(2);
    return { change: change.toFixed(2), pct, positive: change >= 0 };
  };

  const change = getChange();

  return (
    <div className="app">
      <h1>Stock Price Visualizer</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter stock symbol (e.g. AAPL, TSLA, MSFT)"
          value={symbol}
          onChange={e => setSymbol(e.target.value.toUpperCase())}
          onKeyDown={handleKey}
        />
        <button onClick={fetchStock}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}
      {loading && <p className="loading">Fetching data...</p>}

      {stock && (
        <div className="stock-card">
          <div className="stock-header">
            <div>
              <h2>{stock.name}</h2>
              <span className="symbol">{stock.symbol}</span>
            </div>
            <div className="price-box">
              <strong className="price">{stock.currency} {stock.current_price}</strong>
              {change && (
                <span className={`change ${change.positive ? 'up' : 'down'}`}>
                  {change.positive ? '▲' : '▼'} {Math.abs(change.change)} ({change.pct}%)
                </span>
              )}
            </div>
          </div>

          <div className="period-tabs">
            {PERIODS.map(p => (
              <button
                key={p.value}
                className={`tab ${period === p.value ? 'active' : ''}`}
                onClick={() => { setPeriod(p.value); }}
              >
                {p.label}
              </button>
            ))}
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stock.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11 }}
                tickFormatter={d => d.slice(5)}
              />
              <YAxis
                domain={['auto', 'auto']}
                tick={{ fontSize: 11 }}
                tickFormatter={v => `${v}`}
              />
              <Tooltip
                formatter={(value) => [`${stock.currency} ${value}`, 'Price']}
                labelFormatter={l => `Date: ${l}`}
              />
              <Line
                type="monotone"
                dataKey="close"
                stroke="#1a56a0"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>

          <div className="stats">
            <div className="stat">
              <span>Open</span>
              <strong>{stock.data[stock.data.length - 1]?.open}</strong>
            </div>
            <div className="stat">
              <span>High</span>
              <strong>{stock.data[stock.data.length - 1]?.high}</strong>
            </div>
            <div className="stat">
              <span>Low</span>
              <strong>{stock.data[stock.data.length - 1]?.low}</strong>
            </div>
            <div className="stat">
              <span>Close</span>
              <strong>{stock.data[stock.data.length - 1]?.close}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
