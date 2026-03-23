import ExpenseItem from './ExpenseItem';

const ExpenseList = ({ expenses, onDeleteExpense, currency, rate }) => {
  if (expenses.length === 0) {
    return (
      <div className="card text-center empty-state">
        <p className="text-gray-500">No expenses logged yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="card expense-list-card">
      <h2 className="card-title">Recent Expenses</h2>
      <div className="expense-list">
        {expenses.map(expense => (
          <ExpenseItem 
            key={expense.id} 
            expense={expense} 
            onDelete={onDeleteExpense} 
            currency={currency}
            rate={rate}
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;
