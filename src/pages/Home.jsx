// // // import React, { useEffect, useState } from "react";
// // // import { fetchNews } from "../services/api";

// // // const Home = () => {
// // //   const [news, setNews] = useState([]);

// // //   useEffect(() => {
// // //     const getNews = async () => {
// // //       const articles = await fetchNews();
// // //       console.log("API Response: ", articles);
// // //       setNews(articles);
// // //     };

// // //     getNews();
// // //   }, []);

// // //   return (
// // //     <div>
// // //       <h1>Today's News</h1>
// // //       {news.length === 0 ? (
// // //         <p>No news found.</p>
// // //       ) : (
// // //         news.map((item, index) => (
// // //           <div key={index}>
// // //             <h2>{item.title}</h2>
// // //             <p>{item.description}</p>
// // //             <a href={item.url} target="_blank" rel="noopener noreferrer">
// // //               Read more
// // //             </a>
// // //             <hr />
// // //           </div>
// // //         ))
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default Home;

// // import React, { useEffect, useState } from "react";
// // import { fetchNewsByCategory, fetchNewsByKeyword } from "../services/api";

// // const Home = () => {
// //   const [politicsNews, setPoliticsNews] = useState([]);
// //   const [sportsNews, setSportsNews] = useState([]);
// //   const [techNews, setTechNews] = useState([]);

// //   useEffect(() => {
// //     const loadNews = async () => {
// //       const politics = await fetchNewsByKeyword("politics");
// //       const sports = await fetchNewsByCategory("sports");
// //       const technology = await fetchNewsByCategory("technology");

// //       setPoliticsNews(politics);
// //       setSportsNews(sports);
// //       setTechNews(technology);
// //     };

// //     loadNews();
// //   }, []);

// //   const renderNewsSection = (title, articles) => (
// //     <section style={{ marginBottom: "2rem" }}>
// //       <h2>{title}</h2>
// //       {articles.length === 0 ? (
// //         <p>No news found.</p>
// //       ) : (
// //         articles.slice(0, 5).map((article, idx) => (
// //           <div key={idx} style={{ marginBottom: "1rem" }}>
// //             <h4>{article.title}</h4>
// //             <p>{article.description}</p>
// //             <a href={article.url} target="_blank" rel="noopener noreferrer">
// //               Read more
// //             </a>
// //             <hr />
// //           </div>
// //         ))
// //       )}
// //     </section>
// //   );

// //   return (
// //     <div style={{ maxWidth: "800px", margin: "auto", padding: "1rem" }}>
// //       <h1>Today's News</h1>

// //       {renderNewsSection("Politics", politicsNews)}
// //       {renderNewsSection("Sports", sportsNews)}
// //       {renderNewsSection("Technology", techNews)}
// //     </div>
// //   );
// // };

// // export default Home;



// import React, { useEffect, useState } from "react";
// import { fetchNewsByKeyword } from "../services/api";

// const Home = () => {
//   const [politicsNews, setPoliticsNews] = useState([]);
//   const [sportsNews, setSportsNews] = useState([]);
//   const [techNews, setTechNews] = useState([]);

//   useEffect(() => {
//     const loadNews = async () => {
//       const politics = await fetchNewsByKeyword("indian politics");
//       const sports = await fetchNewsByKeyword("sports india");
//       const tech = await fetchNewsByKeyword("technology india");

//       setPoliticsNews(politics);
//       setSportsNews(sports);
//       setTechNews(tech);
//     };

//     loadNews();
//   }, []);

//   const renderNewsSection = (title, articles) => (
//     <section style={{ marginBottom: "2rem" }}>
//       <h2>{title}</h2>
//       {articles.length === 0 ? (
//         <p>No news found.</p>
//       ) : (
//         articles.slice(0, 5).map((article, idx) => (
//           <div key={idx} style={{ marginBottom: "1rem" }}>
//             <h4>{article.title}</h4>
//             <p>{article.description}</p>
//             <a href={article.url} target="_blank" rel="noopener noreferrer">
//               Read more
//             </a>
//             <hr />
//           </div>
//         ))
//       )}
//     </section>
//   );

//   return (
//     <div style={{ maxWidth: "800px", margin: "auto", padding: "1rem" }}>
//       <h1>Today's News</h1>

//       {renderNewsSection("Politics", politicsNews)}
//       {renderNewsSection("Sports", sportsNews)}
//       {renderNewsSection("Technology", techNews)}
//     </div>
//   );
// };

// export default Home;

import React, { useEffect, useState } from "react";
import { fetchNews } from "../services/api";

const Home = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const getNews = async () => {
      const articles = await fetchNews("general");
      setNews(articles);
    };
    getNews();
  }, []);

  return (
    <div className="news-container">
      <h1>Welcome the world of news.<p>This is the web page of news in all category.</p></h1>
      <h2 className="text-center">Top Headlines</h2>
      {news.length === 0 ? (
        <p>No news found.</p>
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

export default Home;

