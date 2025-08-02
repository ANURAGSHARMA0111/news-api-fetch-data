// src/components/NewsCard.jsx
import React from "react";

const NewsCard = ({ title, description, url, urlToImage }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: 20, margin: 10 }}>
      {urlToImage && <img src={urlToImage} alt="news" style={{ width: "100%" }} />}
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={url} target="_blank" rel="noopener noreferrer">Read more</a>
    </div>
  );
};

export default NewsCard;
