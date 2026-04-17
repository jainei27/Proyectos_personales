import React from 'react';

const Sidebar = ({ isOpen, onClose }) => {
    return (
        <>
            <aside id="sidebar" className={isOpen ? 'open' : ''}>
                <div className="sidebar-header">
                    <div className="sidebar-title">
                        <span className="brand">FLORETTA</span>
                        <span className="tagline">Boutique Collection</span>
                    </div>
                    <button id="close-sidebar" onClick={onClose} title="Cerrar">
                        <i className="fas fa-times"></i>
                    </button>
                </div>
                
                <nav className="sidebar-nav">
                    <ul>
                        <li><a href="#hero" onClick={onClose}><i className="fas fa-home"></i> <span>Inicio</span></a></li>
                        <li><a href="#carousel" onClick={onClose}><i className="fas fa-gem"></i> <span>Momentos</span></a></li>
                        <li><a href="#emotional" onClick={onClose}><i className="fas fa-gem"></i> <span>Nuestra Esencia</span></a></li>
                        <li><a href="#catalog" onClick={onClose}><i className="fas fa-leaf"></i> <span>Catálogo Premium</span></a></li>
                        <li><a href="#testimonials" onClick={onClose}><i className="fas fa-comment-dots"></i> <span>Testimonios</span></a></li>
                        <li><a href="#contact" onClick={onClose}><i className="fas fa-envelope"></i> <span>Contacto</span></a></li>
                    </ul>
                </nav>
                
                <div className="sidebar-footer">
                    <p className="follow-us">Síguenos</p>
                    <div className="social-links-sidebar">
                        <a href="#" className="sidebar-social"><i className="fab fa-instagram"></i></a>
                        <a href="#" className="sidebar-social"><i className="fab fa-facebook-f"></i></a>
                        <a href="#" className="sidebar-social"><i className="fab fa-whatsapp"></i></a>
                    </div>
                </div>
            </aside>
            
            <div 
                id="overlay" 
                className={isOpen ? 'active' : ''} 
                onClick={onClose}
            ></div>
        </>
    );
};

export default Sidebar;
