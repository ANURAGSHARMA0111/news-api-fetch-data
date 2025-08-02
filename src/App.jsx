// // src/App.js
// import React from "react";
// import Home from "./pages/Home";
// import "bootstrap/dist/css/bootstrap.min.css";

// const App = () => {
//   return <Home />;
// };

// export default App;
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Sports from "./pages/Sports";
import Technology from "./pages/Technology";
import Entertainment from "./pages/Entertainment";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/entertainment" element={<Entertainment />} />
      </Routes>
    </Router>
  );
};

export default App;
