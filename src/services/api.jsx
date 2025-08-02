// // const API_KEY = "5a2da7c2f92a41a69521600836b5c463";

// // export const fetchNews = async () => {
// //   try {
// //     // Try Indian headlines first
// //     let response = await fetch(
// //       `https://newsapi.org/v2/top-headlines?country=in&apiKey=${API_KEY}`
// //     );
// //     let data = await response.json();

// //     if (data.articles.length === 0) {
// //       // If no Indian news, get global news with a general keyword
// //       response = await fetch(
// //         `https://newsapi.org/v2/everything?q=latest&sortBy=publishedAt&language=en&apiKey=${API_KEY}`
// //       );
// //       data = await response.json();
// //     }

// //     return data.articles || [];
// //   } catch (error) {
// //     console.error("Error fetching news:", error);
// //     return [];
// //   }
// // };


// const API_KEY = "5a2da7c2f92a41a69521600836b5c463";

// // Fetch news by category (sports, technology, etc.)
// export const fetchNewsByCategory = async (category) => {
//   try {
//     const response = await fetch(
//       `https://newsapi.org/v2/top-headlines?country=in&category=${category}&apiKey=${API_KEY}`
//     );
//     const data = await response.json();
//     return data.articles || [];
//   } catch (error) {
//     console.error(`Error fetching ${category} news:`, error);
//     return [];
//   }
// };

// // Fetch news by keyword (for politics)
// export const fetchNewsByKeyword = async (keyword) => {
//   try {
//     const response = await fetch(
//       `https://newsapi.org/v2/everything?q=${keyword}&sortBy=publishedAt&language=en&apiKey=${API_KEY}`
//     );
//     const data = await response.json();
//     return data.articles || [];
//   } catch (error) {
//     console.error(`Error fetching news for keyword ${keyword}:`, error);
//     return [];
//   }
// };


// const API_KEY = "5a2da7c2f92a41a69521600836b5c463";

// // General function using keyword
// export const fetchNewsByKeyword = async (keyword) => {
//   try {
//     const response = await fetch(
//       `https://newsapi.org/v2/everything?q=${keyword}&sortBy=publishedAt&language=en&apiKey=${API_KEY}`
//     );
//     const data = await response.json();
//     return data.articles || [];
//   } catch (error) {
//     console.error(`Error fetching news for keyword ${keyword}:`, error);
//     return [];
//   }
// };


// const API_KEY = "5a2da7c2f92a41a69521600836b5c463";

// export const fetchNews = async (category = "general") => {
//   try {
//     const response = await fetch(
//       `https://newsapi.org/v2/top-headlines?country=in&category=${category}&apiKey=${API_KEY}`
//     );
//     const data = await response.json();
//     console.log("Fetched News:", data);
//     return data.articles || [];
//   } catch (error) {
//     console.error("Error fetching news:", error);
//     return [];
//   }
// };


// src/api/api.jsx

const API_KEY = "5a2da7c2f92a41a69521600836b5c463";

/**
 * Fetches news articles from NewsAPI based on category.
 * Uses `top-headlines` for common categories and `everything` for others.
 * 
 * @param {string} category - The news category or keyword to fetch.
 * @returns {Promise<Array>} - Returns a list of news articles.
 */
export const fetchNews = async (category = "general") => {
  const isTopCategory = [
    "general",
    "business",
    "entertainment",
    "health",
    "science",
    "sports",
    "technology",
  ];

  const baseUrl = isTopCategory.includes(category)
    ? `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${API_KEY}`
    : `https://newsapi.org/v2/everything?q=${category}&apiKey=${API_KEY}`;

  try {
    console.log("Fetching news from:", baseUrl); // For debugging

    const response = await fetch(baseUrl);
    const data = await response.json();

    if (data.status !== "ok") {
      console.warn("Unexpected API status:", data.status);
      return [];
    }

    console.log("Fetched News Articles:", data.articles.length);
    return data.articles || [];
  } catch (error) {
    console.error("Error fetching news:", error);
    return [];
  }
};
