import React from 'react';
import './EducationCard.css';

const EducationCard = ({ education }) => {
    return (
        <div className="card">
            <div className="top">
                <img src={education.img} alt="school logo" className="image" />
                <div className="body">
                    <div className="name">{education.school}</div>
                    <div className="degree">{education.degree}</div>
                    <div className="date">{education.date}</div>
                </div>
            </div>
            <div className="grade"><b>Grade: </b>{education.grade}</div>
            <div className="description">
                <span className="span-text">{education.desc}</span>
            </div>
            {/* <img src={education.document} alt="document preview" className="document" /> */}
        </div>
    );
}

export default EducationCard;