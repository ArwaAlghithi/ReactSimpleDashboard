import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login({ setIsLoggedin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "Arwa@gmail.com" && password === "123456") {
      setIsLoggedin(true);
      navigate("/Dashboard");
    } else {
      setError("Wrong Email or Password");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>login</h2>
        <form onSubmit={handleLogin}>
          {error && <p className="error-message">{error}</p>}
          <div className="form-group">
            <label>Email</label>
            <input
              type="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
            />
            <button type="submit" className="login-btn">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
