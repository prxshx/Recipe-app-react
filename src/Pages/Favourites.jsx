import React, { useContext, useEffect, useState } from "react";
import { FavData } from "../App";
import { Link } from "react-router-dom";

const Favourites = () => {
  const { fav } = useContext(FavData);
  const [newFav, setNewFav] = useState([]);

  // Save to localStorage when context fav changes
  useEffect(() => {
    if (fav.length > 0) {
      localStorage.setItem("favo", JSON.stringify(fav));
      setNewFav(fav);
    }
  }, [fav]);

  // Load from localStorage on mount
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("favo"));
    if (data) setNewFav(data);
  }, []);

  // Delete a favourite
  const deleteFav = (delId) => {
    setNewFav((old) => {
      const updated = old.filter((item) => item.id !== delId);
      localStorage.setItem("favo", JSON.stringify(updated)); // keep LS in sync
      return updated;
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-xl font-bold mb-6 text-center">My Favourites ❤️</h1>

      {newFav.length === 0 ? (
        <p className="text-gray-500 text-lg text-center">
          No favourites added yet.
        </p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4">
          {newFav.map((dish) => (
            <div
              key={dish.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <Link to={`/recipe/${dish.id}`}>
                <img
                  src={dish.image}
                  alt={dish.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-3">
                  <h2 className="font-medium text-sm text-gray-800 text-center line-clamp-2 hover:text-pink-500 transition-colors">
                    {dish.title}
                  </h2>
                </div>
              </Link>

              <div className="flex justify-end px-3 pb-3">
                <button
                  className="text-sm font-medium bg-red-500 text-white px-3 py-1.5 rounded-full hover:bg-red-600 transition"
                  onClick={() => deleteFav(dish.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favourites;
