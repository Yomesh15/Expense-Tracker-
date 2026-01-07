import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="navbar">
      <h2 className="logo">Expense Tracker</h2>

      <div className="nav-links">
        {!token ? (
          <>
            <Link to="/">Login</Link>
            <Link to="/register" className="register-btn">Register</Link>
          </>
        ) : (
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
