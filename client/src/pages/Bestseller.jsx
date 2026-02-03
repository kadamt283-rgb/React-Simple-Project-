import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Bestseller = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/products');
                const data = await response.json();
                setProducts(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching products:', error);
                setLoading(false);
            }
        };

        fetchProducts();

        if (window.jQuery) {
            const $ = window.jQuery;
            setTimeout(() => {
                if ($.fn.owlCarousel) {
                    $(".productList-carousel").owlCarousel({
                        autoplay: true,
                        smartSpeed: 1000,
                        center: false,
                        dots: true,
                        loop: true,
                        margin: 25,
                        nav: true,
                        navText: [
                            '<i class="bi bi-arrow-left"></i>',
                            '<i class="bi bi-arrow-right"></i>'
                        ],
                        responsive: {
                            0: { items: 1 },
                            576: { items: 1 },
                            768: { items: 2 },
                            992: { items: 2 },
                            1200: { items: 3 }
                        }
                    });

                    $(".productImg-carousel").owlCarousel({
                        autoplay: true,
                        smartSpeed: 1500,
                        center: false,
                        dots: true,
                        loop: true,
                        margin: 25,
                        nav: false,
                        responsive: {
                            0: { items: 1 },
                            576: { items: 1 },
                            768: { items: 1 },
                            992: { items: 1 },
                            1200: { items: 1 }
                        }
                    });
                }
                if (window.WOW) {
                    new window.WOW().init();
                }
            }, 500);
        }
    }, [loading]);

    if (loading) return <div className="text-center py-5">Loading...</div>;

    const bestsellerProducts = products.filter(p => p.isBestseller);
    const newArrivals = products.filter(p => p.isNewProduct);
    const saleProducts = products.filter(p => p.isSale);
    const featuredProducts = products.filter(p => p.isFeatured);

    return (
        <>
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6 wow fadeInUp" data-wow-delay="0.1s">Bestseller Products</h1>
                <ol className="breadcrumb justify-content-center mb-0 wow fadeInUp" data-wow-delay="0.3s">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                    <li className="breadcrumb-item"><a href="#">Pages</a></li>
                    <li className="breadcrumb-item active text-white">Bestseller</li>
                </ol>
            </div>

            <div className="container-fluid px-0">
                <div className="row g-0">
                    <div className="col-6 col-md-4 col-lg-2 border-start border-end wow fadeInUp" data-wow-delay="0.1s">
                        <div className="p-4">
                            <div className="d-inline-flex align-items-center">
                                <i className="fa fa-sync-alt fa-2x text-primary"></i>
                                <div className="ms-4">
                                    <h6 className="text-uppercase mb-2">Free Return</h6>
                                    <p className="mb-0">30 days money back guarantee!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2 border-end wow fadeInUp" data-wow-delay="0.2s">
                        <div className="p-4">
                            <div className="d-flex align-items-center">
                                <i className="fab fa-telegram-plane fa-2x text-primary"></i>
                                <div className="ms-4">
                                    <h6 className="text-uppercase mb-2">Free Shipping</h6>
                                    <p className="mb-0">Free shipping on all order</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2 border-end wow fadeInUp" data-wow-delay="0.3s">
                        <div className="p-4">
                            <div className="d-flex align-items-center">
                                <i className="fas fa-life-ring fa-2x text-primary"></i>
                                <div className="ms-4">
                                    <h6 className="text-uppercase mb-2">Support 24/7</h6>
                                    <p className="mb-0">We support online 24 hrs a day</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2 border-end wow fadeInUp" data-wow-delay="0.4s">
                        <div className="p-4">
                            <div className="d-flex align-items-center">
                                <i className="fas fa-credit-card fa-2x text-primary"></i>
                                <div className="ms-4">
                                    <h6 className="text-uppercase mb-2">Receive Gift Card</h6>
                                    <p className="mb-0">Recieve gift all over oder $50</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2 border-end wow fadeInUp" data-wow-delay="0.5s">
                        <div className="p-4">
                            <div className="d-flex align-items-center">
                                <i className="fas fa-lock fa-2x text-primary"></i>
                                <div className="ms-4">
                                    <h6 className="text-uppercase mb-2">Secure Payment</h6>
                                    <p className="mb-0">We Value Your Security</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2 border-end wow fadeInUp" data-wow-delay="0.6s">
                        <div className="p-4">
                            <div className="d-flex align-items-center">
                                <i className="fas fa-blog fa-2x text-primary"></i>
                                <div className="ms-4">
                                    <h6 className="text-uppercase mb-2">Online Service</h6>
                                    <p className="mb-0">Free return products in 30 days</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-fluid bg-light py-5">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-lg-6 wow fadeInLeft" data-wow-delay="0.2s">
                            <a href="/shop" className="d-flex align-items-center justify-content-between border bg-white rounded p-4">
                                <div>
                                    <p className="text-muted mb-3">Find The Best Camera for You!</p>
                                    <h3 className="text-primary">Smart Camera</h3>
                                    <h1 className="display-3 text-secondary mb-0">40% <span
                                        className="text-primary fw-normal">Off</span></h1>
                                </div>
                                <img src="img/product-1.png" className="img-fluid" alt="" />
                            </a>
                        </div>
                        <div className="col-lg-6 wow fadeInRight" data-wow-delay="0.3s">
                            <a href="/shop" className="d-flex align-items-center justify-content-between border bg-white rounded p-4">
                                <div>
                                    <p className="text-muted mb-3">Find The Best Watches for You!</p>
                                    <h3 className="text-primary">Smart Watch</h3>
                                    <h1 className="display-3 text-secondary mb-0">20% <span
                                        className="text-primary fw-normal">Off</span></h1>
                                </div>
                                <img src="img/product-2.png" className="img-fluid" alt="" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-fluid products pt-5">
                <div className="container products-mini py-5">
                    <div className="mx-auto text-center mb-5" style={{ maxWidth: '700px' }}>
                        <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius wow fadeInUp"
                            data-wow-delay="0.1s">Bestseller Products</h4>
                        <p className="mb-0 wow fadeInUp" data-wow-delay="0.2s">Check out our most popular products chosen by our customers.</p>
                    </div>
                    <div className="row g-4 product">
                        {bestsellerProducts.slice(0, 8).map((product, index) => (
                            <div className="col-md-6 col-lg-6 col-xl-4" key={product._id}>
                                <ProductCard product={product} index={index} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="container-fluid product pt-5">
                <div className="container py-5">
                    <div className="tab-class">
                        <div className="row g-4 justify-content-center">
                            <div className="col-lg-12 text-center wow fadeInUp" data-wow-delay="0.1s">
                                <h1>Our Products</h1>
                            </div>
                            <div className="col-lg-12 text-center wow fadeInUp" data-wow-delay="0.1s">
                                <ul className="nav nav-pills d-inline-flex text-center mb-5">
                                    <li className="nav-item mb-4">
                                        <a className="d-flex mx-2 py-2 bg-light rounded-pill active" data-bs-toggle="pill"
                                            href="#tab-1">
                                            <span className="text-dark" style={{ width: '130px' }}>All Products</span>
                                        </a>
                                    </li>
                                    <li className="nav-item mb-4">
                                        <a className="d-flex py-2 mx-2 bg-light rounded-pill" data-bs-toggle="pill" href="#tab-2">
                                            <span className="text-dark" style={{ width: '130px' }}>New Arrivals</span>
                                        </a>
                                    </li>
                                    <li className="nav-item mb-4">
                                        <a className="d-flex mx-2 py-2 bg-light rounded-pill" data-bs-toggle="pill" href="#tab-3">
                                            <span className="text-dark" style={{ width: '130px' }}>Featured</span>
                                        </a>
                                    </li>
                                    <li className="nav-item mb-4">
                                        <a className="d-flex mx-2 py-2 bg-light rounded-pill" data-bs-toggle="pill" href="#tab-4">
                                            <span className="text-dark" style={{ width: '130px' }}>Top Selling</span>
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="tab-content">
                            <div id="tab-1" className="tab-pane fade show p-0 active">
                                <div className="row g-4 product justify-content-center">
                                    {products.slice(0, 12).map((product, index) => (
                                        <div className="col-md-6 col-lg-4 col-xl-3" key={product._id}>
                                            <ProductCard product={product} index={index} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-fluid products productList overflow-hidden">
                <div className="container products-mini py-5">
                    <div className="mx-auto text-center mb-5" style={{ maxWidth: '900px' }}>
                        <h4 className="text-primary border-bottom border-primary border-2 d-inline-block p-2 title-border-radius wow fadeInUp"
                            data-wow-delay="0.1s">Products</h4>
                        <h1 className="mb-0 display-3 wow fadeInUp" data-wow-delay="0.3s">All Product Items</h1>
                    </div>
                    <div className="row g-4 justify-content-center product wow fadeInUp" data-wow-delay="0.3s">
                        {products.slice(0, 4).map((product, index) => (
                            <div className="col-md-6 col-lg-4 col-xl-3" key={product._id}>
                                <ProductCard product={product} index={index} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Bestseller;
