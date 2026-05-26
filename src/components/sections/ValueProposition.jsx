import React from 'react';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import './ValueProposition.css';

const ValueProposition = () => {
    const addToRef = useIntersectionObserver();

    const benefits = [
        {
            icon: "fas fa-hand-holding-heart",
            title: "Hecho a Mano",
            desc: "Cada arreglo es una pieza única modelada a mano con paciencia artística por expertas diseñadoras."
        },
        {
            icon: "fas fa-leaf",
            title: "Preservación Premium",
            desc: "Nuestras rosas eternas conservan su frescura, suavidad y color original por años sin requerir agua o luz."
        },
        {
            icon: "fas fa-truck-fast",
            title: "Envíos Express",
            desc: "Entregas puntuales a domicilio con empaques protectores de alta gama diseñados contra impactos."
        },
        {
            icon: "fas fa-wand-magic-sparkles",
            title: "Personalización",
            desc: "Tú decides la base, el color de las rosas y la dedicatoria especial. Damos vida a tu idea ideal."
        }
    ];

    return (
        <section id="emotional-benefits" className="section value-prop-section">
            <div className="container">
                <h2 className="section-title animate-up" ref={addToRef}>¿Por qué elegir FLORETTA?</h2>
                <div className="luxury-divider animate-up" ref={addToRef}></div>
                
                <div className="benefits-grid">
                    {benefits.map((benefit, index) => (
                        <div 
                            key={index} 
                            className="benefit-card animate-fade" 
                            ref={addToRef}
                            style={{ transitionDelay: `${index * 0.15}s` }}
                        >
                            <div className="benefit-icon-wrapper">
                                <i className={benefit.icon}></i>
                            </div>
                            <h3>{benefit.title}</h3>
                            <p>{benefit.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ValueProposition;
