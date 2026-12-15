import React, { useState } from "react";
import Navbar from "./Navbar";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useParams } from "react-router";
import countryData from "../rest-countries-api-with-color-theme-switcher-master/data.json";
import { Link } from "react-router";
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
const DetailPage = () => {
  const { name } = useParams();
  const [country, setCountry] = useState(
    countryData.find((item) => item.name.toLowerCase() === name.toLowerCase()),
  );
  console.log(countryData);
  console.log(name);
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <div
      className={`flex items-center flex-col justify-center w-full ${theme === "light" ? "bg-white" : "bg-[#202C37]"}`}
    >
      <div className="flex items-start justify-start my-10 flex-col gap-4 w-[90%] sm:w-[95%]">
        <Link
          to="/"
          className="flex items-center justify-cente gap-1 w-auto py-2 px-8 cursor-pointer shadow-sm"
        >
          <IoIosArrowRoundBack
            className={`flex items-center text-2xl justify-center ${theme === "light" ? " text-[#202C37]" : "text-[#fcfcfc]"}`}
          />
          <span
            className={`text-[14px]  font-light ${theme === "light" ? " text-[#202C37]" : "text-[#fcfcfc]"}`}
          >
            Back
          </span>
        </Link>
        <div className="flex flex-col items-center justify-center w-full mt-15 gap-0 sm:gap-20 sm:flex-row sm:items-start sm:justify-start">
          <div className="flex items-center justify-center w-[90%] sm:w-[70%]">
            <img src={country.flag} className="w-full h-auto" />
          </div>

          <div className="flex flex-col items-start justify-start w-full my-10 gap-5">
            <h2
              className={`text-[20px] font-extrabold ${theme === "light" ? "text-[#202C37]" : "text-[#fcfcfc]"}`}
            >
              {country.name}
            </h2>
            <div className="flex flex-col gap-6 items-start justify-between w-full sm:flex-row sm:gap-0">
              <div className="flex flex-col items-start justify-start w-full gap-2">
                <p
                  className={` text-[13px] font-normal ${theme === "light" ? "text-[#202C37]" : "text-[#fcfcfc]"}`}
                >
                  Native Name :{" "}
                  <span className="text-[12px] text-[#808080] font-normal">
                    {country.nativeName}
                  </span>
                </p>
                <p
                  className={` text-[13px] font-normal ${theme === "light" ? "text-[#202C37]" : "text-[#fcfcfc]"}`}
                >
                  Population :{" "}
                  <span className="text-[12px] text-[#808080] font-normal">
                    {country.population}
                  </span>
                </p>
                <p
                  className={` text-[13px] font-normal ${theme === "light" ? "text-[#202C37]" : "text-[#fcfcfc]"}`}
                >
                  Region :{" "}
                  <span className="text-[12px] text-[#808080] font-normal">
                    {country.region}
                  </span>
                </p>
                <p
                  className={` text-[13px] font-normal ${theme === "light" ? "text-[#202C37]" : "text-[#fcfcfc]"}`}
                >
                  Sub Region :{" "}
                  <span className="text-[12px] text-[#808080] font-normal">
                    {country.subregion}
                  </span>
                </p>
                <p
                  className={` text-[13px] font-normal ${theme === "light" ? "text-[#202C37]" : "text-[#fcfcfc]"}`}
                >
                  Capital :{" "}
                  <span className="text-[12px] text-[#808080] font-normal">
                    {country.capital}
                  </span>
                </p>
              </div>

              <div className="flex flex-col items-start justify-start w-full gap-2">
                <p
                  className={` text-[13px] font-normal ${theme === "light" ? "text-[#202C37]" : "text-[#fcfcfc]"}`}
                >
                  Top Level Domain :{" "}
                  <span className="text-[12px] text-[#808080] font-normal">
                    {country.topLevelDomain}
                  </span>
                </p>
                <p
                  className={` text-[13px] font-normal ${theme === "light" ? "text-[#202C37]" : "text-[#fcfcfc]"}`}
                >
                  Currencies :{" "}
                  <span className="text-[12px] text-[#808080] font-normal">
                    {country.currencies[0].name}
                  </span>
                </p>
                <p
                  className={`text-[13px] font-normal ${theme === "light" ? "text-[#202C37]" : "text-[#fcfcfc]"}`}
                >
                  Languages :{" "}
                  <span className="text-[12px] text-[#808080] font-normal">
                    {country.languages?.map((item) => item.name).join(", ")}
                  </span>
                </p>
              </div>
            </div>
            <div className="flex flex-col items-start justify-start mt-10 gap-4 sm:flex-row sm:justify-center sm:items-center">
              <p
                className={` text-[13px] font-normal ${theme === "light" ? "text-[#202C37]" : "text-[#fcfcfc]"}`}
              >
                Border Countries :
              </p>
              <div className="flex items-start justify-start gap-2 sm:justify-center sm:items-center">
                {country.borders.map((item) => (
                  <span
                    key={item.name}
                    className={`text-[12px] flex items-start justify-center shadow-sm py-1 px-3  font-light ${theme === "light" ? "bg-white text-[#202C37]" : "bg-[#2B3945] text-[#fcfcfc]"}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
