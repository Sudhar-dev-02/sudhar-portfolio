import { Routes, Route, BrowserRouter } from "react-router-dom";
import Index from "./pages/Index";
import "./App.css";

function App() {
  return (
    <BrowserRouter basename="/sudhar-portfolio/">
      <Routes>
        <Route path="/" element={<Index />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
