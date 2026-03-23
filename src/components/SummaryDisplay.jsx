const SummaryDisplay = ({ total, breakdown, currency, rate }) => {
  const breakdownEntries = Object.entries(breakdown);
  const convertedTotal = total * rate;
  const locale = currency === 'INR' ? 'en-IN' : 'en-US';

  return (
    <div className="summary-grid">
      <div className="card summary-card total-card">
        <h2 className="summary-title">Total Expense</h2>
        <div className="total-amount">
          {new Intl.NumberFormat(locale, { style: 'currency', currency: currency }).format(convertedTotal)}
        </div>
      </div>
      
      <div className="card summary-card breakdown-card">
        <h2 className="summary-title">Category Breakdown</h2>
        {breakdownEntries.length === 0 ? (
          <p className="text-gray-500" style={{ marginTop: '1rem' }}>No data to display.</p>
        ) : (
          <div className="breakdown-grid">
            {breakdownEntries.map(([category, amount]) => (
              <div key={category} className="breakdown-item">
                <span className="breakdown-category">{category}</span>
                <span className="breakdown-amount">
                  {new Intl.NumberFormat(locale, { style: 'currency', currency: currency }).format(amount * rate)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SummaryDisplay;
