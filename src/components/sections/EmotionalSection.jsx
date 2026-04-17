import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { contentData } from '../../data/contentData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import './EmotionalSection.css';

const EmotionalSection = () => {
    const { theme } = useTheme();
    const { slogan } = contentData[theme];
    const addToRef = useIntersectionObserver();

    return (
        <section id="emotional" className="decorative-section">
            <div className="container decor-grid">
                <div 
                    className="decor-image decor-left animate-fade" 
                    ref={addToRef}
                >
                    <img src="/imagenes/imagen decorativa 1.jpg" alt="Decorativo 1" />
                </div>
                
                <div className="emotional-center">
                    <h4 className="slogan-mini">Nuestra Promesa</h4>
                    <p 
                        id="emotional-phrase" 
                        className="animate-scale" 
                        ref={addToRef}
                    >
                        {slogan}
                    </p>
                    <div className="luxury-line"></div>
                </div>
                
                <div 
                    className="decor-image decor-right animate-fade" 
                    ref={addToRef}
                >
                    <img src="/imagenes/imagen decorativa 2.jpg" alt="Decorativo 2" />
                </div>
            </div>
        </section>
    );
};

export default EmotionalSection;
