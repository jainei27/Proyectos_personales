import React from 'react';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import './Testimonials.css';

const Testimonials = () => {
    const addToRef = useIntersectionObserver();

    const reviews = [
        {
            name: "Carolina V.",
            text: "Superó mis expectativas, la elegancia de los ramos eternos es otra cosa. Un detalle que realmente perdura.",
            stars: 5
        },
        {
            name: "Ricardo M.",
            text: "El detalle para mi aniversario fue impecable. Muy recomendado por la calidad y la atención personalizada.",
            stars: 5
        }
    ];

    return (
        <section id="testimonials" className="section testimonials-section">
            <div className="container">
                <h2 className="section-title animate-up" ref={addToRef}>Testimonios</h2>
                <div className="luxury-divider animate-up" ref={addToRef}></div>
                
                <div className="testimonials-grid">
                    {reviews.map((review, index) => (
                        <div 
                            key={index} 
                            className="testimonial-card animate-fade" 
                            ref={addToRef}
                            style={{ transitionDelay: `${index * 0.2}s` }}
                        >
                            <div className="stars">
                                {[...Array(review.stars)].map((_, i) => (
                                    <i key={i} className="fas fa-star"></i>
                                ))}
                            </div>
                            <p>"{review.text}"</p>
                            <span className="client-name">- {review.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
