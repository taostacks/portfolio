import './about.css'

import { FaAward } from 'react-icons/fa'
import { FaUsers } from 'react-icons/fa'
import { PiFoldersFill } from 'react-icons/pi'
import MY from '../../assets/images/Taofeeq_Abidemi_Ogunsanya.webp';


const About = () => {
  return (
    <section id="about">
      <h5>Get To Know Me</h5>
      <h2>About Me</h2>
      <p>Building digital experiences. Engineering solutions. Creating impact.</p>

      <div className="container about__container">
        <div className="about__me">
          <div className="about__me-image">
            <img src={MY} alt="my-dp" />
          </div>
        </div>

        <div className="about__info">
          <div className="about__cards">
            <article className='about__card'>
              <FaAward className='about__icon' />
              <h5>Experience</h5>
              <small>4+ years</small>
            </article>

            <article className='about__card'>
              <FaUsers className='about__icon' />
              <h5>Collaboration</h5>
              <small>Cross-functional Teams</small>
            </article>

            <article className='about__card'>
              <PiFoldersFill className='about__icon' />
              <h5>Projects</h5>
              <small>End-to-End Solutions</small>
            </article>
          </div>

          {/* <p>
            I'm a Full-Stack Software Developer and Technical Lead with 4+ years of professional experience building digital products and engineering solutions that solve real-world problems.
            I enjoy working across the entire software development lifecycle, from translating ideas and requirements into functional applications to designing system architectures, developing scalable solutions, integrating services and managing deployment.
            Beyond writing code, I bring a problem-solving mindset, a strong sense of ownership and the ability to take technical ideas from conception to execution. I enjoy exploring emerging technologies, embracing new challenges and leveraging AI-assisted development to improve productivity and engineering workflows.
            My goal is to build reliable, meaningful and impactful technology that bridges ideas with real-world solutions.
          </p> */}
          <p>
            I'm a Full-Stack Software Developer and Technical Lead with 4+ years of experience building digital products and solving real-world problems through technology.
            I enjoy transforming ideas into functional, scalable solutions, taking ownership from concept to deployment, and exploring innovative ways to make technology more impactful.
            I'm passionate about continuous learning, problem-solving and building solutions that make a difference.
          </p>

          <a href="#contact" className='btn btn-primary'>Let's Talk</a>
        </div>
      </div>
    </section>
  )
}

export default About