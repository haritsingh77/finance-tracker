import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TransactionForm({ onAdd }) {
  const navigate = useNavigate();
  const [type, setType] = useState("income");
  const [amount, setAmount] = useState(0);
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      id: Date.now(),
      description,
      amount: Number(amount),
      type,
    });
    //reset
    setDescription("");
    setAmount(0);
    setType("income");
    navigate("/transactions");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Transaction Type</label>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>
      <div>
        <label>Amount</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        ></input>
      </div>
      <div>
        <label>Description</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></input>
      </div>
      <button type="submit">Add Transaction</button>
    </form>
  );
}
