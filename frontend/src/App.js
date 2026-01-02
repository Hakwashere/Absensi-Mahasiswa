import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import TambahAbsensi from "./pages/TambahAbsensi";
import EditAbsensi from "./pages/EditAbsensi";

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tambah" element={<TambahAbsensi />} />
          <Route path="/edit/:id" element={<EditAbsensi />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
