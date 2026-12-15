import React, { useState } from "react";
import Navbar from "./Navbar";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useParams } from "react-router";
import countryData from '../rest-countries-api-with-color-theme-switcher-master/data.json'
import {Link} from 'react-router'
const DetailPage = () => {
  const { name } = useParams();
  const [country,setCountry] = useState(countryData.find((item)=> item.name.toLowerCase() === name.toLowerCase()))
  console.log(countryData)
  console.log(name);
  return (
    <div className="flex items-center flex-col justify-center w-full">
      <div className="flex items-start justify-start my-10 flex-col gap-4 w-[95%]">
        <Link to="/" className="flex items-center justify-center gap-1 w-auto py-2 px-8 cursor-pointer shadow-sm">
          <IoIosArrowRoundBack className="flex items-center justify-center" />
          <span className="text-[14px] text-[#202C37] font-bold">
            Back
          </span>
        </Link>
        <div className="flex items-start justify-start w-full mt-15 gap-20">
          <div className="flex items-center justify-center w-[70%]">
          <img src={country.flag} className="w-full h-auto"/>
          </div>

          <div className="flex flex-col items-start justify-start w-full my-10 gap-5">
            <h2 className="text-[#202c37] text-[20px] font-extrabold">{country.name}</h2>
            <div className="flex  items-start justify-between w-full">
              <div className="flex flex-col items-start justify-start w-full gap-2">
               <p className="text-[#202C37] text-[13px] font-bold">Native Name : <span className="text-[12px] text-[#808080] font-normal">{country.nativeName}</span></p>
               <p className="text-[#202C37] text-[13px] font-bold">Population : <span className="text-[12px] text-[#808080] font-normal">{country.population}</span></p>
               <p className="text-[#202C37] text-[13px] font-bold">Region : <span className="text-[12px] text-[#808080] font-normal">{country.region}</span></p>
               <p className="text-[#202C37] text-[13px] font-bold">Sub Region : <span className="text-[12px] text-[#808080] font-normal">{country.subregion}</span></p>
               <p className="text-[#202C37] text-[13px] font-bold">Capital : <span className="text-[12px] text-[#808080] font-normal">{country.capital}</span></p>
              </div>

              <div className="flex flex-col items-start justify-start w-full gap-2">
               <p className="text-[#202C37] text-[13px] font-bold">Top Level Domain : <span className="text-[12px] text-[#808080] font-normal">{country.topLevelDomain}</span></p>
               <p className="text-[#202C37] text-[13px] font-bold">Currencies : <span className="text-[12px] text-[#808080] font-normal">{country.currencies[0].name}</span></p>
               <p className="text-[#202C37] text-[13px] font-bold">Languages : {country.languages.map((item)=> {<span className="text-[12px] text-[#808080] font-normal">{item.name}</span>})} </p>
              </div>

             
            </div>
             <div className="flex items-start justify-center mt-10 gap-4">
                <p className="text-[#202C37] text-[13px] font-bold">Border Countries :</p>
                <div className="flex items-start justify-center gap-2">
                {country.borders.map(item=> <span className="text-[12px] flex items-start justify-center shadow-sm py-1 px-3 text-[#808080] font-normal">{item}</span>)}
              </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
