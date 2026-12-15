import React from "react";
import { MdOutlineDarkMode } from "react-icons/md";
import { useContext, useState } from "react";
import { ThemeContext } from "./ThemeContext";
import { MdDarkMode } from "react-icons/md";
const ThemeSelector = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div className="flex items-center justify-center gap-1 w-auto cursor-pointer">
      {theme === "black" ? (
        <MdDarkMode
          onClick={() => setTheme("light")}
          className="flex text-white items-center justify-center"
        />
      ) : (
        <MdOutlineDarkMode
          onClick={() => setTheme("black")}
          className="flex items-center justify-center"
        />
      )}
      <span className={`text-[12px] sm:text-[14px] text-[#202C37] font-bold ${theme === "light" ?  " text-[#202C37]" : "text-white "}`}>Dark Mode</span>
    </div>
  );
};

export default ThemeSelector;
