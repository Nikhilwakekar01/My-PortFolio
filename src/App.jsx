import { createBrowserRouter } from "react-router-dom"
import { Element } from "react-scroll"
import Home from "./Component/Home"
import About from "./Component/About"
import Project from "./Component/Project"
import Contact from "./Component/Contact"




function App() {

  return (
    < div className=" flex-row justify-center items-center bg-black text-white min-h-screen min-w-full overflow-hidden">

      <Element name="home">
        <section className="min-h-screen bg-blend-overlay  bg-black text-white ">
          <Home />
        </section>
      </Element>

      <Element name="about">
        <section className="min-h-screen  bg-neutral-950  text-white ">
          <About />
        </section>
      </Element>

      <Element name="projects">
        <section className="min-h-screen  bg-black bg-blend-multiply text-white ">
          <Project />
        </section>
      </Element>

      <Element name="contact">
        <section className="min-h-screen   bg-neutral-950 text-white  ">
          <Contact />
        </section>
      </Element>


    </div>
  )
}

export default App
