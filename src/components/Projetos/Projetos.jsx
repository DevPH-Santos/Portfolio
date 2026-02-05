import './Projetos.css'

const Projetos = () => {

    const projetos = [

        { nome: "Etech", imagem: "./etech.png", descricao: "Site institucional de uma escola virtual chamada Etech.", tecnologias: "HTML5, CSS3 e JS", repositorio: "https://github.com/DevPH-Santos/Etech" },

        { nome: "Portfólio", imagem: "./portfolio-mockup.png", descricao: "Portfólio em React para apresentar meus projetos, habilidades e experiências como Desenvolvedor Full Stack.", tecnologias: "React e CSS3", repositorio: "https://github.com/DevPH-Santos/Portfolio" },

        { nome: "Blog Android", imagem: "./blog-Android.png", descricao: "Site feito para aprendizado durante curso de HTML e CSS do Curso em Video.", tecnologias: "HTML5 e CSS3", repositorio: "https://github.com/DevPH-Santos/Blog-Android" },

        { nome: "Pizzaria Delícia", imagem: "./pizzaria.png", descricao: "É uma página que tem o objetivo de apresentar a Pizzaria e fazer pedidos através de um formulário.", tecnologias: "React JS e Bootstrap", repositorio: "https://github.com/DevPH-Santos/Pizzaria-Delicia" },

        { nome: "Site de Clima", imagem: "site-clima.png", descricao: "O site consulta a após o usuário digitar a cidade, exibindo as informações do clima.", tecnologias: "HTML5, CSS3, JS e API", repositorio: "https://github.com/DevPH-Santos/Site-Clima" }

    ]

    return (
        <div className='projetosContent' id='projetos'>

            <div className='header-projetos-content'>

                <h2>Projetos Selecionados</h2>
                <p>Uma mostra de trabalhos recentes e explorações criativas.</p>

            </div>

            <div className="projetos">

                {projetos.map((projeto, index) => (

                    <div className="projeto" key={index}>

                        <img src={projeto.imagem} alt="" />

                        <div className="informationsApp">

                            <div className="header">

                                <h3>{projeto.nome}</h3>

                                <span>{projeto.tecnologias}</span>

                            </div>

                            <p className="descricao">

                                {projeto.descricao}

                            </p>

                            <a href={projeto.repositorio} className='verProjeto' target="_blank" rel="noopener noreferrer">
                                Ver detalhes
                                <span className="material-symbols-outlined">
                                    arrow_outward
                                </span>
                            </a>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    )
}

export default Projetos