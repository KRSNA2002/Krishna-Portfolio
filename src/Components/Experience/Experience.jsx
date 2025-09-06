import React from 'react';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import ExperienceCard from '../Cards/ExperienceCard';
import { experiences } from '../../Data/constants';
import './Experience.css'
import theme_pattern from '../../Assests/theme_pattern.svg';

const Experience = () => {
    return (
        <div className="experience-container" id="experience">
            <div className="experience-wrapper">
                <div className="experience-title-section">
                    <h1 className="experience-title">Experience</h1>
                    <img src={theme_pattern} alt='' className="experience-pattern" />
                </div>
                <div className="experience-desc">
                    My work experience as a software engineer Intern.
                </div>
                <div className="timeline-section">
                    <Timeline>
                        {experiences.map((experience, index) => (
                            <TimelineItem key={index}>
                                <TimelineSeparator>
                                    <TimelineDot variant="outlined" color="secondary" />
                                    {index !== experiences.length  && <TimelineConnector style={{ background: '#854CE6' }} />}
                                </TimelineSeparator>
                                <TimelineContent sx={{ py: '12px', px: 2 }}>
                                    <ExperienceCard experience={experience} />
                                </TimelineContent>
                            </TimelineItem>
                        ))}
                    </Timeline>
                </div>
            </div>
        </div>
    )
}

export default Experience
