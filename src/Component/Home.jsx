import React from 'react'
import Navbar from './Navbar'
import { Button } from 'react-scroll'

const Home = () => {



  return (
    <section className=' '>
      <Navbar />
      <div className=' mt-40  flex justify-center    space-y-7  '>
        <div className='absolute  w-[400px] h-[300px] bg-blue-500 rounded-full blur-[150px] opacity-15  animate-pulse '></div>
        <div className=' '>
          <div className="flex items-center justify-center ">
            <div className="space-y-6 text-center">

              <h1 className="flex justify-center items-center text-4xl font-mono font-semibold">
                Hello<span className="text-orange-500">.</span>
              </h1>

              <h1 className="text-blue-300 text-6xl font-mono font-semibold">
                <span className="text-orange-500">______ </span>
                I'm Nikhil Wakekar
              </h1>

              <h2 className="text-4xl font-mono font-medium">
                FullStack Developer
              </h2>

              <p className="max-w-xl mx-auto opacity-55">
                I develop reliable and scalable web applications using modern technologies.
                I focus on writing clean, maintainable code and building efficient solutions.
                Committed to continuous learning and delivering high-quality work.
              </p>

            </div>
          </div>
          <div className=' relative flex gap-16 mt-8 ml-10   justify-center'>
            <div className='bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center '><Button className='mx-0.5 my-0.5 rounded-lg bg-black w-32 h-11'> Got a Project</Button></div>
            <div className='bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center '><Button className='mx-0.5 my-0.5 rounded-lg bg-black w-32 h-11'> My Resume</Button></div>
          </div>
        </div>




      </div>




    </section>
  )
}

export default Home
