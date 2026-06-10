import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

function TransactionDetail({ transactions }) {
  const { id } = useParams(); // reads the :id from the URL
  const transaction = transactions.find((t) => t.id === Number(id));
  if (!transaction) return <h2>Transaction not found!</h2>;

  return (
    <div>
      <h2>Transaction Detail</h2>
      <p>
        <strong>Type :</strong>
        {transaction.type}
      </p>
      <p>
        <strong>Description :</strong>
        {transaction.description}
      </p>
      <p>
        <strong>Amount :</strong>
        {transaction.amount}
      </p>
      <Link to="/transactions">- Back to List</Link>
    </div>
  );
}

export default TransactionDetail;
