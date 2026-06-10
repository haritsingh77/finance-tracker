import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation(); // gives you the current URL info
  const activeStyle = {
    fontWeight: "bold",
    textDecoration: "underline",
    color: "blue",
  };
  return (
    <nav
      style={{
        display: "flex",
        gap: "1rem",
        padding: "1rem",
        background: "#f0f0f0",
      }}
    >
      <Link to="/" style={location.pathname === "/" ? activeStyle : {}}>
        Dashboard
      </Link>
      <Link to="/add" style={location.pathname === "/add" ? activeStyle : {}}>
        Add Transaction
      </Link>
      <Link
        to="/transactions"
        style={location.pathname === "/transactions" ? activeStyle : {}}
      >
        Transactions
      </Link>
    </nav>
  );
}

export default Navbar;
