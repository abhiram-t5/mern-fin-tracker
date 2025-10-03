import React, { useContext, useState } from 'react'
import {HiOutlineMenu,HiOutlineX} from "react-icons/hi"
import SideMenu from './SideMenu';
import { ThemeContext } from '../../context/themeContext';
import { HiOutlineSun, HiOutlineMoon } from "react-icons/hi2";

const Navbar = ({activeMenu}) => {
  const [openMenu, setOpenSideMenu] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div className='flex gap-5 bg-surface border border-b border-base backdrop-blur-[2px] py-4 px-7 sticky top-0 z-30'>
      <button className='block lg:hidden text-primary' onClick={()=>{setOpenSideMenu(!openMenu)}}>
        {openMenu ? (
          <HiOutlineX className='text-2xl' />
        ):(<HiOutlineMenu className='text-2xl ' />)}
      </button>
      <h2 className='text-2xl font-semibold text-primary'>FinTracker</h2>
      <div className='ml-auto flex items-center gap-3'>
        <button
          aria-label='Toggle theme'
          className='text-primary border border-base rounded-md px-3 py-1.5 hover:bg-surface-weak'
          onClick={toggleTheme}
          cursor='pointer'
        >
          {theme === 'dark' ? <HiOutlineSun className='text-xl'/> : <HiOutlineMoon className='text-xl'/>}
        </button>
      </div>
      {openMenu && (
        <div className='fixed top-[61px] -ml-4 bg-surface'>
          <SideMenu activeMenu={activeMenu} />
        </div>)}
    </div>
  )
}

export default Navbar