import { useDispatch } from "react-redux";
import { addMovie } from "@/store/movieSlice";
import { useState } from "react";

const MovieInput = () => {
  const [newMovie, setNewMovie] = useState("");

  const dispatch = useDispatch();

  const handleMovie = () => {
    if (newMovie.trim()) {
      dispatch(addMovie(newMovie));
      setNewMovie("");
    }
  };

  return (
    <>
      <input
        className=" bg-white rounded-2xl px-2 mr-2"
        value={newMovie}
        onChange={(e) => setNewMovie(e.target.value)}
      />
      <button className="bg-white rounded-2xl px-2" onClick={handleMovie}>
        新增電影
      </button>
    </>
  );
};

export default MovieInput;
