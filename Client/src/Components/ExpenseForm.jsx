import { useState } from "react";
import { useExpense } from "../Context/ExpenseContext";

const ExpenseForm = () => {
  const { addExpense } = useExpense();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const submit = () => {
    if (!title) {
      alert("Enter Name of Expense !")
    }
    else if (!amount){
      alert("You not Entered any amount !")
    }
    else {
      addExpense({
        id: Date.now(),
        title,
        amount: Number(amount),
        date: new Date().toLocaleDateString()
      });
      setTitle("");
      setAmount("");
    }
  };

  return (
    <div className="card">
      <h3>Add Expense</h3>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Amount" type="number" value={amount} onChange={e => setAmount(e.target.value)} />
      <button onClick={submit} className="add">Add</button>
    </div>
  );
};

export default ExpenseForm;
