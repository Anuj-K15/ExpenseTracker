import { useState } from 'react';


const AddExpenseForm = ({ onAddExpense }) => {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  const PREDEFINED_CATEGORIES = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Health', 'Other'];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !amount.trim() || !category.trim()) {
      setError('Please fill out all fields.');
      return;
    }

    if (isNaN(amount) || parseFloat(amount) <= 0) {
      setError('Please enter a valid positive amount.');
      return;
    }

    onAddExpense({
      name: name.trim(),
      amount: parseFloat(amount),
      category: category.trim(),
    });

    // Reset form
    setName('');
    setAmount('');
    setCategory('');
  };

  return (
    <div className="card expense-form-card">
      <h2 className="card-title">Add Expense</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-group">
          <label htmlFor="name">Expense Name</label>
          <input 
            type="text" 
            id="name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="e.g. Groceries"
            className="form-control"
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount</label>
          <input 
            type="number" 
            id="amount" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
            placeholder="0.00"
            step="0.01"
            className="form-control"
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select 
            id="category" 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            className="form-control"
          >
            <option value="" disabled>Select a category</option>
            {PREDEFINED_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn btn-primary btn-block">
          Add Expense
        </button>
      </form>
    </div>
  );
};

export default AddExpenseForm;
