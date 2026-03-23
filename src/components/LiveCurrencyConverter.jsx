import { useState } from 'react';

const POPULAR_CURRENCIES = ['INR', 'EUR', 'GBP', 'USD', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY', 'NZD'];

const LiveCurrencyConverter = ({ rates }) => {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const fromRate = rates[fromCurrency] || 1;
  const toRate = rates[toCurrency] || 1;
  
  // Calculate converted value mathematically
  const convertedValue = (amount / fromRate) * toRate;

  return (
    <div className="live-converter-wrapper">
      <span className="converter-label">
        Live Currency Converter
      </span>
      <div className="converter-row">
        <input 
          type="number" 
          className="form-control converter-input" 
          value={amount} 
          onChange={(e) => setAmount(Number(e.target.value))}
          min="0"
          step="any"
        />
        
        <select 
          className="form-control converter-select" 
          value={fromCurrency} 
          onChange={(e) => setFromCurrency(e.target.value)}
        >
          {POPULAR_CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        
        <button 
          className="converter-swap-btn" 
          onClick={handleSwap}
          title="Swap currencies"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 3 21 3 21 8"></polyline>
            <line x1="4" y1="14" x2="21" y2="3"></line>
            <polyline points="8 21 3 21 3 16"></polyline>
            <line x1="20" y1="10" x2="3" y2="21"></line>
          </svg>
        </button>
        
        <select 
          className="form-control converter-select" 
          value={toCurrency} 
          onChange={(e) => setToCurrency(e.target.value)}
        >
          {POPULAR_CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        
        <div className="converter-result">
          {new Intl.NumberFormat(toCurrency === 'INR' ? 'en-IN' : 'en-US', { style: 'currency', currency: toCurrency }).format(convertedValue)}
        </div>
      </div>
    </div>
  );
};

export default LiveCurrencyConverter;
