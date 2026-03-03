import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (username === "admin" && password === "admin123") {
      navigate("/admin");
    } else if (username === "user" && password === "user123") {
      navigate("/user");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="login-wrapper">

      <div className="login-left">
        <h2>Welcome Back 👋</h2>
      </div>

      <div className="login-right">
        <div className="login-form">
          <h3>Login</h3>

          <input
            type="text"
            placeholder="Username"
            className="login-input-new"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="login-input-new"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="login-btn-new"
            onClick={handleLogin}
          >
            Login
          </button>
        </div>
      </div>

    </div>
  );
}

export default Login;