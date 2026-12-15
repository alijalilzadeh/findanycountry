import React from "react";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import countryData from "../rest-countries-api-with-color-theme-switcher-master/data.json";
import CounrtyBoxes from "./CounrtyBoxes";
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
const Home = () => {
  const [inputValue, setInputValue] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const { theme, setTheme } = useContext(ThemeContext);
  const handleInput = (e) => {
    setInputValue(e.target.value);
  };
  return (
    <div
      className={`flex flex-col items-center justify-start w-full `}
    >
      <div className="flex flex-col items-center justify-between w-[90%] sm:w-[95%]">
        <div className="flex items-start justify-between w-full mt-6 mb-8 gap-8 flex-col sm:flex-row sm:items-center sm:gap-0 sm:my-12">
          <div className="flex items-center justify-center relative w-full sm:w-auto">
            <CiSearch className={` absolute left-1 top-1/2 transform -translate-y-1/2 ${theme === "light" ? "text-[#808080]" : "text-white"} `} />
            <input
              onChange={(e) => handleInput(e)}
              type="text"
              value={inputValue}
              placeholder="Search for a country"
              className={`border-none w-full h-13 focus:outline-none rounded-[5px] placeholder:text-[12px] indent-6 shadow-sm sm:w-60 sm:h-10 sm:placeholder:text-[14px] ${
                theme === "light"
                  ? "bg-[#fcfcfc] text-[#808080] placeholder:text-[#808080]"
                  : "bg-[#2B3945] text-[#fcfcfc] placeholder:text-white"
              }`}
            />
          </div>
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className={`indent-2 cursor-pointer shadow-sm border-none w-40 text-[12px] sm:text-[14px] h-13 focus:outline-none rounded-[5px] placeholder:text-[12px]  sm:h-10 sm:placeholder:text-[14px] ${
                theme === "light"
                  ? "bg-[#fcfcfc] text-[#808080] placeholder:text-[#808080]"
                  : "bg-[#2B3945] text-[#fcfcfc] placeholder:text-white"
              }`}
            name="region"
            id="region"
          >
            <option className="placeholder:text-[2px] indent-5" value="All">
              Filter by a region
            </option>

            <option className="placeholder:text-[2px] indent-5" value="Africa">
              Africa
            </option>

            <option
              className="placeholder:text-[2px] indent-5"
              value="Americas"
            >
              Americas
            </option>

            <option className="placeholder:text-[2px] indent-5" value="Asia">
              Asia
            </option>

            <option className="placeholder:text-[2px] indent-5" value="Europe">
              Europe
            </option>

            <option className="placeholder:text-[2px] indent-5" value="Oceania">
              Oceania
            </option>
          </select>
        </div>
        <div className="grid grid-cols-1 justify-items-center w-full gap-8 sm:grid-cols-4 ">
          {countryData
            .filter((country, id) =>
              country.name.toLowerCase().includes(inputValue.toLowerCase()),
            )
            .filter((c) =>
              selectedRegion === "All" ? c : c.region === selectedRegion,
            )
            .map((item, id) => (
              <CounrtyBoxes key={id} data={item} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
