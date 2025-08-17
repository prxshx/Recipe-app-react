import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { FavData } from "../App";

const Recipe = () => {
  const { fav, setFav } = useContext(FavData);
  const [check, setCheck] = useState("instructions");
  const [add, setAdd] = useState(false);
  const { id } = useParams();
  const [recipe, setRecipe] = useState({});
  const apiKey = import.meta.env.VITE_API_KEY;

  const getRecipe = async () => {
    const response = await fetch(
      `https://api.spoonacular.com/recipes/${id}/information?apiKey=${apiKey}`
    );
    const data = await response.json();
    setRecipe(data);
  };

  useEffect(() => {
    getRecipe();
  }, [id]);

  const setFavs = () => {
    setAdd(true);
    setFav((old) => {
      return [...old, recipe];
    });
  };

  return (
    <div className="px-4">
      <div className="flex flex-col md:flex-row mt-[4rem] justify-around pb-15 gap-8">
        {/* div 1 */}
        <div className="flex flex-col items-center md:items-start">
          <div className="pb-4 text-center md:text-left">
            <p className="font-semibold">{recipe.title}</p>
          </div>
          <div className="w-[220px] md:w-[370px] rounded-2xl">
            <img src={recipe.image} className="rounded-2xl" alt="" />
             <div className="text-center w-[100%] mx-auto ">
            <button
              onClick={setFavs}
              className="font-semibold text-center bg-black/90 w-full py-2 mt-3 rounded-2xl text-white hover:shadow-pink-600"
            >
              {add === true ? "Recipe added" : "Add to favourites"}
            </button>
          </div>
          </div>


         
        </div>

        {/* div 2 */}
        <div className="w-full md:w-[500px]">
          <div className="pb-5 flex justify-center md:justify-start">
            <button
              className={`border px-3 py-2 mr-4 ${
                check === "instructions"
                  ? "bg-black/80 text-white"
                  : "text-black"
              }`}
              onClick={() => setCheck("instructions")}
            >
              Instructions
            </button>
            <button
              className={`border px-3 py-2 ${
                check === "ingredients"
                  ? "bg-black/80 text-white"
                  : "text-black"
              }`}
              onClick={() => setCheck("ingredients")}
            >
              Ingredients
            </button>
          </div>

          {check === "instructions" && (
            <div>
              <p className="text-[20px] pt-3">SUMMARY :</p>
              <p
                dangerouslySetInnerHTML={{ __html: recipe.summary }}
                className=" text-[14px] leading-7 pb-5"
              ></p>
              <p className="text-[20px]">INSTRUCTIONS :</p>
              <p
                dangerouslySetInnerHTML={{ __html: recipe.instructions }}
                className="font-medium text-[14px] leading-7"
              ></p>
            </div>
          )}

          {check === "ingredients" && (
            <div>
              <ul className="list-disc pl-6">
                {recipe.extendedIngredients?.map((items) => (
                  <li key={items.id}>{items.original}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Recipe;
