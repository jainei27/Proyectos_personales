import React from 'react';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import './Contact.css';

const Contact = () => {
    const addToRef = useIntersectionObserver();

    return (
        <section id="contact" className="section contact-section">
            <div className="container contact-container">
                <h3 className="animate-up" ref={addToRef}>
                    Reserva un Momento Especial
                </h3>
                <p className="animate-up" ref={addToRef} style={{ transitionDelay: '0.2s' }}>
                    Escríbenos para personalizar tu próximo regalo y crear una historia juntos.
                </p>
                
                <div className="social-btns animate-scale" ref={addToRef} style={{ transitionDelay: '0.4s' }}>
                    <a 
                        href="https://instagram.com" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="social-btn instagram" 
                        title="Instagram"
                    >
                        <i className="fab fa-instagram"></i>
                    </a>
                    <a 
                        href="https://facebook.com" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="social-btn facebook" 
                        title="Facebook"
                    >
                        <i className="fab fa-facebook-f"></i>
                    </a>
                    <a 
                        href="https://wa.me/YOUR_NUMBER" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="social-btn whatsapp" 
                        title="WhatsApp"
                    >
                        <i className="fab fa-whatsapp"></i>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
