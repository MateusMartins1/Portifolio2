
const Nav = () => {
  return (
    <div className="flex justify-between items-center px-10  bg-[#F5F1EA]">
        <div className="flex flex-col p-4">
            <h1 className="text-2xl font-bold">Helena Duarte</h1>
            <p>Fotografia Documental</p>
        </div>
        <nav className="flex justify-self-start gap-4">
            <p> Trabalho</p>
            <p>Sobre</p>
            <p>Serviços</p>
            <p>Contato</p>
        </nav>
        <button className="bg-orange-600 text-white px-4 py-2 ">Pedir Orçamento</button>
    </div>
  )
}

export default Nav