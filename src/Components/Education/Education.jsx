import React from 'react';
import './Education.css';
import theme_pattern from '../../Assests/theme_pattern.svg';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { education } from '../../Data/constants';
import EducationCard from '../Cards/EducationCard';

const Education = () => {
    return (
        <div id="education" className="education-container">
            <div className="education-wrapper">
                <div className="education-title-section">
                    <h1 className="education-title">Education</h1>
                    <img src={theme_pattern} alt='' className="education-pattern" />
                </div>
                <p className="education-desc">
                    My education has been a journey of self-discovery and growth. My educational details are as follows.
                </p>
                <div className="timeline-section">
                    <Timeline position="right">
                        {education.map((edu, index) => (
                            <TimelineItem key={index}>
                                <TimelineSeparator>
                                    <TimelineDot variant="outlined" color="secondary" />
                                    {index != education.length && <TimelineConnector style={{ background: '#854CE6' }} />}
                                </TimelineSeparator>

                                <TimelineContent sx={{ py: '12px', px: 2 }}>
                                    <EducationCard education={edu} />
                                </TimelineContent>
                            </TimelineItem>
                        ))}
                    </Timeline>
                </div>
            </div>
        </div>
    )
}

export default Education;