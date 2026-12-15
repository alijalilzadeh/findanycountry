import React from 'react'
import { MdOutlineDarkMode } from "react-icons/md";
const ThemeSelector = () => {
  return (
    <div className='flex items-center justify-center gap-1 w-auto cursor-pointer'>
      <MdOutlineDarkMode className='flex items-center justify-center'/>
      <span className='text-[14px] text-[#202C37] font-bold'>Dark Mode</span>
    </div>
  )
}

export default ThemeSelector
