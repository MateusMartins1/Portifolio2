import ComoFunciona from "./pages/ComoFunciona"
import Contato from "./pages/Contato"
import Depoimentos from "./pages/Depoimentos"
import Footer from "./pages/Footer"
import Hero from "./pages/Hero"
import Nav from "./pages/Nav"
import Serviços from "./pages/Serviços"
import Sobre from "./pages/Sobre"
import Trabalhos from "./pages/Trabalhos"


function App() {
 
   return (
    <>
      <Nav/>
      <Hero/>
      <Trabalhos/>
      <Sobre/>
      <Serviços/>
      <ComoFunciona/>
      <Depoimentos/>
      <Contato/>
      <Footer/>
    </>
  )
}

export default App
