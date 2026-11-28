import './header.css'
import CTA from './CTA'
import ME from '../../assets/images/TAOSTACK.png'
import HeaderSocials from './HeaderSocials'
import ParticlesBackground from '../ParticlesBackground'



const Header = () => {
  return (
	<header id="home">
    <ParticlesBackground />
    <div className="container header__container">
        <h3>Hello I'm</h3>
        <h1>TAOFEEQ ABIDEMI OGUNSANYA</h1>
        <h3>Fullstack Software Developer</h3>
        <CTA />
        <HeaderSocials />

        <div className="me">
          <img src={ME} alt="mydp" />
        </div>
        <a href="#contact" className='scroll__down'>Scroll Down</a>
    </div>
  </header>
  )
}

export default Header