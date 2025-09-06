import React from 'react'
import './About.css'
import theme_pattern from '../../Assests/theme_pattern.svg'

import MyImg from '../../Assests/MyImg.jpeg'

const About = () => {
  return (
    <div id='about' className='about'>
      <div className="about-title">
        <h1>About me</h1>
        <img src={theme_pattern} alt='' />
      </div>

      <div className='about-sections'>
        <div className='about-left'>
          <img src={MyImg} alt='' />
        </div>
        <div className='about-right'>
          <div className="about-para">
            <p>Hi, I'm Krishna Borade, a passionate developer specializing in web development and Java. I love building clean, efficient, and impactful digital experiences. Whether it's crafting responsive front-ends or designing robust backend systems, I enjoy turning ideas into reality through code.
              I'm always excited to learn new technologies, take on challenges, and collaborate on meaningful projects.</p>
            {/* <p>My passion for web developer is not only reflected in my extensive experience but also in the enthsiasm and dedication</p> */}
          </div>

          <div className='about-skills'>
            <div className='about-skill'>
              <p>HTML & CSS</p>
              <hr style={{ width: "80" }}></hr>
            </div>
            <div className='about-skill'>
              <p>React Js</p>
              <hr style={{ width: "70%" }}></hr>
            </div>
            <div className='about-skill'>
              <p>Express Js</p>
              <hr style={{ width: "75%" }}></hr>
            </div>
            <div className='about-skill'>
              <p>Mongo DB</p>
              <hr style={{ width: "90%" }}></hr>
            </div>
            <div className='about-skill'>
              <p>Java</p>
              <hr style={{ width: "85%" }}></hr>
            </div>
            <div className='about-skill'>
              <p>Spring Boot</p>
              <hr style={{ width: "60%" }}></hr>
            </div>
            <div className='about-skill'>
              <p>MySQL</p>
              <hr style={{ width: "80%" }}></hr>
            </div>
            <div className='about-skill'>
              <p>Git & Github</p>
              <hr style={{ width: "70%" }}></hr>
            </div>
          </div>
        </div>
      </div>
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>2+ </h1>
          <p>Month of Experience as Intern</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>100+ </h1>
          <p>Solved Coding Questions</p>
        </div>
    

      </div>
    </div>
  )
}

export default About
