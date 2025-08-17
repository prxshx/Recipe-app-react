import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const Error = ({ dish }) => {
  return (
    <div className="flex flex-col justify-center items-center mt-5 px-4 text-center">
      <h1 className="text-2xl font-bold text-red-500">
        Ooop!!! No recipes found for your search:
      </h1>
      <p className="text-yellow-400 text-xl font-semibold mt-2">"{dish}"</p>
      <h2 className="text-lg font-medium text-black mt-2">
        Please try again later
      </h2>
      <div className="mt-5">
        <Link
          to="/"
          className="border bg-green-500 rounded-2xl text-white font-bold px-4 py-2 hover:bg-green-700 duration-150"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
};

const SearchDetails = () => {
  const [dispSearch, setDispSearch] = useState([]);
  const [error, setError] = useState(false);
  const { dish } = useParams();
  const apiKey = import.meta.env.VITE_API_KEY;

  useEffect(() => {
    getRecipe();
  }, [dish]);

  const getRecipe = async () => {
    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apiKey}&query=${dish}`
      );
      const data = await response.json();

      if (!data.results || data.results.length === 0) {
        setError(true);
        setDispSearch([]);
      } else {
        setDispSearch(data.results);
        setError(false);
      }
    } catch (e) {
      console.log("Error fetching data", e);
      setError(true);
    }
  };

  return (
    <div className="pt-5">
      {error ? (
        <Error dish={dish} />
      ) : (
        <div>
          <div>
            <h1 className="text-3xl py-5 pb-7 font-bold text-center">
              {dish} Recipes
            </h1>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 items-center justify-items-center">
            {dispSearch.map((item) => (
              <Link
                to={`/recipe/${item.id}`}
                key={item.id}
                className="w-[230px] rounded-3xl overflow-hidden shadow-md bg-white hover:scale-105 transition-transform duration-200"
              >
                <img
                  src={item.image}
                  className="w-full h-[200px] object-cover"
                  alt={item.title}
                />
                <div className="text-center text-[14px] p-2">
                  <p>{item.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchDetails;
