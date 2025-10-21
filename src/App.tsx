import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./layout/Navbar";
import { Login } from "./ui/Login";
import { Register } from "./ui/Register";
import { Home } from "./ui/Home";
import "./App.css";
import { CardDetails } from "./page/CardDetails";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 bg-gray-900 p-5">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/:id" element={<CardDetails />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
