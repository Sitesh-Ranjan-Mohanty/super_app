import { useEffect, useState } from "react";
import { useStore } from "../store/useStore";
import MovieModal from "../components/MovieModal";
import MovieCard from "../components/MovieCard";
import { getMoviesByGenre } from "../services/movieApi";
import avatar from "../assets/user-avatar.svg";

const Movies = () => {
  const categories = useStore((state) => state.categories);

  const [movies, setMovies] = useState({});
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    let active = true;

    Promise.all(
      categories.map(async (category) => [
        category,
        await getMoviesByGenre(category),
      ])
    ).then((entries) => {
      if (active) setMovies(Object.fromEntries(entries));
    });

    return () => {
      active = false;
    };
  }, [categories]);

  return (
    <main className="movies-screen">
      <header className="movies-header">
        <div>
          <p className="brand">Super app</p>
          <h1>Entertainment according to your choice</h1>
        </div>
        <img src={avatar} alt="" />
      </header>

      {Object.keys(movies).map((category) => (
        <section key={category} className="movie-row">
          <h2>{category}</h2>
          <div>
            {movies[category].map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onSelect={setSelectedMovie}
              />
            ))}
          </div>
        </section>
      ))}

      {selectedMovie && (
        <MovieModal
          imdbID={selectedMovie}
          closeModal={() => setSelectedMovie(null)}
        />
      )}
    </main>
  );
};

export default Movies;
