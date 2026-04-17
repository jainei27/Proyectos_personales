import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer id="main-footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-info">
                        <h3>FLORETTA</h3>
                        <p>Boutique de detalles artesanales y elegancia hecha a mano. Creamos experiencias inolvidables para momentos únicos.</p>
                    </div>
                    <div className="footer-details">
                        <div className="footer-item">
                            <i className="fas fa-location-dot"></i> 
                            <span>Ubicación: Tu Ciudad, País</span>
                        </div>
                        <div className="footer-item">
                            <i className="fas fa-clock"></i> 
                            <span>Horario: Lun - Sáb: 9am - 7pm</span>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} FLORETTA Boutique. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
