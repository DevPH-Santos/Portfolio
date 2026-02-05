import './Header.css'

const Header = () => {
  return (

    <nav>

      <div className="logoNavbar">

        <img src="./logo.svg" alt="" style={{width: "50px"}} />
        <span>Pedro Santos</span>

      </div>

      <ul>

        <li> <a href="#sobre">Sobre</a> </li>

        <li> <a href="#projetos">Projetos</a> </li>

        <li> <a href="#habilidades">Habilidades</a> </li>

        <li className='linkcta'> <a href="#contratar" className='contratar'>Contratar</a> </li>

      </ul>

    </nav>

  )
}

export default Header