import React from "react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Login</h1>
      <form style={{ display: "inline-block", textAlign: "left", marginTop: "20px" }}>
        <label>Email:</label><br />
        <input type="email" /><br />
        <label>Password:</label><br />
        <input type="password" /><br />
        <button type="submit">Login</button>
      </form>
      <p style={{ marginTop: "10px" }}>Don't have an account? <Link to="/register">Register</Link></p>
    </div>
  );
}

export default Login;
