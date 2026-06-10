import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import TransactionForm from "./AddTransaction";
import TransactionList from "./TransactionList";
import TransactionSummary from "./Summary";
import TransactionDetail from "./TransactionDetail";

function App() {
  const [transaction, setTransaction] = useState([]);

  function AddTransaction(transaction) {
    setTransaction((prev) => [...prev, transaction]);
  }

  function DeleteTransaction(id) {
    setTransaction((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <BrowserRouter>
      <Navbar />
      <div style={{ padding: "1rem" }}>
        <Routes>
          <Route
            path="/"
            element={<TransactionSummary transactions={transaction} />}
          />
          <Route
            path="/add"
            element={<TransactionForm onAdd={AddTransaction} />}
          />
          <Route
            path="/transactions"
            element={
              <TransactionList
                transactions={transaction}
                onDelete={DeleteTransaction}
              />
            }
          />
          <Route
            path="/transactions/:id"
            element={<TransactionDetail transactions={transaction} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
