import React from "react";
import {Link} from 'react-router'
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
const CounrtyBoxes = ({ data }) => {
  const {theme,setTheme} = useContext(ThemeContext)
  return (
    <Link to={`/country/${data.name}`} className={`flex items-start flex-col justif-center w-75 h-auto  rounded-md cursor-pointer overflow-hidden ${theme === "light" ? "bg-white" : "bg-[#2B3945]"}`}>
      <img src={data.flags.svg} alt="" className="flex w-full h-50 overflow-hidden" />
      <div className="flex flex-col items-start justify-start px-5 py-7 gap-1 sm:p-3">
        <h2 className={`text-[#111517] text-[17px] font-extrabold mb-2 sm:text-[16px] ${theme === "light" ? "text-[#111517]" : "text-white"}`}>
          {data.name}
        </h2>
        <p className={` text-[14px] font-normal sm:text-[13px] ${theme === "light" ? "text-[#111517]" : "text-white"}`}>Population : <span className={`text-[13px]  font-light ${theme === "light" ? "text-[#111517]" : "text-white"}`}>{data.population}</span></p>
        <p className={` text-[14px] font-normal sm:text-[13px] ${theme === "light" ? "text-[#111517]" : "text-white"}`}>Region : <span className={`text-[13px]  font-light ${theme === "light" ? "text-[#111517]" : "text-white"}`}>{data.region}</span></p>
        <p className={` text-[14px] font-normal sm:text-[13px] ${theme === "light" ? "text-[#111517]" : "text-white"}`}>Capital : <span className={`text-[13px]  font-light ${theme === "light" ? "text-[#111517]" : "text-white"}`}>{data.capital}</span></p>
      </div>
    </Link>
  );
};

export default CounrtyBoxes;
