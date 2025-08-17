import { FaPizzaSlice } from "react-icons/fa";
import { FaHamburger } from "react-icons/fa";
import { GiNoodles } from "react-icons/gi";
import { GiChopsticks } from "react-icons/gi";
import { NavLink } from "react-router-dom";

const Category = () => {
  return (
    <div className="flex justify-center pt-[1.5rem]">
      <div className=" w-[25rem] flex justify-between">
        <NavLink to="/cusine/Italian" className=" flex flex-col items-center justify-center rounded-[50%] p-4 px-5 gap-1 bg-black/80 text-white text-[8px] font-semibold hover:-translate-y-2 transition-all duration-200">
          <FaPizzaSlice size={15}></FaPizzaSlice>
          <p>Italian</p>
        </NavLink>
        <NavLink to="/cusine/American" className="flex flex-col items-center justify-center rounded-[50%] p-3 gap-1 bg-black/80 text-white text-[8px] font-semibold hover:-translate-y-2 transition-all duration-200">
          <FaHamburger size={15}></FaHamburger>
          <p>American</p>
        </NavLink>
        <NavLink to="/cusine/Thai" className="flex flex-col items-center justify-center rounded-[50%] p-3 px-6 gap-1 bg-black/80 text-white text-[8px] font-semibold hover:-translate-y-2 transition-all duration-200">
          <GiNoodles size={20}></GiNoodles>
          <p>Thai</p>
        </NavLink>
        <NavLink to="/cusine/Japanese" className="flex flex-col items-center justify-center rounded-[50%] p-3  bg-black/80 text-white text-[8px] font-semibold hover:-translate-y-2 transition-all duration-200">
          <GiChopsticks size={20}></GiChopsticks>
          <p>Japanese</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Category;
