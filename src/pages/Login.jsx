import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  return (
    <div className="login-container">

      <div className="login-card">

        <div className="login-header">
          <h1>Student Management System</h1>
          <p>Manage Students, Courses and More</p>
        </div>

        <div className="login-body">

          <h2>Welcome Back!</h2>
          <p>Please login to continue</p>

          <label>Username</label>

          <input
            type="text"
            placeholder="Enter your username"
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
          />

          <div className="options">

            <div>
              <input type="checkbox" />
              <span> Remember me</span>
            </div>

            <a href="#">Forgot Password?</a>

          </div>

          <button onClick={() => navigate("/dashboard")}>
            Login
          </button>

          <div className="signup">
            Don't have an account?
            <a href="#"> Sign Up</a>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;