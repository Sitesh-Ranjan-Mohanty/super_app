import axios from "axios";

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const newsClient = axios.create({
  baseURL: "https://newsapi.org/v2",
  timeout: 6000,
});

export const fallbackArticles = [
  {
    title: "Want to climb Mount Everest?",
    description:
      "In the years since human beings first reached the summit of Mount Everest, climbing the world's highest mountain has changed dramatically.",
    author: "Super App Desk",
    publishedAt: "2023-02-20T19:35:00Z",
    urlToImage:
      "https://images.unsplash.com/photo-1486911278844-a81c5267e227?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Streaming platforms add fresh weekend picks",
    description:
      "Entertainment services are refreshing their catalogues with thrillers, comedies, dramas, and music-led releases for every kind of viewer.",
    author: "Culture Wire",
    publishedAt: "2026-06-25T08:00:00Z",
    urlToImage:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Cities prepare for a wet monsoon spell",
    description:
      "Weather offices expect scattered showers and cooler evenings across several regions, with humidity likely to stay high.",
    author: "Weather Bureau",
    publishedAt: "2026-06-25T06:30:00Z",
    urlToImage:
      "https://images.unsplash.com/photo-1501691223387-dd0500403074?auto=format&fit=crop&w=900&q=80",
  },
];

export const getNews = async () => {
  if (!API_KEY) return fallbackArticles;

  try {
    const response = await newsClient.get("/top-headlines", {
      params: {
        country: "in",
        pageSize: 10,
        apiKey: API_KEY,
      },
    });

    const articles = response.data.articles?.filter((article) => article.title) || [];
    return articles.length ? articles : fallbackArticles;
  } catch (error) {
    console.error("News Error:", error);
    return fallbackArticles;
  }
};
