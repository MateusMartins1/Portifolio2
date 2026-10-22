import Img from '../assets/sobre.jpeg'

const Sobre = () => {
  return (
    <div className="w-full h-130 flex flex-row justify-between items-center bg-[#D9CFC0] ">
        <div className="flex flex-col gap-2  p-20">
            <img src={Img} alt="Sobre a Helena" />
        </div>
        <div className="pr-50 flex flex-col gap-4 ">
            <p className="text-sm text-orange-400">PRAZER, SOU A HELENA</p>
            <h1 className="text-6xl font-['Fraunces']">
                A BELEZA MORA NO QUE É DE <br/> VERDADE
            </h1>
            <p className="text-lg text-neutral-700">
                Gosto de observar sem interromper. De deixar as coisas acontecerem e encontrar <br/> 
                poesia nos gestos pequenos, na bagunça boa, no abraço que demora um pouco mais. <br/>
                Fotografo para que você possa voltar a sentir. <br/>
            </p>
            <div className="flex flex-row justify-between gap-10 mt-4">
                <div>
                    <h2 className="text-2xl font-bold">8 Anos</h2>
                    <p>de hitoria</p>
                </div>
                <div>
                    <h2 className="text-2xl font-bold">120</h2>
                    <p>casamentos</p>
                </div>
                <div>
                    <h2 className="text-2xl font-bold">400</h2>
                    <p>ensaios</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Sobre