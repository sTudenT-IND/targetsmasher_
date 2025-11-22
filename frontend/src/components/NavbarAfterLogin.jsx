import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px 30px", background: "#f3f3f3", display: "flex", justifyContent: "space-between" }}>
      <Link to="/"><h2>Target Smasher</h2></Link>
      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/userprofile">Profile</Link>
        <Link to="/history">History</Link>
      </div>
    </nav>
  );
}

export default Navbar;
