import React from 'react';
import './WhatsappFloat.css';

const WhatsappFloat = () => {
    return (
        <a 
            href="https://wa.me/YOUR_NUMBER" 
            className="whatsapp-float pulse" 
            target="_blank" 
            rel="noopener noreferrer" 
            title="Chatea con nosotros"
        >
            <i className="fab fa-whatsapp"></i>
        </a>
    );
};

export default WhatsappFloat;
