import React from 'react'
import { FaRegFolder } from "react-icons/fa6";
import { PiGithubLogoFill } from "react-icons/pi";
import { LuEyeClosed } from "react-icons/lu";

const Project = () => {
  return (
    <section className='px-3 bg-cover border md:px-28   '>
      <div className='flex justify-center'>
        <h1 className='text-5xl mt-14 border font-mono font-semibold'>Projects</h1>

      </div>
      <div className='px-3 md:p-3 w-full   flex justify-center border-2 relative overflow-hidden  '>
        <div className='bg-gradient-to-br from-white/10 to-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] border-2 border-white/20 w-fit mt-28 px-3  py-6 rounded-xl  transform hover:-translate-y-2 hover:scale-105
          transition-all duration-500 backdrop-blur-lg   '>
          <div className=' flex justify-between border'>

            <a href='https://shop-sphere-front-end-eslw.vercel.app/' target='_blank'>
              <LuEyeClosed className='text-2xl text-blue-300 ' />
            </a>
            <a href='https://github.com/Nikhilwakekar01/ShopSphere-frontEnd-' target="_blank" className='flex justify-between px-5 '>
              <PiGithubLogoFill className='text-xl text-blue-300 ' />
            </a>
          </div>

          <div className='mt-5  rounded-sm w-fit border'>
            <h1 className='text-xl font-mono font-medium my-2 '>ShopSphere(Ecommerse Platform)</h1>
            <p className='text-sm text-gray-300 opacity-60'>a flatform with backend integration with api</p>

            <div className='flex gap-5 my-4'>
              <p className='border border-white/20 rounded-md p-1 opacity-60 text-sm backdrop-blur-2xl'>React</p>
              <p className='border border-white/20 rounded-md p-1 opacity-60 text-sm backdrop-blur-2xl'>mongoDB</p>
              <p className='border border-white/20 rounded-md p-1 opacity-60 text-sm backdrop-blur-2xl'>Express.JS </p>
              <p className='border border-white/20 rounded-md p-1 opacity-60 text-sm backdrop-blur-2xl'>Node.JS</p>

            </div>

          </div>
        </div>
      </div>

    </section>
  )
}

export default Project
