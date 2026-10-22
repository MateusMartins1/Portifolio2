import img1 from "../assets/01_casamento.jpg"
import img2 from "../assets/02_retrato.jpg"
import img3 from "../assets/03_familia.jpg"
import img4 from "../assets/04_casamento.jpg"
import img5 from "../assets/05_retrato.jpg"
import img6 from "../assets/06_familia.jpg"
import FilterTrabalhos from "../components/FilterTrabalhos"


const Trabalhos = () => {
  return (
    <div className="flex flex-col gap-6 bg-[#F5F1EA] pt-50 ">
        <div className="flex flex-col gap-2 bg-[#F5F1EA] pl-5 pb-20">
            <p className="text-xs text-orange-400 ">HISTÓRIAS REAIS, SEM ROTEIRO</p>
            <h1 className="text-6xl font-['Fraunces'] font-stretch-expanded " >Um pouco do que vivemos por aí.</h1>
        </div>
        <div>
                <FilterTrabalhos  category="todos" onCategoryChange={(category) => console.log(category)} />
        </div>
        <main className="flex flex-col items-center justify-center gap-8 bg-[#F5F1EA]">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 ">
                <div className="w-full h-auto">
                    <img className="w-full h-auto border-8 border-[#CDBEAB]" src={img1} alt="" />
                    <p>01_casamento</p>
                </div>
                <div className="w-full h-auto ">
                    <img className="w-full h-auto bg-cover border-8 border-[#E1D7C7]" src={img2} alt="" />
                    <p>02_retrato</p>
                </div>
                <div className="w-full h-auto ">
                    <img className="w-full h-auto bg-cover border-8 border-[#CDBEAB]" src={img3} alt="" />
                    <p>03_familia</p>
                </div>
                <div className="w-full h-auto ">
                    <img className="w-full h-auto bg-cover border-8 border-[#CDBEAB]"  src={img4} alt="" />
                    <p>04_casamento</p>
                </div>
                <div className="w-full h-auto ">
                    <img className="w-full h-auto bg-cover border-8 border-[#E1D7C7]"  src={img5} alt="" />
                    <p>05_retrato</p>
                </div>
                <div className="w-full h-auto ">
                    <img className="w-full h-auto bg-cover border-8 border-[#CDBEAB]" src={img6} alt="" />
                    <p>06_familia</p>
                </div>
                
            </div>
        </main>
    </div>
  )
}

export default Trabalhos