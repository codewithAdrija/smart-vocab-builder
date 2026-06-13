import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AddWord from "./pages/AddWord";
import Review from "./pages/Review";

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <h1>📚 Smart Vocab Builder</h1>

        <nav>
          <Link to="/">Add Word</Link>
          {" | "}
          <Link to="/review">Review</Link>
        </nav>

        <Routes>
          <Route path="/" element={<AddWord />} />
          <Route path="/review" element={<Review />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;