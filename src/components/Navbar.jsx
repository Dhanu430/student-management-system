import "./Navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  function nav() {
    navigate("/");
  }

  return (

    <div className="navbar">

      <h2>🎓 Student Management System</h2>

      <button className="logout-btn" onClick={nav}>
        Logout
      </button>

    </div>

  );

}

export default Navbar;