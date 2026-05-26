import React from 'react';
import './WhatsAppFloat.css';

const WhatsAppFloat = () => {
    return (
        <a
            href="https://wa.me/qr/6P3IYBIRODCLI1"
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