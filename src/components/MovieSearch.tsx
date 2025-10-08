import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";

interface Movie {
  Title: string;
  Year: string;
  Poster: string;
  imdbID: string;
}

const MovieSearch = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);

  const searchMovies = async () => {
    const res = await axios.get(`https://www.omdbapi.com/?apikey=thewdb&s=${query}`);
    setMovies(res.data.Search || []);
  };

  return (
    <div>
      <h2>Tìm kiếm phim</h2>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Nhập tên phim..."
      />
      <button onClick={searchMovies}>Tìm</button>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {movies.map((m) => (
          <div key={m.imdbID} style={{ width: "150px" }}>
            <img src={m.Poster} alt={m.Title} width={150} />
            <h4>{m.Title}</h4>
            <p>{m.Year}</p>
            <Link to={`/movies/${m.imdbID}`}>Chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieSearch;
