const CurrencySelector = ({ currency, onChange, rates, loading }) => {
  // Use a subset of popular currencies for better UX
  const POPULAR_CURRENCIES = ['INR', 'EUR', 'GBP', 'USD', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY', 'NZD'];
  
  // If the API loaded and has our currencies, we show them. Otherwise just USD.
  const currenciesToShow = Object.keys(rates).length > 1 
    ? POPULAR_CURRENCIES.filter(c => rates[c]) 
    : ['INR'];

  if (loading) {
    return <div className="badge" style={{ padding: '0.4rem 1rem' }}>Loading currencies...</div>;
  }

  return (
    <select 
      id="currency-select"
      value={currency} 
      onChange={(e) => onChange(e.target.value)}
      className="form-control"
      style={{ width: 'auto', padding: '0.4rem 2rem 0.4rem 0.75rem', cursor: 'pointer', margin: 0, fontSize: 'var(--text-sm)', border: '1px solid var(--border-soft)' }}
      aria-label="Select Base Currency"
    >
      {currenciesToShow.map(c => (
        <option key={c} value={c}>{c}</option>
      ))}
    </select>
  );
};

export default CurrencySelector;
