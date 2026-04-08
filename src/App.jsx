import { createBrowserRouter } from "react-router-dom"
import { Element } from "react-scroll"
import Home from "./Component/Home"
import About from "./Component/About"
import Project from "./Component/Project"
import Contact from "./Component/Contact"




function App() {

  return (
    < div className="bg-black text-white min-h-screen">

      <Element name="home">
        <section className="min-h-screen border-2 bg-black text-white">
          <Home />
        </section>
      </Element>

      <Element name="about">
        <section className="min-h-screen border-2 text-white">
          <About />
        </section>
      </Element>

      <Element name="projects">
        <section className="min-h-screen border-2 bg-black text-white">
          <Project />
        </section>
      </Element>

      <Element name="contact">
        <section className="min-h-screen border-2 bg-black text-white">
          <Contact />
        </section>
      </Element>


    </div>
  )
}

export default App
