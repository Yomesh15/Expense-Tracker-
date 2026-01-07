import { useExpense } from "../Context/ExpenseContext";

const ExpenseList = () => {
  const { expenses, deleteExpense } = useExpense();

  return (
    <div className="card">
      <h3>Expenses</h3>
      {expenses.map(e => (
        <div className="expense" key={e.id}>
          <span>{e.title}</span>
          <span>₹{e.amount}</span>
          <button onClick={() => deleteExpense(e.id)} className="removeexpense">❌</button>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
