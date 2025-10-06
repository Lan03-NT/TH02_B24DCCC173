import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import WeatherApp from "./bai1/WeatherApp";
import StudentsApp from "./bai2/StudentsApp";
import NewsApp from "./bai3/NewsApp";

const Nav: React.FC = () => (
  <div style={{ background: "#0d6efd", color: "white", padding: "10px 16px" }}>
    <nav style={{ maxWidth: 1000, margin: "0 auto", display: "flex", gap: 16 }}>
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>
        Trang chủ
      </Link>
      <Link to="/weather" style={{ color: "white", textDecoration: "none" }}>
        Bài 1
      </Link>
      <Link to="/students" style={{ color: "white", textDecoration: "none" }}>
        Bài 2
      </Link>
      <Link to="/news" style={{ color: "white", textDecoration: "none" }}>
        Bài 3
      </Link>
    </nav>
  </div>
);

const Home: React.FC = () => (
  <div style={{ maxWidth: 1000, margin: "24px auto", padding: 28 }}>
    <h2>BÀI THỰC HÀNH 02</h2>
    <p>
      Áp dụng kiến thức: Props, State, Lifecycle, Axios, Typescript,
      React-Router
    </p>
  </div>
);

const App: React.FC = () => (
  <BrowserRouter>
    <Nav />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/weather" element={<WeatherApp />} />
      <Route path="/students/*" element={<StudentsApp />} />
      <Route path="/news" element={<NewsApp />} />
    </Routes>
  </BrowserRouter>
);

export default App;
