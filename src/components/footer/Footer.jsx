import './footer.css'

import {FaLinkedin, FaGithub, FaTwitter, FaWhatsapp, FaEnvelope } from 'react-icons/fa';


const Footer = () => {
  return (
    <footer> 
      <a href="#" className="footer__logo">TAO Profile</a>

      <ul className="permalinks">
        <li><a href="#">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#portfolio">Portfolio</a></li>
        <li><a href="#testimonials">Testimonials</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className="footer__socials">
        <a href="https://wa.me/2348106528079" target="_blank"> <FaWhatsapp /></a>
        <a href="https://wa.me/2348106528079" target="_blank"> <FaEnvelope /></a>
        <a href="https://www.linkedin.com/in/taofeeq-ogunsanya-95a9bb17a/" target="_blank"><FaLinkedin /></a>
        {/* <a href="https://web.facebook.com/fbtechguy/" target="_blank"><FaFacebook /></a> */}
        <a href="https://twitter.com/NUpda8" target="_blank"><FaTwitter /></a>
        <a href="https://github.com/tsucess" target="_blank"><FaGithub /></a>
      </div>


      <div className="footer_copyright">
        <small> &copy; OGUNSANYA TAOFEEQ. All rights reserved.</small>
      </div>
    </footer>

  )
}

export default Footer