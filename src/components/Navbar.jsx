import React, { useState } from 'react'
import { navLinks } from '../constants/navLinks'
import { Link, NavLink } from 'react-router-dom'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'
function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className='bg-green-500 text-white font-bold'>
      <div className='flex justify-between items-center'>
        <NavLink to="/" className="ml-4 p-2">
          <img src="/bpic.jpg" alt="" className='h-12' />
          <h1>Ajay Shrestha</h1>
        </NavLink>
        <button onClick={() => setOpen(!open)} className='bg-blue-500 p-2 font-bold text-xl mr-5 md:hidden '>{open ? <HiOutlineX /> : <HiOutlineMenu />}</button>

        <ul className='md:flex hidden gap-5 mr-10'>
          {
            navLinks.map((link, index) => (
              <li key={index}>
                <Link to={link.path}>{link.name}</Link>
              </li>

            ))
          }
        </ul>
      </div>

      {
        open &&
        <ul className='flex flex-col md:hidden gap-5 mr-10 p-4 border border-gray-300 w-full'>
          {
            navLinks.map((link, index) => (
              <li key={index}>
                <Link to={link.path} onClick={() => setOpen(false)}>{link.name}</Link>
              </li>

            ))
          }
        </ul>
      }

    </nav>
  )
}

export default Navbar