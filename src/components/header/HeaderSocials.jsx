import { FaLinkedin, FaGithub, FaTwitter, FaWhatsapp, FaEnvelope } from 'react-icons/fa';

const HeaderSocials = () => {
  return (
    <div className="header__socials">
      <a href="https://wa.me/2348106528079" target="_blank"> <FaWhatsapp /></a>
      <a href="https://twitter.com/NUpda8" target="_blank"><FaEnvelope /></a>
      {/* <a href="https://web.facebook.com/fbtechguy/" target="_blank"><FaFacebook /></a> */}
      <a href="https://www.linkedin.com/in/taofeeq-ogunsanya-95a9bb17a/" target="_blank"><FaLinkedin /></a>
      <a href="https://github.com/tsucess" target="_blank"><FaGithub /></a>
      <a href="https://twitter.com/NUpda8" target="_blank"><FaTwitter /></a>
    </div>
  )
}

export default HeaderSocials