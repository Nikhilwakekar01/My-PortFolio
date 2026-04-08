import React from 'react'
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { LuInstagram } from "react-icons/lu";



const About = () => {
  return (
    <section className='   '>
      <div className=' flex items-center justify-center '>
        <h1 className='text-5xl mt-40 font-mono font-semibold'>About</h1>

      </div>
      <div className=' flex  justify-center items-center  '>
        <p className='w-2/5  my-20 font-thin text-center text-base  '>hey! i'm Nikhil, a passionate Full Stack Developer skilled in the MERN stack, HTML, CSS, and JavaScript. I focus on problem-solving and continuous learning to craft efficient, user-friendly web applications. I thrive on challenges and am committed to constantly enhancing my skills to deliver high-quality, impactful solutions.</p>
      </div>
      <div className='flex justify-center  items-center gap-x-8'>
        <a href='https://github.com/Nikhilwakekar01' target='_blank'><SiGithub className='text-3xl text-blue-300' /></a>
        <a href='https://www.linkedin.com/in/nikhilwakekar/' target='_blank'><FaLinkedin className='text-3xl text-blue-300' /></a>
        <a href='' target='_blank'><LuInstagram className='text-3xl text-blue-300' /></a>





      </div>

    </section>
  )
}

export default About
