import './Footer.css'

const Contact = () => {
    return (
        <footer className="contact-container">

            <div className="layout-content">

                <div className="footer-cta">

                    <h1>Tem uma ideia de projeto? <br />Vamos construir algo incrível.</h1>

                    <p>Atualmente disponível para trabalhos freelance e colaborações de longo prazo. Envie-me um e-mail.</p>

                    <a href="mailto:pedrohenriquerod.santos@gmail.com?subject=Contato%20profissional">
                        Falar comigo
                    </a>

                </div>

                <div className="footer-informations"  id="contratar">

                    <p>© {new Date().getFullYear()} Protfólio de Pedro Santos. Todos direitos reservados</p>

                    <div className="contact-links">

                        <a href="https://www.linkedin.com/in/pedro-hrsantos/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <a href="https://github.com/DevPH-Santos" target="_blank" rel="noopener noreferrer">GitHub</a>

                    </div>

                </div>

            </div>


        </footer>
    )
}

export default Contact