import React, { useState } from 'react'
import { Link } from 'react-router'
import iconimg from './icons/racing.png'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className='bg-amber-200 border-b-2 border-amber-600'>
      <div className='flex items-center justify-between h-12 md:h-14 px-4 md:px-6'>
        <div className='flex items-center gap-2'>
          <img src={iconimg} alt='logo' className='h-10 md:h-12'></img>
          <p className='text-amber-500 font-bold text-[15px] md:text-3xl'>Rent A Bicycle</p>
        </div>

        <button
          onClick={toggleMenu}
          className='md:hidden flex flex-col gap-1.5 cursor-pointer'
        >
          <div className={`w-6 h-0.5 bg-amber-500 transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
          <div className={`w-6 h-0.5 bg-amber-500 transition-all ${isOpen ? 'opacity-0' : ''}`}></div>
          <div className={`w-6 h-0.5 bg-amber-500 transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
        </button>

        <div className='hidden md:flex gap-8 items-center'>
          <Link to='/' className='text-amber-500 font-semibold hover:text-amber-700 transition'>Home</Link>
          <Link to='/App' className='text-amber-500 font-semibold hover:text-amber-700 transition'>Features</Link>
          <Link to='/AllCycles' className='text-amber-500 font-semibold hover:text-amber-700 transition'>All Cycles</Link>
        </div>
      </div>

      {isOpen && (
        <div className='md:hidden bg-amber-100 border-t border-amber-300'>
          <Link to='/' className='block px-4 py-3 text-amber-500 font-semibold hover:bg-amber-200 transition'>Home</Link>
          <Link to='/App' className='block px-4 py-3 text-amber-500 font-semibold hover:bg-amber-200 transition'>Features</Link>
          <Link to='/AllCycles' className='block px-4 py-3 text-amber-500 font-semibold hover:bg-amber-200 transition'>All Cycles</Link>
        </div>
      )}
    </div>
  )
}

export default Navbar