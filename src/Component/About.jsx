import React from 'react'
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { LuInstagram } from "react-icons/lu";



const About = () => {
  return (
    <section className=' relative text-center  '>
      <div className=' flex items-center justify-center '>
        <h1 className='text-5xl mt-10 md:mt-40 font-mono font-semibold'>About</h1>

      </div>
      <div className='md:relative lg:relative border-2 text-center border-red-700 p-4'>
        <div className=' md:relative border-2 mx-3 text-center mt-6 md:flex md:justify-center md:items-center'>
          <p className=' lg:ml-auto lg:mr-48 border-2   max-w-xl  opacity-70 right-6   md:max-w-xl md:mx-auto lg:w-2/5  md:my-20  font-thin text-center leading-snug text-base   '>hey! i'm Nikhil, a passionate Full Stack Developer skilled in the MERN stack, HTML, CSS, and JavaScript. I focus on problem-solving and continuous learning to craft efficient, user-friendly web applications. I thrive on challenges and am committed to constantly enhancing my skills to deliver high-quality, impactful solutions.</p>

          <div className='absolute border-4 md:top-[370px] lg:top-60 top-[550px]  right-[100px] md:mx-[150px] lg:mx-[250px] flex justify-center border   items-center gap-x-8 '>
            <a href='https://github.com/Nikhilwakekar01' target='_blank'><SiGithub className='text-3xl text-blue-300' /></a>
            <a href='https://www.linkedin.com/in/nikhilwakekar/' target='_blank'><FaLinkedin className='text-3xl text-blue-300' /></a>
            <a href='' target='_blank'><LuInstagram className='text-3xl text-blue-300' /></a>





          </div>
        </div>


        <div className='md:absolute md:top-40 md:left-60 lg:absolute lg:top-14 lg:left-60 mt-16 md: flex  justify-center space-x-16 items-center border-2 text-center '>
          <div className="  flex justify-center items-center border  md:bg-[#0b1a2a] ">
            <div className="relative  -space-y-2 flex flex-col items-center">

              {/* Vertical Line */}
              <div className="w-[1px] h-20 bg-orange-400 "></div>

              {/* Dots */}
              <div className="absolute top-10 w-2 h-2 bg-orange-400 rounded-full "></div>
              <div className="w-[1px] h-20 bg-orange-400"></div>
              <div className="absolute top-32 w-2 h-2 bg-orange-400 rounded-full"></div>



            </div>
          </div>
          <div className='flex-col    space-y-4 '>
            <div className=' flex items-center  gap-2 p-2 bg-[#1B1B1B]  rounded-lg'>
              <img className='  w-10 h-10' src='/software.png' alt='webdev'>
              </img>
              <spam className="text-base opacity-50">Website Development</spam>

            </div>
            <div className=' flex items-center  gap-2 p-2 bg-[#1B1B1B]  rounded-lg'>
              <img className='  w-10 h-10' src='/file-hosting.png' alt='webdev'>
              </img>
              <spam className="text-base opacity-50">Web Hosting</spam>

            </div>
          </div>


        </div>
      </div>


    </section>
  )
}

export default About
