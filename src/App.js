import React from "react";
import { Route, Routes } from "react-router-dom";
import { Countdown } from "./Pages/Countdown";
import { Home } from "./Pages/Home";
import { TaskPage } from "./Pages/TaskPage";

function App() {
  return (
    <>
      <Routes>
        {/* Change route */}
        <Route path="/-" element={<Home />} />
        <Route path="/Countdown" element={<Countdown />} />
        {/* Change route */}
        <Route path="/" element={<TaskPage />} />
      </Routes>
    </>
  );
}

export default App;
