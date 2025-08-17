import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const Cusine = () => {
  const { type } = useParams(); 
  const [country, setCountry] = useState("");
  const [cuisine, setCuisine] = useState([]);

  const apiKey = import.meta.env.VITE_API_KEY; 

  useEffect(() => {
    setCountry(type);
  }, [type]);

  useEffect(() => {
    getCuisine();
  }, [country]);

  const getCuisine = async () => {
    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apiKey}&cuisine=${country}`
      );
      const data = await response.json();
      setCuisine(data.results);
    } catch (e) {
      console.log(`Something went wrong while fetching data: ${e}`);
    }
  };

  return (
    <>
      <div className="text-2xl font-semibold text-center py-6 capitalize">
        {country} Cuisine
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6 pb-10">
        {cuisine.map((item) => (
          <Link
            to={`/recipe/${item.id}`}
            key={item.id}
            className="w-full max-w-[260px] rounded-2xl overflow-hidden shadow-lg bg-white hover:scale-105 transition-transform duration-200"
          >
            <img
              src={item.image}
              className="w-full h-[180px] object-cover"
              alt={item.title}
            />
            <div className="text-center text-sm font-medium p-3">
              <p className="line-clamp-2">{item.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
};

export default Cusine;
