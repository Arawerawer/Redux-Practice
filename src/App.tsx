import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import CouterPage from "./components/CouterPage";
import MoviePage from "./components/MoviePage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<CouterPage />} />
          <Route path="/movie" element={<MoviePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
