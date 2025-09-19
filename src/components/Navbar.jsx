

import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
     <nav className="flex justify-between items-center px-6 py-3 bg-[#588157] text-[#e9edc9]">
            {/* Logo */}
            <div className="text-2xl flex gap-2 items-center font-bold"><i className="bx bx-lock" style={{ color: "#e9edc9" }}></i> SUZ</div>

            {/* Links */}
            <ul className="flex space-x-6 font-medium">
                <li><Link to={'/'} className=""><i className='bx  bx-home-alt-2 text-2xl'  style={{color:'#ffffff'}}></i> </Link></li>
                <li><Link to={'/SavePassword'} className=""><i className='bx  bx-cog text-2xl'  style={{color:'#ffffff'}}></i> </Link></li>
            </ul>

        </nav>
  )
}

export default Navbar