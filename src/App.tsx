
import { Routes, Route } from "react-router";

import Header from "./components/header/Header";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route
          path="/doctors"
          element={<h1>Doctors Page</h1>}
        />
        <Route
          path="/hospitals"
          element={<h1>Hospitals Page</h1>}
        />
        <Route
          path="/pharmacy"
          element={<h1>Pharmacy Page</h1>}
        />
        <Route
          path="/diagnostics"
          element={<h1>Diagnostics Page</h1>}
        />
        <Route
          path="/medical-tourism"
          element={<h1>Medical Tourism Page</h1>}
        />
      </Routes>
    </>
  );
}

export default App;
