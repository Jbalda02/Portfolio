import "./index.css";
import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Thesis from "./pages/Thesis";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tesis" element={<Thesis />} />
        <Route path="thesis" element={<Thesis />} />
        <Route path="dashboard-bancos" element={<Dashboard />} />
        <Route path="bank-dashboard" element={<Dashboard />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}

export default App;
