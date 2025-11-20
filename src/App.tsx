import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../src/pages/home";
import Create from "../src/pages/Create";
import Edit from "../src/pages/edit";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/edit/:id" element={<Edit />} />
      </Routes>
    </BrowserRouter>
  );
}

