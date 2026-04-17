import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    // Inicializar el tema desde localStorage o por defecto 'woman'
    const [theme, setThemeState] = useState(() => {
        return localStorage.getItem('floretta-theme') || 'woman';
    });

    const [isChanging, setIsChanging] = useState(false);

    const toggleTheme = (newTheme) => {
        if (newTheme === theme) return;

        setIsChanging(true); // Inicia el fade-out (0.6s en el original)
        
        setTimeout(() => {
            setThemeState(newTheme);
            localStorage.setItem('floretta-theme', newTheme);
            
            // Un pequeño delay para que React renderice el cambio de tema antes de quitar la clase fade-out
            setTimeout(() => {
                setIsChanging(false);
            }, 50);
        }, 600);
    };

    // Aplicar el tema al body para que las variables CSS funcionen automáticamente
    useEffect(() => {
        document.body.setAttribute('data-theme', theme);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, isChanging, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme debe ser usado dentro de un ThemeProvider');
    }
    return context;
};
