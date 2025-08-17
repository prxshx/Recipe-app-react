import React, { useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const Search = () => {
    const nav = useNavigate()
  const [val, setVal] = useState("");
const getSearchDetails = ((e)=>{
    e.preventDefault()
    nav(`/search/${val}`)
    setVal("")

})

  return (
    <form className="flex justify-center" onSubmit={((e)=>{getSearchDetails(e)})}>
      <div className="w-[600px] ">
        <div className="flex items-center bg-black/80 px-3 rounded-2xl">
          <IoIosSearch className="text-[white] " size={20} />
          <input
            type="text"
            value={val}
            onChange={(e) => {
              setVal(e.target.value);
            }}
            placeholder="Search recipe"
            className="w-[100%] px-2 py-2 text-white outline-0 "
          />
        </div>
      </div>
    </form>
  );
};

export default Search;
