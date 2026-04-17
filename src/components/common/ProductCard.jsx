import React from 'react';

const ProductCard = ({ title, desc, img, addToRef }) => {
    return (
        <div className="product-card animate-fade" ref={addToRef}>
            <div className="product-image">
                <img src={img} alt={title} className="catalog-img" />
            </div>
            <div className="product-info">
                <h3 className="catalog-title">{title}</h3>
                <p className="catalog-desc">{desc}</p>
                <a 
                    href="https://wa.me/YOUR_NUMBER" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-product"
                >
                    Consultar por WhatsApp
                </a>
            </div>
        </div>
    );
};

export default ProductCard;
