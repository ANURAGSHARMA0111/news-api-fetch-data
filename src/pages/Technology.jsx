// Example: Sports.jsx
import React, { useEffect, useState } from "react";
import { fetchNews } from "../services/api";

const Sports = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const getNews = async () => {
      const articles = await fetchNews("sports");
      setNews(articles);
    };
    getNews();
  }, []);

  return (
    <div className="news-container">
      <h1>Technology new's</h1>
      {news.length === 0 ? (
        <p>No sports news found.</p>
      ) : (
        news.map((item, index) => (
          <div key={index} className="news-card">
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              Read more
            </a>
          </div>
        ))
      )}
    </div>
  );
};

export default Sports;
