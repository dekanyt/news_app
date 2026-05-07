// import { useEffect, useState } from "react"
// import NewsItem from "./NewsItem";

// const NewsBoard = () => {

//     const [articles , setarticles] = useState([]);

//     useEffect(()=>{
//         let url = `GET https://newsapi.org/v2/top-headlines?country=us&apiKey=${import.meta.env.VITE_API_KEY}`;
//         fetch(url).then(response=>response.json()).then(data=>setarticles(data.articles));
//     },[])

//   return (
//     <div>
//         <h2 className="text-center"> Latest <span className="badge bg-danger">News</span></h2>
//         {articles.map((news,i)=>{
//             return<NewsItem key={i} title ={ news.title} description = { news.description} src={news.urlToImage} url={news.url}/>
//         })}
//     </div>
//   )
// }

// export default NewsBoard


import { useEffect, useState } from "react";
import NewsItem from "./NewsItem";

const NewsBoard = ({category}) => {
  const [articles, setArticles] = useState([]);
  const [errorHtml, setErrorHtml] = useState(null); // To store HTML error if any
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`
    
    fetch(url)
      .then(async (response) => {
        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
          // It's JSON, parse it
          const data = await response.json();
          setArticles(data.articles);
          setErrorHtml(null);
        } else {
          // Not JSON, probably HTML error page
          const text = await response.text();
          setErrorHtml(text);
          setArticles([]);
        }
      })
      .catch((err) => {
        setErrorHtml(`<p>Fetch error: ${err.message}</p>`);
        setArticles([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [category]);

  if (loading) return <p>Loading news...</p>;

  return (
    <div>
      <h2 className="text-center">
        Latest <span className="badge bg-danger">News</span>
      </h2>

      {errorHtml ? (
        <div>
          <h3>Error loading news:</h3>
          {/* Render the raw HTML safely */}
          <div dangerouslySetInnerHTML={{ __html: errorHtml }} />
        </div>
      ) : (
        articles.map((news, i) => (
          <NewsItem
            key={i}
            title={news.title}
            description={news.description}
            src={news.urlToImage}
            url={news.url}
          />
        ))
      )}
    </div>
  );
};

export default NewsBoard;
