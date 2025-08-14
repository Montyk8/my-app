import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import App from "./screens/home/App";
import { MovieDetails } from "./screens/movie/MovieDetails";

export function MainRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </Router>
  );
}
