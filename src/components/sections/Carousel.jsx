import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { contentData } from '../../data/contentData';
import './Carousel.css';

const Carousel = () => {
    const { theme } = useTheme();
    const slides = contentData[theme].carousel;
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFading, setIsFading] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        // Reiniciamos el índice al cambiar de tema
        setCurrentIndex(0);
        setIsFading(false);
    }, [theme]);

    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            handleNext();
        }, 5500); // 5.5 segundos de intervalo estático

        return () => clearInterval(interval);
    }, [currentIndex, isPaused, slides.length]);

    const changeSlide = (newIndex) => {
        if (isFading || newIndex === currentIndex) return;
        setIsFading(true);

        setTimeout(() => {
            setCurrentIndex(newIndex);
            setIsFading(false);
        }, 400); // Duración sincronizada con el CSS (0.4s)
    };

    const handleNext = () => {
        const nextIndex = (currentIndex + 1) % slides.length;
        changeSlide(nextIndex);
    };

    const handlePrev = () => {
        const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
        changeSlide(prevIndex);
    };

    return (
        <section id="carousel" className="section carousel-section">
            <div className="container">
                <div 
                    className="carousel-container"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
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
                                transform: isFading ? 'translateY(15px)' : 'translateY(0)'
                            }}
                        >
                            <h3>{slides[currentIndex].title}</h3>
                        </div>
                    </div>

                    {/* Controles de Flechas */}
                    <button className="carousel-control prev" onClick={handlePrev} title="Anterior">
                        <i className="fas fa-chevron-left"></i>
                    </button>
                    <button className="carousel-control next" onClick={handleNext} title="Siguiente">
                        <i className="fas fa-chevron-right"></i>
                    </button>

                    {/* Dots Indicadores */}
                    <div className="carousel-dots">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                className={`carousel-dot ${currentIndex === index ? 'active' : ''}`}
                                onClick={() => changeSlide(index)}
                                title={`Ir a diapositiva ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Carousel;
