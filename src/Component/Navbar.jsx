import React from 'react'
import { Button } from 'react-scroll'
import { Link } from "react-scroll";
import { RiMenu3Fill } from "react-icons/ri";


const Navbar = () => {
    return (
        <nav className='  w-full fixed inset-0 flex justify-between bg-transparent  backdrop-blur-sm z-50 h-20 border border-red-700'>
            <div className='w-14 md:w-14 md:h-14 h-14 ml-4 md:ml-40 border md:mt-2 lg:ml-64'>
                <img src="/logo2.png" alt="logo" />

            </div>

            <div className=' hidden md:flex flex justify-evenly items-center text-white gap-x-10 mr-60 md:mr-40 '>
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
            <div className='md:hidden w-14 h-14  flex justify-center items-center mr-5 text-xl'>
                <RiMenu3Fill />
            </div>
        </nav>
    )
}

export default Navbar
