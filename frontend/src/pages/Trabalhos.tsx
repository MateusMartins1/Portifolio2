import img1 from "../assets/01_casamento.jpg"
import img2 from "../assets/02_retrato.jpg"
import img3 from "../assets/03_familia.jpg"
import img4 from "../assets/04_casamento.jpg"
import img5 from "../assets/05_retrato.jpg"
import img6 from "../assets/06_familia.jpg"


const Trabalhos = () => {
  return (
    <div>
        <div>
            <p></p>
            <h1></h1>
        </div>
        <main>
            <div>
                <nav>
                    <p></p>
                </nav>
            </div>
            <div>
                <div>
                    <img src={img1} alt="" />
                    <p>01_casamento</p>
                </div>
                <div>
                    <img src={img2} alt="" />
                    <p>02_retrato</p>
                </div>
                <div>
                    <img src={img3} alt="" />
                    <p>03_familia</p>
                </div>
                <div>
                    <img src={img4} alt="" />
                    <p>04_casamento</p>
                </div>
                <div>
                    <img src={img5} alt="" />
                    <p>05_retrato</p>
                </div>
                <div>
                    <img src={img6} alt="" />
                    <p>06_familia</p>
                </div>
                
            </div>
        </main>
    </div>
  )
}

export default Trabalhos