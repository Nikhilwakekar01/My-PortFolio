import React from 'react'
import { Button } from 'react-scroll'
import { Link } from "react-scroll";


const Navbar = () => {
    return (
        <nav className='flex justify-between  bg-black'>
            <div className='w-14 h-14 ml-80 '>
                <img src="/logo2.png" alt="logo" />

            </div>
            <div className='flex justify-evenly items-center text-white gap-x-10 mr-60 '>
                <nav className="flex gap-6">
                    <Link to="home" className='hover:cursor-pointer' smooth={true} duration={500}>
                        Home
                    </Link>

                    <Link to="about" className='hover:cursor-pointer' smooth={true} duration={500}>
                        About
                    </Link>

                    <Link to="projects" className='hover:cursor-pointer' smooth={true} duration={500}>
                        Projects
                    </Link>

                    <Link to="contact" className='hover:cursor-pointer' smooth={true} duration={500}>
                        Contact
                    </Link>
                </nav>
            </div>
        </nav>
    )
}

export default Navbar
