import { createSlice } from "@reduxjs/toolkit";

interface Movie {
  id: number;
  name: string;
}

interface MovieState {
  movies: Movie[];
}

const initialState: MovieState = {
  movies: [
    { id: 1, name: "HarryPoter" },
    { id: 2, name: "SuperMan" },
  ],
};

const movieSlice = createSlice({
  name: "movie",
  initialState,
  reducers: {
    addMovie(state, action) {
      const newId =
        state.movies.length > 0
          ? state.movies[state.movies.length - 1].id + 1
          : 1;

      const newMovie = {
        id: newId,
        name: action.payload,
      };

      state.movies.push(newMovie);
    },

    removeMovie(state, action) {
      state.movies = state.movies.filter(
        (movie) => movie.id !== action.payload
      );
    },
  },
});

export const { addMovie, removeMovie } = movieSlice.actions;
export default movieSlice.reducer;
