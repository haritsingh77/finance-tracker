import { Link } from "react-router-dom";

export default function Transactionlist({ transactions, onDelete }) {
  return (
    <ul>
      {transactions.map((transaction) => (
        <li key={transaction.id}>
          <Link to={`/transactions/${transaction.id}`}>
            {transaction.type} - {transaction.amount} -{" "}
            {transaction.description}
          </Link>
          <button onClick={() => onDelete(transaction.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
