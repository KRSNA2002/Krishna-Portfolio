import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import About from './Components/About/About'
import MyWork from './Components/MyWork/MyWork'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import FadeInComponent from './Components/FadeInComponent/FadeInComponent'
import FadeInSection from './Components/FadeInComponent/FadeInComponent'
import Education from './Components/Education/Education'
import Experience from './Components/Experience/Experience'
const App = () => {
  return (
    <div>

      <div className = 'app'><Navbar/>
      <Hero/>
      <FadeInSection><About/></FadeInSection>
      <FadeInSection><Education/></FadeInSection>
      <FadeInSection><Experience/></FadeInSection>
      <FadeInComponent><MyWork/></FadeInComponent>
      <FadeInComponent><Contact/></FadeInComponent>

      </div><Footer/>
    </div>
  )
}

export default App