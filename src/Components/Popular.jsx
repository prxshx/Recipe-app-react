import React, { useState, useEffect } from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { Link } from "react-router-dom";

const Popular = () => {
  const [popular, setPopular] = useState([]);

  useEffect(() => { getPopular(); }, []);

  const getPopular = async () => {
    const apiKey = import.meta.env.VITE_API_KEY;
    const check = JSON.parse(localStorage.getItem("popular"));
    if (check) {
      setPopular(check);
    } else {
      try {
        const res = await fetch(
          `https://api.spoonacular.com/recipes/random?apiKey=${apiKey}&number=9`
        );
        const data = await res.json();
        setPopular(data.recipes);
        localStorage.setItem("popular", JSON.stringify(data.recipes));
      } catch (e) {
        console.error("Something went wrong while fetching data", e);
      }
    }
  };

  return (
    <div className="mt-5 mb-10 max-w-6xl mx-auto px-4">
      <div className="flex items-center gap-2">
        <h3 className="text-2xl font-semibold text-[#a9263c] my-5">Popular picks</h3>
        <img src="https://cdn-icons-png.flaticon.com/128/11413/11413859.png" alt="" className="w-[30px] h-[30px]" />
      </div>

      <Splide
        className="w-full"
        options={{
          perPage: 4,               // desktop default
          gap: "3rem",
          arrows: false,
          pagination: false,
          drag: "free",
          breakpoints: {
            1280: { perPage: 4, gap: "1rem" },
            1024: { perPage: 3, gap: "1rem" },
            768:  { perPage: 2, gap: "0.75rem" },
            640:  { perPage: 1, gap: "0.5rem" },
          },
        }}
      >
        {popular.map((item) => (
          <SplideSlide key={item.id}>
            <Link to={`/recipe/${item.id}`}>
              <div className="relative w-full transition-all duration-300 hover:-translate-y-1">
                <img
                  src={item.image}
                  alt=""
                  className="h-[250px] w-full rounded-3xl object-cover"
                />
                <p className="absolute font-medium text-[14px] bottom-2 left-1/2 -translate-x-1/2 w-[90%] text-white z-10 text-center px-2 py-1 bg-[black]/30 rounded-4xl">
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

export default Popular;


















// import React, { useState, useEffect } from "react";
// import { Splide, SplideSlide } from "@splidejs/react-splide";
// import "@splidejs/react-splide/css"; // Default theme
// import { Link } from "react-router-dom";

// const Popular = () => {
//   const [popular, setPopular] = useState([]);

//   useEffect(() => {
//     getPopular();
//   }, []);

//   const getPopular = async () => {
//     const apiKey = import.meta.env.VITE_API_KEY;
//     const check = JSON.parse(localStorage.getItem("popular"));

//     if (check) {
//       setPopular(check);
//     } else {
//       try {
//         const response = await fetch(
//           `https://api.spoonacular.com/recipes/random?apiKey=${apiKey}&number=9`
//         );
//         const data = await response.json();
//         setPopular(data.recipes);
//         localStorage.setItem("popular", JSON.stringify(data.recipes));
//       } catch (e) {
//         console.error("Something went wrong while fetching data", e);
//       }
//     }
//   };

//   return (
//     <div className="mt-5 mb-10 px-2 sm:px-4 lg:px-8">
//       {/* Header */}
//       <div className="flex items-center gap-2">
//         <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#a9263c] my-5">
//           Popular picks
//         </h3>
//         <img
//           src={
//             "https://cdn-icons-png.flaticon.com/128/11413/11413859.png"
//           }
//           alt=""
//           className="w-6 h-6 sm:w-7 sm:h-7 md:w-[30px] md:h-[30px]"
//         />
//       </div>

//       {/* Splide Carousel */}
//       <Splide
//         options={{
//           perPage: 1, // Mobile default
//           breakpoints: {
//             640: { perPage: 1 }, // Small screens
//             768: { perPage: 2 }, // Tablets
//             1024: { perPage: 3 }, // Small desktops
//             1280: { perPage: 4 }, // Large desktops
//           },
//           gap: "1rem",
//           arrows: false,
//           pagination: false,
//           drag: "free",
//         }}
//       >
//         {popular.map((item) => (
//           <SplideSlide key={item.id}>
//             <Link to={`/recipe/${item.id}`}>
//               <div className="relative w-full max-w-[220px] mx-auto hover:-translate-y-2 transition-all duration-300">
//                 <img
//                   src={item.image}
//                   alt=""
//                   className="h-[200px] sm:h-[220px] md:h-[250px] w-full rounded-3xl object-cover"
//                 />
//                 <p className="absolute font-medium text-xs sm:text-sm md:text-[14px] bottom-2 left-1/2 -translate-x-1/2 w-[90%] text-white z-10 text-center px-2 py-1 bg-black/40 rounded-2xl">
//                   {item.title}
//                 </p>
//               </div>
//             </Link>
//           </SplideSlide>
//         ))}
//       </Splide>
//     </div>
//   );
// };

// export default Popular;
