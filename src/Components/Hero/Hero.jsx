import React from 'react'
import './Hero.css'
import MyImg1 from '../../Assests/MyImg1.jpeg'

const Hero = () => {
  return (
    <div className='hero'>
        <img src={MyImg1} alt="" />
        <h1>I'm <span>Krishna Borade</span> <br />Full Stack Developer based in Pune.</h1>
        <p>I have completed deploma in Advanced Computing at KnowIT Pune and graduated from SGGS Nanded in 2024</p>

        <div className='hero-action'>
            <div className="hero-connect">Connect With Me</div>
            <div className="hero-resume">My Resume</div>
        </div>
     
    </div>
  )
}

export default Hero