import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/register";
import ScorecardBuilder from "./pages/scorecardbuilderpg";
import TodaysTarget from "./pages/todaystarget";
import UserProfile from "./pages/userprofilepg";
import History from "./pages/history";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/scorecard-builder" element={<ScorecardBuilder />} />
        <Route path="/todays-target" element={<TodaysTarget />} />
        <Route path="/userprofile" element={<UserProfile />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </Router>
  );
}

export default App;
