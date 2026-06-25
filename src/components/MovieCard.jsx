export const fallbackPoster =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 420'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%23101744'/%3E%3Cstop offset='.52' stop-color='%235846ea'/%3E%3Cstop offset='1' stop-color='%23f326d5'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='700' height='420' fill='url(%23a)'/%3E%3Crect x='70' y='80' width='560' height='260' rx='24' fill='%23000' opacity='.35'/%3E%3Ccircle cx='210' cy='210' r='54' fill='%2372db73'/%3E%3Cpath fill='%23000' d='M197 176v68l58-34-58-34Z'/%3E%3Cpath fill='%23fff' opacity='.85' d='M326 165h190v26H326zm0 56h260v22H326zm0 48h220v20H326z'/%3E%3C/svg%3E";

const MovieCard = ({ movie, onSelect }) => {
  const poster = movie.Poster && movie.Poster !== "N/A"
    ? movie.Poster
    : fallbackPoster;

  return (
    <button type="button" className="movie-card" onClick={() => onSelect(movie.imdbID)}>
      <img
        src={poster}
        alt=""
        onError={(event) => {
          event.currentTarget.src = fallbackPoster;
        }}
      />
      <span>{movie.Title}</span>
      <small>{movie.Year}</small>
    </button>
  );
};

export default MovieCard;
