import React from "react";
import Navbar from "../components/Navbar";

function UserProfile() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "50px" }}>
        <h1>User Profile</h1>
        <p>Profile stats and info (like LeetCode profile).</p>
      </div>
    </>
  );
}

export default UserProfile;
