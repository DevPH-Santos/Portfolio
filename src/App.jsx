import './App.css'
import About from './components/About/About'
import Contact from './components/Footer/Footer'
import Habilidades from './components/Habilidades/Habilidades'
import Header from "./components/Header/Header"
import Hero from "./components/Hero/Hero"
import Projetos from './components/Projetos/Projetos'

function App() {

  return (
    <>

      <Header/>

      <div className="container">

        <Hero/>

      </div>

      <About/>

      <div className="container">

        <Projetos/>

      </div>

      <Habilidades/>

      <Contact/>
      
    </>
  )
}

export default App
