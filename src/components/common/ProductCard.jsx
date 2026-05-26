import React from 'react';
import { siteConfig } from '../../data/contentData';

const ProductCard = ({ title, desc, img, price, whatsappMessage, addToRef }) => {
    const waLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage || '')}`;

    return (
        <div className="product-card animate-fade" ref={addToRef}>
            <div className="product-image">
                <img src={img} alt={title} className="catalog-img" loading="lazy" />
            </div>
            <div className="product-info">
                <h3 className="catalog-title">{title}</h3>
                <p className="catalog-desc">{desc}</p>
                <div className="product-footer">
                    <span className="product-price">{price}</span>
                    <a 
                        href={waLink}
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn-product"
                    >
                        Personalizar por WhatsApp
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
