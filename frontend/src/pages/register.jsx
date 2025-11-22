import React from "react";
import { Link } from "react-router-dom";

function Register() {
  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Register</h1>
      <form style={{ display: "inline-block", textAlign: "left", marginTop: "20px" }}>
        <label>Name:</label><br />
        <input type="text" /><br />
        <label>Email:</label><br />
        <input type="email" /><br />
        <label>Password:</label><br />
        <input type="password" /><br />
        <button type="submit">Register</button>
      </form>
      <p style={{ marginTop: "10px" }}>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}

export default Register;
