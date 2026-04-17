import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';

const Header = ({ onOpenSidebar }) => {
    const { theme, toggleTheme } = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 80);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header 
            id="main-header" 
            style={{ 
                padding: isScrolled ? '10px 0' : '15px 0',
                boxShadow: isScrolled ? '0 5px 20px rgba(0,0,0,0.05)' : 'none'
            }}
        >
            <div className="header-container">
                <div className="menu-toggle" id="open-sidebar" onClick={onOpenSidebar}>
                    <div className="bar"></div>
                    <div className="bar"></div>
                    <div className="bar"></div>
                </div>
                
                <div className="logo">
                    <h1>FLORETTA</h1>
                </div>
                
                <div className="gender-selector">
                    <div className="selector-item" onClick={() => toggleTheme('woman')}>
                        <img 
                            src="/imagenes/mujer.jpg" 
                            className={theme === 'woman' ? 'active' : ''} 
                            title="Colección Mujer" 
                            alt="Mujer" 
                        />
                    </div>
                    <div className="selector-item" onClick={() => toggleTheme('man')}>
                        <img 
                            src="/imagenes/hombre.jpg" 
                            className={theme === 'man' ? 'active' : ''} 
                            title="Colección Hombre" 
                            alt="Hombre" 
                        />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
