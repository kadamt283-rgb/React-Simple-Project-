import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

const Home = () => {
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
                    $(".header-carousel").owlCarousel({
                        autoplay: true,
                        smartSpeed: 1500,
                        center: false,
                        dots: true,
                        loop: true,
                        margin: 0,
                        nav: true,
                        navText: [
                            '<i class="bi bi-arrow-left"></i>',
                            '<i class="bi bi-arrow-right"></i>'
                        ],
                        responsive: {
                            0: { items: 1 },
                            576: { items: 1 },
                            768: { items: 1 },
                            992: { items: 1 },
                            1200: { items: 1 }
                        }
                    });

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

    const newArrivals = products.filter(p => p.isNewProduct);
    const saleProducts = products.filter(p => p.isSale);
    const bestsellerProducts = products.filter(p => p.isBestseller);

    return (
        <>
            <div className="container-fluid carousel bg-light px-0">
                <div className="row g-0 justify-content-end">
                    <div className="col-12 col-lg-7 col-xl-9">
                        <div className="header-carousel owl-carousel bg-light py-5">
                            <div className="row g-0 header-carousel-item align-items-center">
                                <div className="col-xl-6 carousel-img wow fadeInLeft" data-wow-delay="0.1s">
                                    <img src="img/carousel-1.png" className="img-fluid w-100" alt="Image" />
                                </div>
                                <div className="col-xl-6 carousel-content p-4">
                                    <h4 className="text-uppercase fw-bold mb-4 wow fadeInRight" data-wow-delay="0.1s"
                                        style={{ letterSpacing: '3px' }}>Save Up To A $400</h4>
                                    <h1 className="display-3 text-capitalize mb-4 wow fadeInRight" data-wow-delay="0.3s">On Selected
                                        Laptops & Desktop Or Smartphone</h1>
                                    <p className="text-dark wow fadeInRight" data-wow-delay="0.5s">Terms and Condition Apply</p>
                                    <a className="btn btn-primary rounded-pill py-3 px-5 wow fadeInRight" data-wow-delay="0.7s"
                                        href="/shop">Shop Now</a>
                                </div>
                            </div>
                            <div className="row g-0 header-carousel-item align-items-center">
                                <div className="col-xl-6 carousel-img wow fadeInLeft" data-wow-delay="0.1s">
                                    <img src="img/carousel-2.png" className="img-fluid w-100" alt="Image" />
                                </div>
                                <div className="col-xl-6 carousel-content p-4">
                                    <h4 className="text-uppercase fw-bold mb-4 wow fadeInRight" data-wow-delay="0.1s"
                                        style={{ letterSpacing: '3px' }}>Save Up To A $200</h4>
                                    <h1 className="display-3 text-capitalize mb-4 wow fadeInRight" data-wow-delay="0.3s">On Selected
                                        Laptops & Desktop Or Smartphone</h1>
                                    <p className="text-dark wow fadeInRight" data-wow-delay="0.5s">Terms and Condition Apply</p>
                                    <a className="btn btn-primary rounded-pill py-3 px-5 wow fadeInRight" data-wow-delay="0.7s"
                                        href="/shop">Shop Now</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-lg-5 col-xl-3 wow fadeInRight" data-wow-delay="0.1s">
                        <div className="carousel-header-banner h-100">
                            <img src="img/header-img.jpg" className="img-fluid w-100 h-100" style={{ objectFit: 'cover' }} alt="Image" />
                            <div className="carousel-banner-offer">
                                <p className="bg-primary text-white rounded fs-5 py-2 px-4 mb-0 me-3">Save $48.00</p>
                                <p className="text-primary fs-5 fw-bold mb-0">Special Offer</p>
                            </div>
                            <div className="carousel-banner">
                                <div className="carousel-banner-content text-center p-4">
                                    <a href="#" className="d-block mb-2">SmartPhone</a>
                                    <a href="#" className="d-block text-white fs-3">Apple iPad Mini <br /> G2356</a>
                                    <del className="me-2 text-white fs-5">$1,250.00</del>
                                    <span className="text-primary fs-5">$1,050.00</span>
                                </div>
                                <a href="#" className="btn btn-primary rounded-pill py-2 px-4"><i
                                    className="fas fa-shopping-cart me-2"></i> Add To Cart</a>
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
                                        class="text-primary fw-normal">Off</span></h1>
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
                                        class="text-primary fw-normal">Off</span></h1>
                                </div>
                                <img src="img/product-2.png" className="img-fluid" alt="" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>


            <div className="container-fluid product py-5">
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

            <div className="container-fluid py-5">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-lg-6 wow fadeInLeft" data-wow-delay="0.1s">
                            <a href="/shop">
                                <div className="bg-primary rounded position-relative">
                                    <img src="img/product-banner.jpg" className="img-fluid w-100 rounded" alt="" />
                                    <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center rounded p-4"
                                        style={{ background: 'rgba(255, 255, 255, 0.5)' }}>
                                        <h3 className="display-5 text-primary">EOS Rebel <br /> <span>T7i Kit</span></h3>
                                        <p className="fs-4 text-muted">$899.99</p>
                                        <button className="btn btn-primary rounded-pill align-self-start py-2 px-4">Shop Now</button>
                                    </div>
                                </div>
                            </a>
                        </div>
                        <div className="col-lg-6 wow fadeInRight" data-wow-delay="0.2s">
                            <a href="/shop">
                                <div className="text-center bg-primary rounded position-relative">
                                    <img src="img/product-banner-2.jpg" className="img-fluid w-100" alt="" />
                                    <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center rounded p-4"
                                        style={{ background: 'rgba(242, 139, 0, 0.5)' }}>
                                        <h2 className="display-2 text-secondary">SALE</h2>
                                        <h4 className="display-5 text-white mb-4">Get UP To 50% Off</h4>
                                        <button className="btn btn-secondary rounded-pill align-self-center py-2 px-4">Shop Now</button>
                                    </div>
                                </div>
                            </a>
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

            <div className="container-fluid products pb-5">
                <div className="container products-mini py-5">
                    <div className="mx-auto text-center mb-5" style={{ maxWidth: '700px' }}>
                        <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius wow fadeInUp"
                            data-wow-delay="0.1s">Bestseller Products</h4>
                        <p className="mb-0 wow fadeInUp" data-wow-delay="0.2s">Check out our most popular products chosen by our customers.</p>
                    </div>
                    <div className="row g-4 product">
                        {bestsellerProducts.slice(0, 8).map((product, index) => (
                            <div className="col-md-6 col-lg-6 col-xl-4 wow fadeInUp" data-wow-delay={`${0.1 * (index + 1)}s`} key={product._id}>
                                <div className="products-mini-item border">
                                    <div className="row g-0">
                                        <div className="col-5">
                                            <div className="products-mini-img border-end h-100">
                                                <img src={product.image || 'img/product-3.png'} className="img-fluid w-100 h-100" alt={product.name} />
                                                <div className="products-mini-icon rounded-circle bg-primary">
                                                    <a href={`/product/${product._id}`}><i className="fa fa-eye fa-1x text-white"></i></a>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-7">
                                            <div className="products-mini-content p-3">
                                                <a href="#" className="d-block mb-2">{product.category}</a>
                                                <a href={`/product/${product._id}`} className="d-block h4">{product.name}</a>
                                                {product.oldPrice && <del className="me-2 fs-5">${product.oldPrice}</del>}
                                                <span className="text-primary fs-5">${product.price}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="products-mini-add border p-3">
                                        <button className="btn btn-primary border-secondary rounded-pill py-2 px-4"><i
                                            className="fas fa-shopping-cart me-2"></i> Add To Cart</button>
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
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Home;
