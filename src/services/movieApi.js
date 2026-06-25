import axios from "axios";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || import.meta.env.VITE_TMDB_API_KEY;
const movieClient = axios.create({
  baseURL: "https://www.omdbapi.com/",
});

const findFallbackMovie = (imdbID) =>
  Object.values(fallbackMovies)
    .flat()
    .find((item) => item.imdbID === imdbID);

const buildFallbackDetails = (imdbID) => {
  const movie = findFallbackMovie(imdbID);

  return {
    ...movie,
    Genre: "Action, Adventure, Drama",
    imdbRating: "7.4",
    Runtime: "2h 5m",
    Plot:
      "A curated recommendation from your selected categories, included as a local fallback so the app remains fully demoable without API keys.",
    Actors: "Featured cast information appears here when OMDB is connected.",
  };
};

const fallbackMovies = {
  Action: [
    { imdbID: "tt6443346", Title: "Black Adam", Year: "2022", Poster: "https://image.tmdb.org/t/p/w780/pFlaoHTZeyNkG83vxsAJiGzfSsa.jpg" },
    { imdbID: "tt9032400", Title: "Eternals", Year: "2021", Poster: "https://image.tmdb.org/t/p/w780/b6qUu00iIIkXX13szFy7d0CyNcg.jpg" },
    { imdbID: "tt1745960", Title: "Top Gun: Maverick", Year: "2022", Poster: "https://image.tmdb.org/t/p/w780/62HCnUTziyWcpDaBO2i1DX17ljH.jpg" },
    { imdbID: "tt6723592", Title: "Tenet", Year: "2020", Poster: "https://image.tmdb.org/t/p/w780/aCIFMriQh8rvhxpN1IWGgvH0Tlg.jpg" },
  ],
  Thriller: [
    { imdbID: "tt10731256", Title: "Oxygen", Year: "2021", Poster: "https://image.tmdb.org/t/p/w780/u74DFoZGTcZ8cuHO8nvQkCqXEVP.jpg" },
    { imdbID: "tt15474916", Title: "Smile", Year: "2022", Poster: "https://image.tmdb.org/t/p/w780/aPqcQwu4VGEewPhagWNncDbJ9Xp.jpg" },
    { imdbID: "tt1649418", Title: "The Gray Man", Year: "2022", Poster: "https://image.tmdb.org/t/p/w780/5Eom3JsXgQlCj6QIsGCwXkX7wyH.jpg" },
    { imdbID: "tt9764362", Title: "The Menu", Year: "2022", Poster: "https://image.tmdb.org/t/p/w780/fPtUgMcLIboqlTlPrq0bQpKK8eq.jpg" },
  ],
  Comedy: [
    { imdbID: "tt0367594", Title: "Charlie and the Chocolate Factory", Year: "2005", Poster: "https://image.tmdb.org/t/p/w780/iKP6wg3c6COUe8gYutoGG7qcPnO.jpg" },
    { imdbID: "tt1637725", Title: "Ted", Year: "2012", Poster: "https://image.tmdb.org/t/p/w780/osJNr64CNyGhCzdlg6oHt3a6vNA.jpg" },
    { imdbID: "tt0110475", Title: "The Mask", Year: "1994", Poster: "https://image.tmdb.org/t/p/w780/bdCqk5OQjZPhu4L6uzwfK6s1zO3.jpg" },
    { imdbID: "tt0357413", Title: "Anchorman", Year: "2004", Poster: "https://image.tmdb.org/t/p/w780/wk9wqEK3Crk7j3y4zmHjsJ6gY5r.jpg" },
  ],
  Drama: [
    { imdbID: "tt0111161", Title: "The Shawshank Redemption", Year: "1994", Poster: "https://image.tmdb.org/t/p/w780/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg" },
    { imdbID: "tt1375666", Title: "Inception", Year: "2010", Poster: "https://image.tmdb.org/t/p/w780/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg" },
    { imdbID: "tt0816692", Title: "Interstellar", Year: "2014", Poster: "https://image.tmdb.org/t/p/w780/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg" },
    { imdbID: "tt2582802", Title: "Whiplash", Year: "2014", Poster: "https://image.tmdb.org/t/p/w780/7fn624j5lj3xTme2SgiLCeuedmO.jpg" },
  ],
  Romance: [
    { imdbID: "tt0332280", Title: "The Notebook", Year: "2004", Poster: "https://image.tmdb.org/t/p/w780/rNzQyW4f8B8cQeg7Dgj3n6eT5k9.jpg" },
    { imdbID: "tt3783958", Title: "La La Land", Year: "2016", Poster: "https://image.tmdb.org/t/p/w780/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg" },
    { imdbID: "tt2194499", Title: "About Time", Year: "2013", Poster: "https://image.tmdb.org/t/p/w780/iR1bVfURbN7r1C46WHFbwCkVve.jpg" },
    { imdbID: "tt0458352", Title: "The Devil Wears Prada", Year: "2006", Poster: "https://image.tmdb.org/t/p/w780/8912AsVuS7Sj915apArUFbv6F9L.jpg" },
  ],
  Fantasy: [
    { imdbID: "tt0241527", Title: "Harry Potter", Year: "2001", Poster: "https://image.tmdb.org/t/p/w780/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg" },
    { imdbID: "tt0120737", Title: "The Lord of the Rings", Year: "2001", Poster: "https://image.tmdb.org/t/p/w780/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg" },
    { imdbID: "tt0457430", Title: "Pan's Labyrinth", Year: "2006", Poster: "https://image.tmdb.org/t/p/w780/s8C4whhKtDaJvMDcyiMvx3BIF5F.jpg" },
    { imdbID: "tt1014759", Title: "Alice in Wonderland", Year: "2010", Poster: "https://image.tmdb.org/t/p/w780/o0kre9wRCZz3jjSjaru7QU0UtFz.jpg" },
  ],
  Music: [
    { imdbID: "tt1727824", Title: "Bohemian Rhapsody", Year: "2018", Poster: "https://image.tmdb.org/t/p/w780/lHu1wtNaczFPGFDTrjCSzeLPTKN.jpg" },
    { imdbID: "tt1517451", Title: "A Star Is Born", Year: "2018", Poster: "https://image.tmdb.org/t/p/w780/wrFpXMNBRj2PBiN4Z5kix51XaIZ.jpg" },
    { imdbID: "tt3783958", Title: "La La Land", Year: "2016", Poster: "https://image.tmdb.org/t/p/w780/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg" },
    { imdbID: "tt1068680", Title: "Yes Man", Year: "2008", Poster: "https://image.tmdb.org/t/p/w780/16zVbgFLTUaUTG1wQHuGjfWNuDM.jpg" },
  ],
  Sports: [
    { imdbID: "tt1210166", Title: "Moneyball", Year: "2011", Poster: "https://image.tmdb.org/t/p/w780/4yIQq1e6iOcaZ5rLDG3lZBP3j7a.jpg" },
    { imdbID: "tt0352248", Title: "Cinderella Man", Year: "2005", Poster: "https://image.tmdb.org/t/p/w780/i7oyO6Ch7abI3qgL06AfbG6Fgm7.jpg" },
    { imdbID: "tt0878804", Title: "The Blind Side", Year: "2009", Poster: "https://image.tmdb.org/t/p/w780/bMgq7VBriuBFknXEe9E9pVBYGZq.jpg" },
    { imdbID: "tt1291584", Title: "Warrior", Year: "2011", Poster: "https://image.tmdb.org/t/p/w780/iM8n4nZJPR2abpnyZ36FUgHiRjr.jpg" },
  ],
};

export const getMoviesByGenre = async (genre) => {
  if (!API_KEY) return fallbackMovies[genre] || fallbackMovies.Action;

  try {
    const response = await movieClient.get("/", {
      params: {
        s: genre,
        type: "movie",
        apikey: API_KEY,
      },
    });

    return response.data.Search || fallbackMovies[genre] || [];
  } catch (error) {
    console.error(error);
    return fallbackMovies[genre] || [];
  }
};

export const getMovieDetails = async (imdbID) => {
  if (!API_KEY) {
    return buildFallbackDetails(imdbID);
  }

  try {
    const response = await movieClient.get("/", {
      params: {
        i: imdbID,
        plot: "full",
        apikey: API_KEY,
      },
    });

    return response.data?.Response === "False"
      ? buildFallbackDetails(imdbID)
      : response.data;
  } catch (error) {
    console.error(error);
    return buildFallbackDetails(imdbID);
  }
};
