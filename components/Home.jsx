import React from "react";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import countryData from "../rest-countries-api-with-color-theme-switcher-master/data.json";
import CounrtyBoxes from "./CounrtyBoxes";
const Home = () => {
  const [inputValue, setInputValue] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const handleInput = (e) => {
    setInputValue(e.target.value);
  };
  return (
    <div className="flex flex-col items-center justify-center w-full bg-[#fcfcfc]">
      <div className="flex flex-col items-center justify-between w-[95%]">
        <div className="flex items-center justify-between w-full  my-12">
          <div className="flex items-center justify-center relative">
            <CiSearch className="text-[#808080] absolute left-1 top-1/2 transform -translate-y-1/2 " />
            <input
              onChange={(e) => handleInput(e)}
              type="text"
              value={inputValue}
              placeholder="Search for a country"
              className="border-none w-60 h-10 focus:outline-none rounded-[5px] placeholder:text-[14px] indent-6 bg-white shadow-sm"
            />
          </div>
          <select
          value={selectedRegion}
  onChange={(e) => setSelectedRegion(e.target.value)}
            className="indent-2 cursor-pointer shadow-sm border-none w-40 text-[14px] h-10 focus:outline-none rounded-[5px] placeholder:text-[13px] text-[#808080] bg-white"
            name="region"
            id="region"
          >
            <option
              className="placeholder:text-[2px] indent-5"
              value="All"
            >
              Filter by a region
            </option>

            <option
              className="placeholder:text-[2px] indent-5"
              value="Africa"
            >
              Africa
            </option>

            <option
              className="placeholder:text-[2px] indent-5"
              value="America"
            >
              America
            </option>

            <option
              className="placeholder:text-[2px] indent-5"
              value="Asia"
            >
              Asia
            </option>

            <option
              className="placeholder:text-[2px] indent-5"
              value="Europe"
            >
              Europe
            </option>

            <option
              className="placeholder:text-[2px] indent-5"
              value="Oceania"
            >
              Oceania
            </option>
          </select>
        </div>
        <div className="grid grid-cols-4 justify-items-center w-full gap-8">
          {countryData
            .filter((country, id) =>
              country.name.toLowerCase().includes(inputValue.toLowerCase())
            )
            .filter((c) =>
              selectedRegion === "All" ? c : c.region === selectedRegion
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
