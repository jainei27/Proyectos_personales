import React from 'react';
import { siteConfig } from '../../data/contentData';
import './WhatsAppFloat.css';

const WhatsAppFloat = () => {
    return (
        <a 
            href={`https://wa.me/${siteConfig.whatsappNumber}`} 
            className="whatsapp-float pulse" 
            target="_blank" 
            rel="noopener noreferrer" 
            title="Chatea con nosotros"
        >
            <i className="fab fa-whatsapp"></i>
        </a>
    );
};

export default WhatsAppFloat;
