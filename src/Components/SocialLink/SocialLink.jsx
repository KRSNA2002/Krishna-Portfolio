import React from 'react'
import './SocialLink.css'

const SocialLink = () => {
    return (
        <div className="social-container">
            <div className="social-grid">
                <a
                    href="https://github.com/KRSNA2002"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-card"
                >
                    <img src="https://i.ibb.co/Vwvrh3w/github.png" alt="GitHub" />
                </a>
                <a
                    href="https://www.linkedin.com/in/krishna-borade-b04193311/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-card"
                >
                    <img src="https://cdn.jsdelivr.net/npm/devicon-2.2@2.2.0/icons/linkedin/linkedin-original.svg" alt="LinkedIn" />
                </a>
                <a
                    href="https://wa.me/+919405956861"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-card"
                >
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/2044px-WhatsApp.svg.png" alt="WhatsApp" />
                </a>
            </div>
        </div>
    )
}

export default SocialLink
