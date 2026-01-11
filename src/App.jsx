import './App.css'
import Hero from "./components/Hero.jsx";
import Gallery from "./components/Gallery.jsx";
import ReactLenis from "lenis/react";

function App() {

  return (
    <>
        <ReactLenis root>
            <Hero />
            <Gallery />
        </ReactLenis>

    </>
  )
}

export default App
