import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {

  return (

    <div className="sidebar">

      <h2>Menu</h2>

      <Link to="/dashboard">Dashboard</Link>

      <Link to="/students">Students</Link>

      <Link to="/add-student">Add Student</Link>

      <Link to="/edit-student">Edit Student</Link>

    </div>

  );

}

export default Sidebar;