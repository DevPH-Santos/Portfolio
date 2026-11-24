import './Habilidades.css'

const Habilidades = () => {
    return (
        <div className='secao-habilidades' id='habilidades'>

            <h2>Minhas Habilidades</h2>

            <div className="habilidades-container">

                <div className="habilidade">

                    <div className="header">

                        <span className="material-symbols-outlined">
                            devices
                        </span>

                        <h3>Front-End</h3>

                    </div>

                    <div className="habilidades">

                        <span>HTML/CSS</span>
                        <span>JavaScript</span>
                        <span>React</span>
                        <span>Next.js (estudando)</span>
                        <span>PHP</span>

                    </div>

                </div>

                <div className="habilidade">

                    <div className="header">

                        <span className="material-symbols-outlined">
                            storage
                        </span>

                        <h3>Back-End</h3>

                    </div>

                    <div className="habilidades">

                        <span>SQL</span>
                        <span>MySQL</span>
                        <span>SQLServer</span>
                        <span>PostgresQL</span>
                        <span>Node.js</span>
                        <span>C#</span>

                    </div>

                </div>

                <div className="habilidade">

                    <div className="header">

                        <span className="material-symbols-outlined">
                            palette
                        </span>

                        <h3>Design</h3>

                    </div>

                    <div className="habilidades">

                        <span>UI/UX Design</span>
                        <span>Web Design</span>

                    </div>

                </div>

                <div className="habilidade">

                    <div className="header">

                        <span className="material-symbols-outlined">
                            extension
                        </span>

                        <h3>Ferramentas</h3>

                    </div>

                    <div className="habilidades">

                        <span>Figma</span>
                        <span>VS Code</span>
                        <span>Visual Studio</span>
                        <span>Canva</span>
                        <span>Git</span>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Habilidades