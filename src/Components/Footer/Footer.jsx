import React from 'react';
import './Footer.css';
import logo from '../../Assests/logo1.png';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';


const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                {/* Left: Logo & name */}
                <div className="footer-left">
                    <img src={logo} alt="Logo" className="footer-logo" />
                    {/* <h2>Yogesh Toshniwal</h2> */}
                    <p>Software Engineer</p>
                </div>

                {/* Center: Useful Links (optional) */}
                {/* <div className="footer-center">
                    <h2>Links</h2>
                    <ul className='footer-center-list'>
                        <li><a href="#about">About</a></li>
                        <li><a href="#education">Education</a></li>
                        <li><a href="#experience">Experience</a></li>
                        <li><a href="#mywork">Projects</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div> */}

                {/* Right: Socials */}
                {/* <div className="footer-right">
                    <h2>Connect</h2>
     
                    <div className="social-icons">
                        <a href="https://github.com/yourusername"><FaGithub /> GitHub</a>
                        <a href="https://linkedin.com/in/yourusername"><FaLinkedin /> LinkedIn</a>
                        <a href="mailto:yourmail@gmail.com"><FaEnvelope /> Email</a>
                    </div>
                </div> */}
            </div>

            <hr />

            <div className="footer-bottom">
                <p>© 2025 Krishna Borade. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;













// import React from 'react'
// import './Footer.css'
// import logo from '../../assets/logo.jpg'
// import SocialLink from '../SocialLink/SocialLink'


// const Footer = () => {
//     return (
//         <div className='footer'>
//             <div className="footer-top">
//                 <div className="footer-top-left">
//                     <img src={logo} alt='' />
//                     <p>I am a Web developer</p>
//                 </div>
//             </div>
//             <hr />
//             <p className="footer-bottom-left">
//                     © 2024 Yogesh Toshniwal. All rights
//                 </p>
//             <div className='footer-bottom'>
//                 <p className="footer-bottom-left">
//                     © 2024 Yogesh Toshniwal. All rights
//                 </p>
//             </div>
//         </div>
//     )
// }

// export default Footer  
