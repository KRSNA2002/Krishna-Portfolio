import React, { useState, useRef } from 'react';

import './Navbar.css'
import logo from '../../Assests/logo1.png'
import menu_open from '../../Assests/menu_open.svg'
import menu_close from '../../Assests/menu_close.svg'
import underline from '../../Assests/nav_underline.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
const Navbar = () => {

  const [menu, setmenu] = useState("home");
    const menRef = useRef();

    const opneMenu = () => {
        menRef.current.style.right = "0";
    }
    const closeMenu = () => {
        menRef.current.style.right = "-100vw";
    }

  return (
    <div className='navbar'>
    <img src={logo} alt=''  className='navbar-logo'/>
    <img src={menu_open} onClick={opneMenu} alt='' className='nav-mob-open' />
    <ul ref={menRef} className='nav-menu'>
        <img src={menu_close} onClick={closeMenu} alt="" className="nav-mob-close" />
        <li><AnchorLink className='anchor-link' offset={50} href='#home'><p onClick={() => setmenu("home")}> Home</p></AnchorLink>{menu === "home" ? <img src={underline} alt='' /> : <></>} </li>
        <li><AnchorLink className='anchor-link' offset={50} href='#about'><p onClick={() => setmenu("about")}> About Me</p></AnchorLink>{menu === "about" ? <img src={underline} alt='' /> : <></>} </li>
        <li><AnchorLink className='anchor-link' offset={50} href='#education'><p onClick={() => setmenu("education")}> Education</p></AnchorLink>{menu === "education" ? <img src={underline} alt='' /> : <></>} </li>
        <li><AnchorLink className='anchor-link' offset={50} href='#experience'><p onClick={() => setmenu("experience")}> Experience</p></AnchorLink>{menu === "experience" ? <img src={underline} alt='' /> : <></>} </li>
        <li><AnchorLink className='anchor-link' offset={50} href='#work'><p onClick={() => setmenu("work")}> Portfolio</p></AnchorLink>{menu === "work" ? <img src={underline} alt='' /> : <></>} </li>
        <li><AnchorLink className='anchor-link' offset={50} href='#contact'><p onClick={() => setmenu("contact")}> Contact</p></AnchorLink>{menu === "contact" ? <img src={underline} alt='' /> : <></>}</li>
    </ul>
    {/* <AnchorLink className='anchor-link' offset={50} href='#contact'><div className='nav-connect'>Connect With me</div></AnchorLink> */}
</div>
  )
}

export default Navbar