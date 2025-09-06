import React from 'react';
import './ExperienceCard.css';

const ExperienceCard = ({ experience }) => {
    return (
        <div className="card">
            <div className="top">
                <img src={experience.img} alt="company logo" className="image" />
                <div className="body">
                    <div className="role">{experience.role}</div>
                    <div className="company">{experience.company}</div>
                    <div className="date">{experience.date}</div>
                </div>
            </div>
            <div className="description">
                {experience?.desc && <span className="span-text">{experience.desc}</span>}
                {experience?.skills && (
                    <>
                        <br />
                        <div className="skills">
                            <b>Skills:</b>
                            <div className="item-wrapper">
                                {experience.skills.map((skill, index) => (
                                    <div key={index} className="skill">• {skill}</div>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
            {experience.doc && (
                <a href={experience.doc} target="_blank" rel="noopener noreferrer">
                    <img src={experience.doc} alt="experience document" className="document" />
                </a>
            )}
        </div>
    );
}

export default ExperienceCard;
