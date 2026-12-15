import React from 'react'
import ThemeSelector from './ThemeSelector'
import { useContext,useState } from 'react'
import { ThemeContext } from './ThemeContext'
const Navbar = () => {
  const {theme,setTheme} = useContext(ThemeContext)
  return (
    <div className={`w-full flex items-center justify-between px-3 py-4 sm:py-4 shadow-sm sm:px-10 ${theme === "light" ? "bg-white" : "bg-[#2B3945]"}`}>
      <h1 className={`text-[14px] sm:text-[16px] font-extrabold ${theme === "light" ?  " text-[#202C37]" : "text-white "}`}>Where in the world? </h1>
      <ThemeSelector />
    </div>
  )
}

export default Navbar
