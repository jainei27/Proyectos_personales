import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { contentData } from '../../data/contentData';
import './Hero.css';

const Hero = () => {
    const { theme } = useTheme();
    const data = contentData[theme];
    const [isVisible, setIsVisible] = useState(false);

    // Activamos las animaciones al cargar el componente
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section id="hero" className="hero-section">
            <div 
                className="hero-bg" 
                style={{ backgroundImage: `url('${data.heroBg}')` }}
            ></div>
            <div className="hero-overlay"></div>
            
            <div className="hero-content-wrapper">
                <div className="hero-content">
                    <h2 
                        className={`animate-up ${isVisible ? 'show' : ''}`}
                        style={{ transitionDelay: '0.2s' }}
                    >
                        {data.heroTitle}
                    </h2>
                    <p 
                        className={`animate-up ${isVisible ? 'show' : ''}`}
                        style={{ transitionDelay: '0.4s' }}
                    >
                        {data.heroSubtitle}
                    </p>
                    <div 
                        className={`hero-btns animate-up ${isVisible ? 'show' : ''}`}
                        style={{ transitionDelay: '0.6s' }}
                    >
                        <a href="#catalog" className="btn btn-primary">Ver Colección</a>
                        <a href="https://wa.me/YOUR_NUMBER" className="btn btn-secondary">Asesoría Personalizada</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
