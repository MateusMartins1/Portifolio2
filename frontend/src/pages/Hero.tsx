import image from "../assets/Hero-imgjpeg.jpeg"

const Hero = () => {
  return (
    <>
        <img className="w-full h-full object-cover" src={image} alt="" />
        <div className="flex  w-full h-60 items-center justify-items-start ">
            <p className="text-orange-600 text-sm">FOTOGRAFIA HONESTA, FEITA COM CALMA</p>
            <h1>Fotografia que guarda <br/> o que importa</h1>
        </div>
    </>
  )
}

export default Hero
