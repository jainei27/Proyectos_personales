import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { contentData } from '../../data/contentData';
import './Carousel.css';

const Carousel = () => {
    const { theme } = useTheme();
    const slides = contentData[theme].carousel;
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFading, setIsFading] = useState(false);

    useEffect(() => {
        // Reiniciamos el índice al cambiar de tema
        setCurrentIndex(0);
        setIsFading(false);

        const interval = setInterval(() => {
            // Iniciamos el fade-out
            setIsFading(true);

            setTimeout(() => {
                // Cambiamos el slide mientras está invisible
                setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
                
                // Iniciamos el fade-in
                setIsFading(false);
            }, 800); // Duración que coincide con el CSS del original (0.8s)
            
        }, 4000); // Intervalo de 4 segundos como en el script original

        return () => clearInterval(interval);
    }, [theme, slides.length]);

    return (
        <section id="carousel" className="section carousel-section">
            <div className="container">
                <div className="carousel-container">
                    <div className="carousel-slide-active">
                        <div 
                            className="carousel-img-bg" 
                            style={{ 
                                backgroundImage: `url('${slides[currentIndex].img}')`,
                                opacity: isFading ? 0 : 1
                            }}
                        ></div>
                        <div className="carousel-overlay"></div>
                        <div 
                            className="carousel-info"
                            style={{ 
                                opacity: isFading ? 0 : 1,
                                transform: isFading ? 'translateY(20px)' : 'translateY(0)'
                            }}
                        >
                            <h3>{slides[currentIndex].title}</h3>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Carousel;
