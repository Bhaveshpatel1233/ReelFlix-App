import React, { useEffect, useRef, useState } from "react";
import cards_data from "../../assets/cards/Cards_data";
import "./TitileCards.css";
import { Link } from "react-router-dom";


const TitleCards = ({ title, category="popular" }) => {

  const [apiData, setApiData] =useState([]);
  const cardsRef = useRef();

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMjhkYWFjMWQ0NDkzMzYzMzQ4MGRjMGVlMGRlZDZkMSIsIm5iZiI6MTc2Mjc1MzA2OS41MTksInN1YiI6IjY5MTE3YTJkMmMyMDU1YzZiZjMxYjVjYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.66N0CeWbaGDBPK6VQNuxJamxMx0-cWsefiQ0xXlRLqk'
  }
};


  const handleWheel = (e) => {
    
    e.preventDefault();
    
    cardsRef.current.scrollLeft += e.deltaY;
  };

  useEffect(() => {

fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then((response) => setApiData(response.results || []))
  .catch(err => console.error(err));
  },);
  
    

  
  return (
    <div className="title-cards">
      <h2>{title ? title : "Popular On Reelflix"}</h2>

     
      <div className="card-list" ref={cardsRef} onWheel={handleWheel}>
        {apiData.map((card, index) => (
          <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500` +card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;