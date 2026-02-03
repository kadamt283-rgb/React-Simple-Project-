import React from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, index }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product);
    };

    return (
        <div className="product-item rounded wow fadeInUp" data-wow-delay={`${0.1 * (index % 4 + 1)}s`}>
            <div className="product-item-inner border rounded">
                <div className="product-item-inner-item">
                    <img src={product.image} className="img-fluid w-100 rounded-top" alt={product.name} />
                    {product.isNewProduct && <div className="product-new">New</div>}
                    {product.isSale && <div className="product-sale">Sale</div>}
                    <div className="product-details">
                        <a href={`/product/${product._id}`}><i className="fa fa-eye fa-1x"></i></a>
                    </div>
                </div>
                <div className="text-center rounded-bottom p-4">
                    <a href={`/shop?category=${product.category}`} className="d-block mb-2">{product.category}</a>
                    <a href={`/product/${product._id}`} className="d-block h4">{product.name}</a>
                    {product.oldPrice && <del className="me-2 fs-5">${product.oldPrice.toFixed(2)}</del>}
                    <span className="text-primary fs-5">${product.price.toFixed(2)}</span>
                </div>
            </div>
            <div className="product-item-add border border-top-0 rounded-bottom text-center p-4 pt-0">
                <button
                    onClick={handleAddToCart}
                    className="btn btn-primary border-secondary rounded-pill py-2 px-4 mb-4"
                >
                    <i className="fas fa-shopping-cart me-2"></i> Add To Cart
                </button>
                <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex">
                        {[...Array(5)].map((_, i) => (
                            <i className={`fas fa-star ${i < Math.floor(product.rating) ? 'text-primary' : ''}`} key={i}></i>
                        ))}
                    </div>
                    <div className="d-flex">
                        <a href="#" className="text-primary d-flex align-items-center justify-content-center me-3">
                            <span className="rounded-circle btn-sm-square border"><i className="fas fa-random"></i></span>
                        </a>
                        <a href="#" className="text-primary d-flex align-items-center justify-content-center me-0">
                            <span className="rounded-circle btn-sm-square border"><i className="fas fa-heart"></i></span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
