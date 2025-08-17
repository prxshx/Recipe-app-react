import React, { useState } from "react";
import Home from "./Pages/Home";
import { Routes, Route } from "react-router-dom";
import Category from "./Components/Category";
import Cusine from "./Pages/Cusine";
import Logo from "./Components/Logo";
import Search from "./Components/Search";
import SearchDetails from "./Pages/SearchDetails";
import Recipe from "./Pages/Recipe";
import Favourites from "./Pages/Favourites";
import FavLogo from "./Components/FavLogo";
import { createContext } from "react";
export const FavData = createContext();
const App = () => {
  const [fav, setFav] = useState([]);
  return (
    <FavData.Provider value={{ fav, setFav }}>
      <Logo />
      <FavLogo />
      <Search />
      <Category />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cusine/:type" element={<Cusine />} />
        <Route path="/search/:dish" element={<SearchDetails />} />
        <Route path="/recipe/:id" element={<Recipe />} />
        <Route path="/favourites/:id" element={<Favourites />} />
      </Routes>
    </FavData.Provider>
  );
};

export default App;
