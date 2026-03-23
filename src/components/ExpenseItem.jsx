const ExpenseItem = ({ expense, onDelete, currency = 'INR', rate = 1 }) => {
  const { id, name, category, amount } = expense;
  
  const locale = currency === 'INR' ? 'en-IN' : 'en-US';
  const formattedAmount = new Intl.NumberFormat(locale, { 
    style: 'currency', 
    currency: currency 
  }).format(amount * rate);
  
  return (
    <div className="expense-item">
      <div className="expense-details">
        <h3 className="expense-name">{name}</h3>
        <span className="badge category-badge text-xs">{category}</span>
      </div>
      <div className="expense-actions">
        <span className="expense-amount">{formattedAmount}</span>
        <button 
          className="btn btn-icon btn-danger btn-sm" 
          onClick={() => onDelete(id)}
          aria-label="Delete expense"
          title="Delete expense"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;
