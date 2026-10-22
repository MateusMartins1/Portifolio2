

const Sobre = () => {
  return (
    <div className="flex flex-col gap-6 bg-[#D9CFC0] pt-50">
        <div className="flex flex-col gap-2  pl-5 pb-20">
            <img src="../assets/Sobre.png" alt="Sobre a Helena" />
        </div>
        <div className="px-5">
            <p className="text-sm text-orange-400">PRAZER, SOU A HELENA</p>
            <h1 className="text-6xl font-['Fraunces']">
                A BELEZA MORA NO QUE É DE <br/> VERDADE
            </h1>
            <p className="text-lg text-neutral-700">
                Gosto de observar sem interromper. De deixar as coisas acontecerem e encontrar 
                poesia nos gestos pequenos, na bagunça boa, no abraço que demora um pouco mais. 
                Fotografo para que você possa voltar a sentir.
            </p>
            <div> {/*possivel components*/}
                <div>
                    <h2><i>8 Anos</i></h2>
                    <p>de hitoria</p>
                </div>
                <div>
                    <h2><i>120</i></h2>
                    <p>casamentos</p>
                </div>
                <div>
                    <h2><i>400</i></h2>
                    <p>ensaios</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Sobre