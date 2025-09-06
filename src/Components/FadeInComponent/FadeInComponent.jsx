// src/components/FadeInComponent.jsx
import React, { } from 'react';
import { useInView } from 'react-intersection-observer';
import './FadeInSection.css'; // Make sure this path is correct

const FadeInComponent = ({ children }) => {
    const { ref, inView } = useInView({
        triggerOnce: false,
        rootMargin: '0px 0px -15% 0px', // triggers earlier
    });

    return (
        <div
            ref={ref}
            className={`fade-section ${inView ? 'visible' : ''}`}
        >
            {children}
        </div>
    );
};

export default FadeInComponent;
