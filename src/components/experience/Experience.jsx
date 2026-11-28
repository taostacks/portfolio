import './experience.css'

import { ImHtmlFive } from "react-icons/im"
import { FaCss3Alt, FaBootstrap, FaReact, FaPhp, FaLinode } from "react-icons/fa"
import { DiJavascript } from "react-icons/di"
import { DiNodejsSmall } from "react-icons/di"
import { SiMysql, SiPostman } from "react-icons/si"
import { BsAmazon, BsDatabaseCheck } from "react-icons/bs"
import { SiTypescript, SiVite, SiTailwindcss, SiJquery, SiReactrouter, SiLaravel, SiRedis, SiDocker, } from "react-icons/si";

const Experience = () => {
  return (

    <section id="experience">
      <h5>What Skills Do I Have</h5>
      <h2>My Stack</h2>

      <div className="container experience__container">
        <div className="experience__frontend">
          <h3>Frontend Development</h3>
          <div className="experience__info">
            <article className="experience__details">
              <ImHtmlFive className="experience__details-icon" />
              <div>
                <h4>HTML5</h4>
                <small className="text-light">Experienced</small>
              </div>
            </article>
            <article className="experience__details">
              <FaCss3Alt className="experience__details-icon" />
              <div>
                <h4>CSS3</h4>
                <small className="text-light">Experienced</small>
              </div>
            </article>
            <article className="experience__details">
              <DiJavascript className="experience__details-icon" />
              <div>
                <h4>JavaScript</h4>
                <small className="text-light">Experienced</small>
              </div>
            </article>
            <article className="experience__details">
              <SiJquery className="experience__details-icon" />
              <div>
                <h4>jQuery</h4>
                <small className="text-light">Experienced</small>
              </div>
            </article>
            <article className="experience__details">
              <SiTypescript className="experience__details-icon" />
              <div>
                <h4>TypeScript</h4>
                <small className="text-light">Intermediate</small>
              </div>
            </article>
            <article className="experience__details">
              <FaBootstrap className="experience__details-icon" />
              <div>
                <h4>Bootstrap</h4>
                <small className="text-light">Experienced</small>
              </div>
            </article>
            <article className="experience__details">
              <SiTailwindcss className="experience__details-icon" />
              <div>
                <h4>Tailwind CSS</h4>
                <small className="text-light">Experienced</small>
              </div>
            </article>
            <article className="experience__details">
              <FaReact className="experience__details-icon" />
              <div>
                <h4>ReactJs</h4>
                <small className="text-light">Experienced</small>
              </div>
            </article>
            <article className="experience__details">
              <SiReactrouter className="experience__details-icon" />
              <div>
                <h4>React Router</h4>
                <small className="text-light">Experienced</small>
              </div>
            </article>
            <article className="experience__details">
              <SiVite className="experience__details-icon" />
              <div>
                <h4>Vite</h4>
                <small className="text-light">Experienced</small>
              </div>
            </article>
          </div>
        </div>
        {/* End of Frontend  */}


        <div className="experience__backend">
          <h3>Backend Development</h3>
          <div className="experience__info">

            <article className="experience__details">
              <FaPhp className="experience__details-icon" />
              <div>
                <h4>PHP</h4>
                <small className="text-light">Experienced</small>
              </div>
            </article>
            <article className="experience__details">
              <SiLaravel className="experience__details-icon" />
              <div>
                <h4>Laravel</h4>
                <small className="text-light">Experienced</small>
              </div>
            </article>
            <article className="experience__details">
              <SiRedis className="experience__details-icon" />
              <div>
                <h4>Redis</h4>
                <small className="text-light">Intermediate</small>
              </div>
            </article>
            <article className="experience__details">
              <SiPostman className="experience__details-icon"/>
              <div>
                <h4>Postman</h4>
                <small className="text-light">Experienced</small>
              </div>
            </article>
            <article className="experience__details">
              <SiMysql className="experience__details-icon" />
              <div>
                <h4>MySQL</h4>
                <small className="text-light">Experienced</small>
              </div>
            </article>
            <article className="experience__details">
              <SiDocker className="experience__details-icon" />
              <div>
                <h4>Docker</h4>
                <small className="text-light">Working Knowledge</small>
              </div>
            </article>
            <article className="experience__details">
              <BsAmazon className="experience__details-icon" />
              <div>
                <h4>AWS</h4>
                <small className="text-light">Intermediate</small>
              </div>
            </article>
            <article className="experience__details">
              <DiNodejsSmall className="experience__details-icon" />
              <div>
                <h4>Node JS</h4>
                <small className="text-light">Working Knowledge</small>
              </div>
            </article>
            <article className="experience__details">
              <FaLinode className="experience__details-icon" />
              <div>
                <h4>Linode</h4>
                <small className="text-light">Experienced</small>
              </div>
            </article>
            <article className="experience__details">
              <BsDatabaseCheck className="experience__details-icon" />
              <div>
                <h4>Mongo DB</h4>
                <small className="text-light">Working Knowledge</small>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>


  )
}

export default Experience