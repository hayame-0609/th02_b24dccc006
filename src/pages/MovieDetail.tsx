import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

interface MovieDetailData {
  Title: string;
  Year: string;
  Plot: string;
  Poster: string;
  Genre: string;
  Director: string;
  Actors: string;
}

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState<MovieDetailData | null>(null);

  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?apikey=thewdb&i=${id}&plot=full`)
      .then((res) => setMovie(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!movie) return <p>Đang tải...</p>;

  return (
    <div>
      <h2>{movie.Title} ({movie.Year})</h2>
      <img src={movie.Poster} alt={movie.Title} width={200} />
      <p><b>Thể loại:</b> {movie.Genre}</p>
      <p><b>Đạo diễn:</b> {movie.Director}</p>
      <p><b>Diễn viên:</b> {movie.Actors}</p>
      <p><b>Nội dung:</b> {movie.Plot}</p>
    </div>
  );
};

export default MovieDetail;
