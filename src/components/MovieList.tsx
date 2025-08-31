import { useSelector, useDispatch } from "react-redux";
import { removeMovie } from "@/store/movieSlice";
import type { RootState } from "@/store/store";

const MovieList = () => {
  const movies = useSelector((state: RootState) => state.movie.movies);
  const dispatch = useDispatch();

  const handleRemoveMovie = (id: number) => {
    dispatch(removeMovie(id));
  };

  return (
    <div className="space-y-2">
      <h1 className="text-center">電影清單</h1>
      {movies.map((movie) => (
        <div className="grid grid-cols-2 gap-2" key={movie.id}>
          <span>{movie.name}</span>
          <button
            className="bg-red-400 rounded-2xl"
            onClick={() => handleRemoveMovie(movie.id)}
          >
            刪除電影
          </button>
        </div>
      ))}
    </div>
  );
};

export default MovieList;
