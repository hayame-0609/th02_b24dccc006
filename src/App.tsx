import { Routes, Route, Link } from "react-router-dom";
import CountryLookup from "./components/CountryLookup";
import CountryDetail from "./pages/CountryDetail";
import CurrencyConverter from "./components/CurrencyConverter";
import MovieSearch from "./components/MovieSearch";
import MovieDetail from "./pages/MovieDetail";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>🌍 Ứng dụng Thực hành React (Vite + TS)</h1>
      <nav style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <Link to="/countries">Tra cứu Quốc gia</Link>
        <Link to="/currency">Tỉ giá tiền tệ</Link>
        <Link to="/movies">Tìm kiếm phim</Link>
      </nav>

      <Routes>
        <Route path="/countries" element={<CountryLookup />} />
        <Route path="/countries/:name" element={<CountryDetail />} />
        <Route path="/currency" element={<CurrencyConverter />} />
        <Route path="/movies" element={<MovieSearch />} />
        <Route path="/movies/:id" element={<MovieDetail />} />
      </Routes>
    </div>
  );
}

export default App;
