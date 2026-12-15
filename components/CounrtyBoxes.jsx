import React from "react";
import {Link} from 'react-router'
const CounrtyBoxes = ({ data }) => {
  return (
    <Link to={`/country/${data.name}`} className="flex items-start flex-col justif-center w-75 h-auto bg-white rounded-m cursor-pointer overflow-hidden">
      <img src={data.flags.svg} alt="" className="flex w-full h-50 overflow-hidden" />
      <div className="flex flex-col items-start justify-start p-3 gap-1">
        <h2 className="text-[#202C37] text-[15px] font-extrabold mb-2">
          {data.name}
        </h2>
        <p className="text-[#202C37] text-[13px] font-bold">Population : <span className="text-[12px] text-[#808080] font-normal">{data.population}</span></p>
        <p className="text-[#202C37] text-[13px] font-bold">Region : <span className="text-[12px] text-[#808080] font-normal">{data.region}</span></p>
        <p className="text-[#202C37] text-[13px] font-bold">Capital : <span className="text-[12px] text-[#808080] font-normal">{data.capital}</span></p>
      </div>
    </Link>
  );
};

export default CounrtyBoxes;
