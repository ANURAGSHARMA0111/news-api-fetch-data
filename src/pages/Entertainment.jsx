// // src/pages/Entertainment.jsx
// import React, { useEffect, useState } from "react";
// import { fetchNews } from "../services/api";

// const Entertainment = () => {
//   const [news, setNews] = useState([]);

//   useEffect(() => {
//     const getNews = async () => {
//       const articles = await fetchNews("entertainment");
//       setNews(articles);
//     };
//     getNews();
//   }, []);

//   return (
//     <div className="news-container">
//       <h1>Entertainment News</h1>
//       {news.length === 0 ? (
//         <p>No entertainment news found.</p>
//       ) : (
//         news.map((item, index) => (
//           <div key={index} className="news-card">
//             <h2>{item.title}</h2>
//             <p>{item.description}</p>
//             <a href={item.url} target="_blank" rel="noopener noreferrer">
//               Read more
//             </a>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default Entertainment;

import React, { useEffect, useState } from "react";
import { fetchNews } from "../services/api";
import "../styles/News.css"; // 👈 make sure this is imported

const Entertainment = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const getNews = async () => {
      const articles = await fetchNews("entertainment");
      setNews(articles);
    };
    getNews();
  }, []);

  return (
    <div className="news-container">
      <h1>Entertainment News</h1>
      {news.length === 0 ? (
        <p>No entertainment news found.</p>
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

export default Entertainment;

