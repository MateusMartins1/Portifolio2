import image from "../assets/Hero-imgjpeg.jpeg"

const Hero = () => {
  return (
    <>
        <img className="w-full h-full object-cover" src={image} alt="" />
        <div className="flex flex-col w-full h-80 justify-center items-start  bg-[#F5F1EA] pl-5">
            <p className="text-orange-500 text-xs font-['Inter'] pt-7 pb-7">FOTOGRAFIA HONESTA, FEITA COM CALMA</p>
            <h1 className="text-6xl font-regular font-['Fraunces']">Fotografia que guarda <br/> o que importa</h1>
        </div>
    </>
  )
}

export default Hero
