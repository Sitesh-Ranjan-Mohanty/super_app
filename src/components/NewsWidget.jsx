import { useEffect, useState } from "react";
import { fallbackArticles, getNews } from "../services/newsApi";

const NewsWidget = () => {
  const [articles, setArticles] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let active = true;

    getNews()
      .then((items) => {
        if (active) setArticles(items);
      })
      .catch(() => {
        if (active) setArticles(fallbackArticles);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!articles.length) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % articles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [articles]);

  if (!articles.length)
    return (
      <article className="news-card loading-card">
        Preparing news...
      </article>
    );

  const article = articles[index];
  const published = article.publishedAt
    ? new Date(article.publishedAt).toLocaleString("en-IN", {
        dateStyle: "short",
        timeStyle: "short",
      })
    : "";

  return (
    <article className="news-card">
      <img
        src={article.urlToImage || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=900&q=80"}
        alt=""
      />

      <div className="news-title">
        <h2>{article.title}</h2>
        <p>{published}</p>
      </div>

      <p className="news-description">
        {article.description || "No description is available for this article."}
      </p>
    </article>
  );
};

export default NewsWidget;
