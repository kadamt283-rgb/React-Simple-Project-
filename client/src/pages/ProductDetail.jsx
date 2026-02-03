import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [reviewForm, setReviewForm] = useState({ name: '', email: '', comment: '', rating: 5 });
    const [submitting, setSubmitting] = useState(false);
    const [relatedProducts, setRelatedProducts] = useState([]);

    const getImageUrl = (path) => {
        if (!path) return '';
        if (path.startsWith('http') || path.startsWith('/')) return path;
        return `/${path}`;
    };

    // Fetch product data
    const fetchProduct = async () => {
        try {
            const response = await fetch(`http://localhost:5000/api/products/${id}`);
            const data = await response.json();
            setProduct(data);

            // Fetch related products (same category)
            const allProductsResponse = await fetch('http://localhost:5000/api/products');
            const allProducts = await allProductsResponse.json();
            const related = allProducts.filter(p => p.category === data.category && p._id !== data._id);
            setRelatedProducts(related);

            setLoading(false);
        } catch (error) {
            console.error('Error fetching product:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        setLoading(true);
        fetchProduct();
    }, [id]);

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const response = await fetch(`http://localhost:5000/api/products/${id}/reviews`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(reviewForm)
            });
            if (response.ok) {
                alert('Review submitted successfully!');
                setReviewForm({ name: '', email: '', comment: '', rating: 5 });
                fetchProduct(); // Refresh reviews
            } else {
                alert('Failed to submit review');
            }
        } catch (error) {
            console.error(error);
            alert('Error submitting review');
        } finally {
            setSubmitting(false);
        }
    };

    // Initialize carousels after render
    useEffect(() => {
        if (!loading && product && relatedProducts.length > 0) {
            // We need a small timeout to ensure DOM is ready for Owl Carousel
            setTimeout(() => {
                if (window.$ && window.$.fn.owlCarousel) {
                    // Destroy previous instances if any to avoid duplicates/errors
                    window.$(".single-carousel").trigger('destroy.owl.carousel');
                    window.$(".related-carousel").trigger('destroy.owl.carousel');

                    // Single Products carousel
                    window.$(".single-carousel").owlCarousel({
                        autoplay: true,
                        smartSpeed: 1500,
                        dots: true,
                        dotsData: true,
                        loop: true,
                        items: 1,
                        nav: true,
                        navText: [
                            '<i class="bi bi-arrow-left"></i>',
                            '<i class="bi bi-arrow-right"></i>'
                        ]
                    });

                    // Related Products carousel
                    window.$(".related-carousel").owlCarousel({
                        autoplay: true,
                        smartSpeed: 1500,
                        dots: false,
                        loop: true,
                        margin: 25,
                        nav: true,
                        navText: [
                            '<i class="fas fa-chevron-left"></i>',
                            '<i class="fas fa-chevron-right"></i>'
                        ],
                        responsiveClass: true,
                        responsive: {
                            0: { items: 1 },
                            576: { items: 1 },
                            768: { items: 2 },
                            992: { items: 3 },
                            1200: { items: 4 }
                        }
                    });
                }

                // Initialize WOW.js for animations
                if (window.WOW) {
                    new window.WOW().init();
                }
            }, 100);
        }
    }, [loading, product, relatedProducts]);


    if (loading) return <div className="text-center py-5">Loading...</div>;
    if (!product) return <div className="text-center py-5">Product not found.</div>;

    return (
        <>
            {/* Single Page Header start */}
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6 wow fadeInUp" data-wow-delay="0.1s">Single Product</h1>
                <ol className="breadcrumb justify-content-center mb-0 wow fadeInUp" data-wow-delay="0.3s">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                    <li className="breadcrumb-item"><Link to="#">Pages</Link></li>
                    <li className="breadcrumb-item active text-white">Single Product</li>
                </ol>
            </div>
            {/* Single Page Header End */}

            {/* Single Products Start */}
            <div className="container-fluid shop py-5">
                <div className="container py-5">
                    <div className="row g-4">
                        {/* Sidebar Start */}
                        <div className="col-lg-5 col-xl-3 wow fadeInUp" data-wow-delay="0.1s">
                            <div className="input-group w-100 mx-auto d-flex mb-4">
                                <input type="search" className="form-control p-3" placeholder="keywords" aria-describedby="search-icon-1" />
                                <span id="search-icon-1" className="input-group-text p-3"><i className="fa fa-search"></i></span>
                            </div>
                            <div className="product-categories mb-4">
                                <h4>Products Categories</h4>
                                <ul className="list-unstyled">
                                    {['Accessories', 'Electronics & Computer', 'Laptops & Desktops', 'Mobiles & Tablets', 'SmartPhone & Smart TV'].map((cat, i) => (
                                        <li key={i}>
                                            <div className="categories-item">
                                                <Link to="#" className="text-dark"><i className="fas fa-apple-alt text-secondary me-2"></i>{cat}</Link>
                                                <span>({Math.floor(Math.random() * 10)})</span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="additional-product mb-4">
                                <h4>Select By Color</h4>
                                {['Gold', 'Green', 'White'].map((color, i) => (
                                    <div className="additional-product-item" key={i}>
                                        <input type="radio" className="me-2" id={`Category-${i}`} name="color" value={color} />
                                        <label htmlFor={`Category-${i}`} className="text-dark"> {color}</label>
                                    </div>
                                ))}
                            </div>
                            <div className="featured-product mb-4">
                                <h4 className="mb-3">Featured products</h4>
                                {[3, 4, 5, 6, 7].map(num => (
                                    <div className="featured-product-item" key={num}>
                                        <div className="rounded me-4" style={{ width: '100px', height: '100px' }}>
                                            <img src={`/img/product-${num}.png`} className="img-fluid rounded" alt="" />
                                        </div>
                                        <div>
                                            <h6 className="mb-2">Smart Camera</h6>
                                            <div className="d-flex mb-2">
                                                {[...Array(5)].map((_, i) => <i key={i} className="fa fa-star text-secondary"></i>)}
                                            </div>
                                            <div className="d-flex mb-2">
                                                <h5 className="fw-bold me-2">2.99 $</h5>
                                                <h5 className="text-danger text-decoration-line-through">4.11 $</h5>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <div className="d-flex justify-content-center my-4">
                                    <Link to="#" className="btn btn-primary px-4 py-3 rounded-pill w-100">View More</Link>
                                </div>
                            </div>
                            <div className="position-relative">
                                <img src="/img/product-banner-2.jpg" className="img-fluid w-100 rounded" alt="Image" />
                                <div className="text-center position-absolute d-flex flex-column align-items-center justify-content-center rounded p-4"
                                    style={{ width: '100%', height: '100%', top: 0, right: 0, background: 'rgba(242, 139, 0, 0.3)' }}>
                                    <h5 className="display-6 text-primary">SALE</h5>
                                    <h4 className="text-secondary">Get UP To 50% Off</h4>
                                    <Link to="#" className="btn btn-primary rounded-pill px-4">Shop Now</Link>
                                </div>
                            </div>
                            <div className="product-tags my-4">
                                <h4 className="mb-3">PRODUCT TAGS</h4>
                                <div className="product-tags-items bg-light rounded p-3">
                                    {['New', 'Brand', 'Black', 'White', 'Tablets', 'Phone', 'Camera', 'Drone', 'TV', 'Sales'].map((tag, i) => (
                                        <Link to="#" className="border rounded py-1 px-2 mb-2" key={i}>{tag}</Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                        {/* Sidebar End */}

                        {/* Main Content Start */}
                        <div className="col-lg-7 col-xl-9 wow fadeInUp" data-wow-delay="0.1s">
                            <div className="row g-4 single-product">
                                <div className="col-xl-6">
                                    <div className="single-carousel owl-carousel">
                                        {[product.image, 'img/product-1.png', 'img/product-2.png'].map((imgSrc, index) => (
                                            <div className="single-item" key={index} data-dot={`<img class='img-fluid' src='${getImageUrl(imgSrc)}' alt=''>`}>
                                                <div className="single-inner bg-light rounded">
                                                    <img src={getImageUrl(imgSrc)} className="img-fluid rounded" alt={`Image ${index + 1}`} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="col-xl-6">
                                    <h4 className="fw-bold mb-3">{product.name}</h4>
                                    <p className="mb-3">Category: {product.category}</p>
                                    <h5 className="fw-bold mb-3">${product.price.toFixed(2)}</h5>
                                    <div className="d-flex mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <i className={`fa fa-star ${i < Math.floor(product.rating || 5) ? 'text-secondary' : ''}`} key={i}></i>
                                        ))}
                                    </div>
                                    <div className="mb-3">
                                        <div className="btn btn-primary d-inline-block rounded text-white py-1 px-4 me-2"><i className="fab fa-facebook-f me-1"></i> Share</div>
                                        <div className="btn btn-secondary d-inline-block rounded text-white py-1 px-4 ms-2"><i className="fab fa-twitter ms-1"></i> Share</div>
                                    </div>
                                    <div className="d-flex flex-column mb-3">
                                        <small>Product SKU: N/A</small>
                                        <small>Available: <strong className="text-primary">20 items in stock</strong></small>
                                    </div>
                                    <p className="mb-4">{product.description}</p>
                                    <p className="mb-4">Susp endisse ultricies nisi vel quam suscipit. Sabertooth peacock flounder; chain pickerel hatchetfish, pencilfish snailfish</p>
                                    <div className="input-group quantity mb-5" style={{ width: '100px' }}>
                                        <div className="input-group-btn">
                                            <button className="btn btn-sm btn-minus rounded-circle bg-light border" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                                                <i className="fa fa-minus"></i>
                                            </button>
                                        </div>
                                        <input type="text" className="form-control form-control-sm text-center border-0" value={quantity} readOnly />
                                        <div className="input-group-btn">
                                            <button className="btn btn-sm btn-plus rounded-circle bg-light border" onClick={() => setQuantity(quantity + 1)}>
                                                <i className="fa fa-plus"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <button onClick={() => addToCart(product, quantity)}
                                        className="btn btn-primary border border-secondary rounded-pill px-4 py-2 mb-4 text-primary">
                                        <i className="fa fa-shopping-bag me-2 text-white"></i> Add to cart
                                    </button>
                                </div>
                                <div className="col-lg-12">
                                    <nav>
                                        <div className="nav nav-tabs mb-3">
                                            <button className="nav-link active border-white border-bottom-0" type="button" role="tab"
                                                id="nav-about-tab" data-bs-toggle="tab" data-bs-target="#nav-about"
                                                aria-controls="nav-about" aria-selected="true">Description</button>
                                            <button className="nav-link border-white border-bottom-0" type="button" role="tab"
                                                id="nav-mission-tab" data-bs-toggle="tab" data-bs-target="#nav-mission"
                                                aria-controls="nav-mission" aria-selected="false">Reviews</button>
                                        </div>
                                    </nav>
                                    <div className="tab-content mb-5">
                                        <div className="tab-pane active" id="nav-about" role="tabpanel" aria-labelledby="nav-about-tab">
                                            <p>{product.description}</p>
                                            <p className="mb-0">The generated Lorem Ipsum is therefore always free from repetition injected humour, or non-characteristic words etc. Susp endisse ultricies nisi vel quam suscipit </p>
                                        </div>
                                        <div className="tab-pane" id="nav-mission" role="tabpanel" aria-labelledby="nav-mission-tab">
                                            {product.reviews && product.reviews.length > 0 ? (
                                                product.reviews.map((review, idx) => (
                                                    <div className="d-flex mb-4" key={idx}>
                                                        <img src="/img/avatar.jpg" className="img-fluid rounded-circle p-3" style={{ width: '100px', height: '100px' }} alt="" />
                                                        <div className="">
                                                            <p className="mb-2" style={{ fontSize: '14px' }}>{new Date(review.createdAt).toLocaleDateString()}</p>
                                                            <div className="d-flex justify-content-between">
                                                                <h5>{review.name}</h5>
                                                                <div className="d-flex mb-3">
                                                                    {[...Array(5)].map((_, i) => (
                                                                        <i key={i} className={`fa fa-star ${i < review.rating ? 'text-secondary' : 'text-muted'}`}></i>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            <p className="text-dark">{review.comment}</p>
                                                        </div>
                                                    </div>
                                                ))
                                            ) : (
                                                <p>No reviews yet. Be the first to review!</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <form onSubmit={handleReviewSubmit}>
                                    <h4 className="mb-5 fw-bold">Leave a Reply</h4>
                                    <div className="row g-4">
                                        <div className="col-lg-6">
                                            <div className="border-bottom rounded">
                                                <input type="text" className="form-control border-0 me-4" placeholder="Your Name *" required
                                                    value={reviewForm.name} onChange={e => setReviewForm({ ...reviewForm, name: e.target.value })} />
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="border-bottom rounded">
                                                <input type="email" className="form-control border-0" placeholder="Your Email *" required
                                                    value={reviewForm.email} onChange={e => setReviewForm({ ...reviewForm, email: e.target.value })} />
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className="border-bottom rounded my-4">
                                                <textarea name="" id="" className="form-control border-0" cols="30" rows="8" placeholder="Your Review *" spellCheck="false" required
                                                    value={reviewForm.comment} onChange={e => setReviewForm({ ...reviewForm, comment: e.target.value })}></textarea>
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className="d-flex justify-content-between py-3 mb-5">
                                                <div className="d-flex align-items-center">
                                                    <p className="mb-0 me-3">Please rate:</p>
                                                    <div className="d-flex align-items-center" style={{ fontSize: '12px', cursor: 'pointer' }}>
                                                        {[1, 2, 3, 4, 5].map(star => (
                                                            <i key={star} className={`fa fa-star ${star <= reviewForm.rating ? 'text-secondary' : 'text-muted'}`}
                                                                onClick={() => setReviewForm({ ...reviewForm, rating: star })}></i>
                                                        ))}
                                                    </div>
                                                </div>
                                                <button type="submit" className="btn btn-primary border border-secondary text-primary rounded-pill px-4 py-3" disabled={submitting}>
                                                    {submitting ? 'Posting...' : 'Post Comment'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        {/* Main Content End */}
                    </div>
                </div>
            </div>
            {/* Single Products End */}

            {/* Related Product Start */}
            <div className="container-fluid related-product">
                <div className="container">
                    <div className="mx-auto text-center pb-5" style={{ maxWidth: '700px' }}>
                        <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius wow fadeInUp" data-wow-delay="0.1s">Related Products</h4>
                        <p className="wow fadeInUp" data-wow-delay="0.2s">Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, asperiores ducimus sint quos tempore officia similique quia? Libero, pariatur consectetur?</p>
                    </div>
                    <div className="related-carousel owl-carousel pt-4">
                        {relatedProducts.length > 0 ? relatedProducts.map(relProduct => (
                            <div className="related-item rounded" key={relProduct._id}>
                                <div className="related-item-inner border rounded">
                                    <div className="related-item-inner-item">
                                        <img src={getImageUrl(relProduct.image)} className="img-fluid w-100 rounded-top" alt="" />
                                        {relProduct.isNewProduct && <div className="related-new">New</div>}
                                        <div className="related-details">
                                            <Link to={`/product/${relProduct._id}`} onClick={() => window.scrollTo(0, 0)}><i className="fa fa-eye fa-1x"></i></Link>
                                        </div>
                                    </div>
                                    <div className="text-center rounded-bottom p-4">
                                        <Link to={`/product/${relProduct._id}`} className="d-block mb-2" onClick={() => window.scrollTo(0, 0)}>{relProduct.category}</Link>
                                        <Link to={`/product/${relProduct._id}`} className="d-block h4" onClick={() => window.scrollTo(0, 0)}>{relProduct.name}</Link>
                                        {relProduct.oldPrice && <del className="me-2 fs-5">${relProduct.oldPrice.toFixed(2)}</del>}
                                        <span className="text-primary fs-5">${relProduct.price.toFixed(2)}</span>
                                    </div>
                                </div>
                                <div className="related-item-add border border-top-0 rounded-bottom text-center p-4 pt-0">
                                    <button onClick={() => addToCart(relProduct)} className="btn btn-primary border-secondary rounded-pill py-2 px-4 mb-4">
                                        <i className="fas fa-shopping-cart me-2"></i> Add To Cart
                                    </button>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="d-flex">
                                            {[...Array(5)].map((_, i) => (
                                                <i key={i} className={`fas fa-star ${i < Math.floor(relProduct.rating) ? 'text-primary' : ''}`}></i>
                                            ))}
                                        </div>
                                        <div className="d-flex">
                                            <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-3">
                                                <span className="rounded-circle btn-sm-square border"><i className="fas fa-random"></i></span>
                                            </Link>
                                            <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-0">
                                                <span className="rounded-circle btn-sm-square border"><i className="fas fa-heart"></i></span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )) : (
                            <div className="text-center py-5">
                                <p>No related products found.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {/* Related Product End */}
        </>
    );
};

export default ProductDetail;
