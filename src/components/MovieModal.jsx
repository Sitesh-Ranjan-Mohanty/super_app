import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/movieApi";
import { fallbackPoster } from "./MovieCard";

const MovieModal = ({ imdbID, closeModal }) => {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetails(imdbID).then(setMovie);
  }, [imdbID]);

  if (!movie) {
    return (
      <div className="modal-backdrop" onClick={closeModal}>
        <div className="movie-modal">Loading movie...</div>
      </div>
    );
  }

  const poster = movie.Poster && movie.Poster !== "N/A"
    ? movie.Poster
    : fallbackPoster;

  return (
    <div
      className="modal-backdrop"
      onClick={closeModal}
    >
      <div
        className="movie-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={poster}
          alt=""
          onError={(event) => {
            event.currentTarget.src = fallbackPoster;
          }}
        />

        <div>
          <button onClick={closeModal} aria-label="Close movie details">
            Close
          </button>

          <h1>{movie.Title}</h1>

          <dl>
            <div>
              <dt>Genre</dt>
              <dd>{movie.Genre || "Unavailable"}</dd>
            </div>
            <div>
              <dt>Rating</dt>
              <dd>{movie.imdbRating || "N/A"}</dd>
            </div>
            <div>
              <dt>Runtime</dt>
              <dd>{movie.Runtime || "N/A"}</dd>
            </div>
            <div>
              <dt>Cast</dt>
              <dd>{movie.Actors || "Unavailable"}</dd>
            </div>
          </dl>

          <p>{movie.Plot || "No plot summary available."}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
