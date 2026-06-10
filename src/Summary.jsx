function TransactionSummary({ transactions }) {
  const totalIncome = transactions
    .filter((t) => t.type !== "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type !== "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const totalBalance = totalIncome - totalExpense;

  return (
    <div>
      <p>
        <strong>Total Income:</strong>
        {totalIncome}
      </p>
      <p>
        <strong>Total Expense:</strong>
        {totalExpense}
      </p>
      <p>
        <strong>Total Balance:</strong>
        {totalBalance}
      </p>
    </div>
  );
}

export default TransactionSummary;
