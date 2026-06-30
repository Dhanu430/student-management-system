import "./Dashboard.css";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";

function Dashboard() {

  return (

    <div>

      <Navbar />

      <div className="dashboard-container">

        <Sidebar />

        <div className="dashboard-content">

          <h1>Dashboard</h1>

          <p>Welcome Dhanu 👋</p>

          <div className="card-container">

            <Card
              title="Total Students"
              value="120"
            />

            <Card
              title="Boys"
              value="70"
            />

            <Card
              title="Girls"
              value="50"
            />

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;