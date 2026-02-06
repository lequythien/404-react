import React from "react";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import { Route, Routes } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Route không tồn tại */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
