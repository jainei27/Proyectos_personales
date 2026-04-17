import React, { useState } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Hero from './components/sections/Hero';
import Carousel from './components/sections/Carousel';
import EmotionalSection from './components/sections/EmotionalSection';
import Catalog from './components/sections/Catalog';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import WhatsappFloat from './components/common/WhatsappFloat';

const AppContent = () => {
    const { isChanging } = useTheme();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className={`app-wrapper ${isChanging ? 'fade-out' : 'fade-in'}`}>
            <Header onOpenSidebar={() => setIsSidebarOpen(true)} />
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
            
            <main id="content-container">
                <Hero />
                <Carousel />
                <EmotionalSection />
                <Catalog />
                <Testimonials />
                <Contact />
            </main>
            <Footer />
            <WhatsappFloat />
        </div>
    );
};

function App() {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    );
}

export default App;
