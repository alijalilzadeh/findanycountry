import React from 'react'
import ThemeSelector from './ThemeSelector'
const Navbar = () => {
  return (
    <div className='w-full flex items-center justify-between px-10 py-4 bg-white shadow-sm'>
      <h1 className='text-[16px] text-[#202C37] font-extrabold'>Where in the world?</h1>
      <ThemeSelector />
    </div>
  )
}

export default Navbar
