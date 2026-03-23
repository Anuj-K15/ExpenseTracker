import { useState, useMemo, useEffect } from 'react';
import AddExpenseForm from './components/AddExpenseForm';
import ExpenseList from './components/ExpenseList';
import SummaryDisplay from './components/SummaryDisplay';
import CurrencySelector from './components/CurrencySelector';
import LiveCurrencyConverter from './components/LiveCurrencyConverter';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [currency, setCurrency] = useState('INR');
  const [exchangeRates, setExchangeRates] = useState({ INR: 1 });
  const [loadingRates, setLoadingRates] = useState(true);
  const [rateError, setRateError] = useState('');

  // Fetch exchange rates on component mount
  useEffect(() => {
    const fetchRates = async () => {
      try {
        const response = await fetch('https://open.er-api.com/v6/latest/INR');
        if (!response.ok) throw new Error('Failed to fetch rates');
        const data = await response.json();
        setExchangeRates(data.rates);
      } catch (err) {
        setRateError('Live conversion unavailable. Defaulting to INR.');
      } finally {
        setLoadingRates(false);
      }
    };
    fetchRates();
  }, []);

  const addExpense = (expense) => {
    setExpenses(prev => [...prev, { ...expense, id: Date.now().toString() }]);
  };

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id));
  };

  const totalExpense = useMemo(() => {
    return expenses.reduce((total, exp) => total + parseFloat(exp.amount), 0);
  }, [expenses]);

  const categoryBreakdown = useMemo(() => {
    return expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + parseFloat(exp.amount);
      return acc;
    }, {});
  }, [expenses]);

  const currentRate = exchangeRates[currency] || 1;

  return (
    <div className="app-container">
      <header className="app-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{ flex: '1 1 auto', minWidth: 0 }}>
            <h1>Personal Finance Dashboard</h1>
            <p className="subtitle">Track and analyze your daily expenses effortlessly.</p>
            <div className="converter-container" style={{ marginTop: '1.5rem' }}>
              <LiveCurrencyConverter rates={exchangeRates} />
            </div>
            {rateError && <div className="error-message" style={{ maxWidth: '400px', marginTop: '1rem' }}>{rateError}</div>}
          </div>
          
          <div className="currency-controls" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem', flexShrink: 0 }}>
            <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--ink-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Base Currency</span>
            <CurrencySelector 
              currency={currency} 
              onChange={setCurrency} 
              rates={exchangeRates} 
              loading={loadingRates} 
            />
          </div>
        </div>
      </header>

      <main className="app-main-content">
        <section className="top-summary-section">
          <SummaryDisplay 
            total={totalExpense} 
            breakdown={categoryBreakdown} 
            currency={currency}
            rate={currentRate}
          />
        </section>

        <div className="app-layout">
          <aside className="app-sidebar">
            <AddExpenseForm onAddExpense={addExpense} />
          </aside>
          
          <section className="app-content">
            <ExpenseList 
              expenses={expenses} 
              onDeleteExpense={deleteExpense} 
              currency={currency}
              rate={currentRate}
            />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
