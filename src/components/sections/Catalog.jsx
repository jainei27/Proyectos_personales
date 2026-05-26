import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { contentData } from '../../data/contentData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import ProductCard from '../common/ProductCard';
import './Catalog.css';

const Catalog = () => {
    const { theme } = useTheme();
    const { catalog } = contentData[theme];
    const addToRef = useIntersectionObserver();

    return (
        <section id="catalog" className="section catalog-section">
            <div className="container">
                <h2 className="section-title">Colección Exclusiva</h2>
                <div className="luxury-divider"></div>
                
                <div className="catalog-grid" id="catalog-grid">
                    {catalog.map((product, index) => (
                        <ProductCard 
                            key={`${theme}-${index}`}
                            title={product.title}
                            desc={product.desc}
                            img={product.img}
                            price={product.price}
                            whatsappMessage={product.whatsappMessage}
                            addToRef={addToRef}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Catalog;
