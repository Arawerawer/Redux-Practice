import MovieInput from "./MovieInput";
import MovieList from "./MovieList";

const MoviePage = () => {
  return (
    <div className="min-h-screen w-full bg-blue-500 flex justify-center items-center">
      <div className="bg-amber-400 rounded-2xl  w-[300px] flex flex-col">
        <div className="flex justify-center items-center py-2">
          <MovieInput />
        </div>

        <div className="flex justify-center items-center py-2">
          <MovieList />
        </div>
      </div>
    </div>
  );
};

export default MoviePage;
