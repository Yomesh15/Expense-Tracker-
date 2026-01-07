import { useExpense } from "../Context/ExpenseContext";

const Summary = () => {
  const { expenses } = useExpense();
  const total = expenses.reduce((a, b) => a + b.amount, 0);

  return (
    <div className="summary">
      <h3>Total Expense</h3>
      <h1>₹{total}</h1>
    </div>
  );
};

export default Summary;
