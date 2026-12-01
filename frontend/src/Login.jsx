import { useState } from "react";
import { useNavigate } from "react-router-dom";

import './Login.css';

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
const navigate = useNavigate();
 const login = () => {
  if (user !== "admin") {
    alert("Wrong Username");
  } else if (pass !== "1234") {
    alert("Wrong Password");
  } else {
    navigate("/dashboard");
  }
};

  return (
    <div>
    
<div className="login-container">
  <div className="login-box">
    <h2>Login Form</h2>

    <input
      type="text" placeholder="Username"onChange={(e) => setUser(e.target.value)}
    />

    <input
      type="password" placeholder="Password" onChange={(e) => setPass(e.target.value)}
    />

    <button onClick={login}>Login</button>
  </div>
</div>
         </div>
  );
}