import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setpass] = useState("");

  const login = () => {
    if (!email || !pass) {
      alert("Please Fill All Credentials !")
    }
    else {
      localStorage.setItem("token", "demo-token");
      nav("/dashboard");
      alert("User Login Successfully !")
    }
  };

  return (
    <div className="auth">
      <h2>Login</h2>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" onChange={(e) => setpass(e.target.value)} />
      <button onClick={login}>Login</button>
      <span>New User ? <Link to={"/register"} className="link">Register</Link></span>
    </div>
  );
};

export default Login;
