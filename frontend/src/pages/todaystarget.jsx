import React from "react";
import Navbar from "../components/Navbar";

function TodaysTarget() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "50px" }}>
        <h1>Today's Target</h1>
        <p>See charts and progress for today.</p>
        {/* Use chart.js or react-chartjs-2 here */}
      </div>
    </>
  );
}

export default TodaysTarget;
