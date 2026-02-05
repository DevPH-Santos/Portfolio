import './Hero.css'

const Hero = () => {
    return (
        <div className='hero-section'>

            <img src="foto-perfil.png" alt="" />

            <div className="informations">

                <div style={{gap: '16px', display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center"}}>

                    <span>Oi sou <span>Pedro</span>,<br /> Dev Full Stack</span>

                    <p>Crio aplicações de alta qualidade com foco em design limpo e excelência funcional. Construindo o futuro, uma linha de cada vez.</p>

                </div>


                <div className="ctas">

                    <a href="#projetos">Veja meus trabalhos</a>

                    <a href="#contratar">Contrate me</a>

                </div>

                <div className="mini-skills">

                    <span className="material-symbols-outlined">
                        public
                    </span>

                    <span className="material-symbols-outlined">
                        code
                    </span>

                    <span className="material-symbols-outlined">
                        terminal
                    </span>

                </div>

            </div>

        </div>
    )
}

export default Hero