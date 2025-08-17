import React, { useState, useEffect } from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { Link } from "react-router-dom";

const Veggie = () => {
  const [veggie, setVeggie] = useState([]);

  useEffect(() => {
    getVeggie();
  }, []);

  const getVeggie = async () => {
    const apiKey = import.meta.env.VITE_API_KEY;
    const check = JSON.parse(localStorage.getItem("veg"));

    if (check) {
      setVeggie(check);
    } else {
      try {
        const response = await fetch(
          `https://api.spoonacular.com/recipes/random?apiKey=${apiKey}&number=9&tags=vegetarian`
        );
        const data = await response.json();
        setVeggie(data.recipes);
        localStorage.setItem("veg", JSON.stringify(data.recipes));
      } catch (e) {
        console.error("Error fetching veg recipes", e);
      }
    }
  };

  return (
    <div className="mt-5 mb-10">
      {/* Heading */}
      <div className="flex items-center gap-2">
        <h3 className="text-2xl font-semibold text-[#14b414] my-5">
          Our Vegetarian Picks
        </h3>
        <img
          src="https://cdn-icons-png.flaticon.com/128/5572/5572309.png"
          alt="veg-icon"
          className="w-[30px] h-[30px]"
        />
      </div>

      {/* Splide Carousel */}
      <Splide
        options={{
          perPage: 3,
          gap: "0rem",
          arrows: false,
          pagination: false,
          drag: "free",
          breakpoints: {
            1024: { perPage: 2 }, // tablets
            640: { perPage: 1 }, // mobiles
          },
        }}
      >
        {veggie.map((item) => (
          <SplideSlide key={item.id}>
            <Link to={`/recipe/${item.id}`}>
              <div className="relative w-[280px] mx-auto hover:scale-105 transition-all duration-300">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-[250px] w-full rounded-3xl object-cover"
                />
                <p className="absolute text-sm bottom-2 left-1/2 -translate-x-1/2 w-[90%] font-medium text-white text-center px-2 py-1 bg-black/40 rounded-full">
                  {item.title}
                </p>
              </div>
            </Link>
          </SplideSlide>
        ))}
      </Splide>
    </div>
  );
};

export default Veggie;
