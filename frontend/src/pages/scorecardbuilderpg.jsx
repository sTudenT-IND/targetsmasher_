import React from "react";
import Navbar from "../components/Navbar";

function ScorecardBuilder() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "50px" }}>
        <h1>Scorecard Builder</h1>
        <p>Create your daily targets and assign points.</p>
        {/* Add forms/inputs for subjects and scores */}
      </div>
    </>
  );
}

export default ScorecardBuilder;
