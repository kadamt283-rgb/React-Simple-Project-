import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
    const { getCartTotal, getCartCount } = useCart();
    const [categories, setCategories] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All Category');
    const [firstProductId, setFirstProductId] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/products');
                const data = await response.json();
                const uniqueCategories = ['All Category', ...new Set(data.map(p => p.category))];
                setCategories(uniqueCategories);
                if (data.length > 0) {
                    setFirstProductId(data[0]._id);
                }
            } catch (error) {
                console.error('Error fetching categories:', error);
            }
        };
        fetchCategories();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        let path = `/shop?`;
        if (searchQuery) path += `search=${searchQuery}&`;
        if (selectedCategory !== 'All Category') path += `category=${selectedCategory}`;
        navigate(path);
    };

    return (
        <>
            <div className="container-fluid px-5 d-none border-bottom d-lg-block">
                <div className="row gx-0 align-items-center">
                    <div className="col-lg-4 text-center text-lg-start mb-lg-0">
                        <div className="d-inline-flex align-items-center" style={{ height: '45px' }}>
                            <Link to="/contact" className="text-muted me-2"> Help</Link><small> / </small>
                            <Link to="/contact" className="text-muted mx-2"> Support</Link><small> / </small>
                            <Link to="/contact" className="text-muted ms-2"> Contact</Link>
                        </div>
                    </div>
                    <div className="col-lg-4 text-center d-flex align-items-center justify-content-center">
                        <small className="text-dark">Call Us:</small>
                        <a href="tel:+0121234567890" className="text-muted">(+012) 1234 567890</a>
                    </div>
                    <div className="col-lg-4 text-center text-lg-end">
                        <div className="d-inline-flex align-items-center" style={{ height: '45px' }}>
                            <div className="dropdown">
                                <a href="#" className="dropdown-toggle text-muted me-2" data-bs-toggle="dropdown"><small>USD</small></a>
                                <div className="dropdown-menu rounded">
                                    <a href="#" className="dropdown-item"> Euro</a>
                                    <a href="#" className="dropdown-item"> Dolar</a>
                                </div>
                            </div>
                            <div className="dropdown">
                                <a href="#" className="dropdown-toggle text-muted mx-2" data-bs-toggle="dropdown"><small>English</small></a>
                                <div className="dropdown-menu rounded">
                                    <a href="#" className="dropdown-item"> English</a>
                                    <a href="#" className="dropdown-item"> Turkish</a>
                                    <a href="#" className="dropdown-item"> Spanol</a>
                                    <a href="#" className="dropdown-item"> Italiano</a>
                                </div>
                            </div>
                            <div className="dropdown">
                                <a href="#" className="dropdown-toggle text-muted ms-2" data-bs-toggle="dropdown"><small><i
                                    className="fa fa-home me-2"></i> My Dashboard</small></a>
                                <div className="dropdown-menu rounded">
                                    <a href="#" className="dropdown-item"> Login</a>
                                    <a href="#" className="dropdown-item"> Wishlist</a>
                                    <a href="#" className="dropdown-item"> My Card</a>
                                    <a href="#" className="dropdown-item"> Notifications</a>
                                    <a href="#" className="dropdown-item"> Account Settings</a>
                                    <a href="#" className="dropdown-item"> My Account</a>
                                    <a href="#" className="dropdown-item"> Log Out</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-fluid px-5 py-4 d-none d-lg-block">
                <div className="row gx-0 align-items-center text-center">
                    <div className="col-md-4 col-lg-3 text-center text-lg-start">
                        <div className="d-inline-flex align-items-center">
                            <Link to="/" className="navbar-brand p-0">
                                <h1 className="display-5 text-primary m-0"><i className="fas fa-shopping-bag text-secondary me-2"></i>Electro</h1>
                            </Link>
                        </div>
                    </div>
                    <div className="col-md-4 col-lg-6 text-center">
                        <div className="position-relative ps-4">
                            <form onSubmit={handleSearch} className="d-flex border rounded-pill">
                                <input
                                    className="form-control border-0 rounded-pill w-100 py-3"
                                    type="text"
                                    placeholder="Search Looking For?"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <select
                                    className="form-select text-dark border-0 border-start rounded-0 p-3"
                                    style={{ width: '200px' }}
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                >
                                    {categories.map((cat, idx) => (
                                        <option key={idx} value={cat}>{cat}</option>
                                    ))}
                                </select>
                                <button type="submit" className="btn btn-primary rounded-pill py-3 px-5" style={{ border: '0' }}>
                                    <i className="fas fa-search"></i>
                                </button>
                            </form>
                        </div>
                    </div>
                    <div className="col-md-4 col-lg-3 text-center text-lg-end">
                        <div className="d-inline-flex align-items-center">
                            <a href="#" className="text-muted d-flex align-items-center justify-content-center me-3">
                                <span className="rounded-circle btn-md-square border"><i className="fas fa-random"></i></span>
                            </a>
                            <a href="#" className="text-muted d-flex align-items-center justify-content-center me-3">
                                <span className="rounded-circle btn-md-square border"><i className="fas fa-heart"></i></span>
                            </a>
                            <Link to="/cart" className="text-muted d-flex align-items-center justify-content-center">
                                <span className="rounded-circle btn-md-square border position-relative">
                                    <i className="fas fa-shopping-cart"></i>
                                    {getCartCount() > 0 && (
                                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary" style={{ fontSize: '10px' }}>
                                            {getCartCount()}
                                        </span>
                                    )}
                                </span>
                                <span className="text-dark ms-2">${getCartTotal().toFixed(2)}</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-fluid nav-bar p-0">
                <div className="row gx-0 bg-primary px-5 align-items-center">
                    <div className="col-lg-3 d-none d-lg-block">
                        <nav className="navbar navbar-light position-relative" style={{ width: '250px' }}>
                            <button className="navbar-toggler border-0 fs-4 w-100 px-0 text-start" type="button" data-bs-toggle="collapse" data-bs-target="#allCat">
                                <h4 className="m-0 text-white"><i className="fa fa-bars me-2"></i>All Categories</h4>
                            </button>
                            <div className="collapse navbar-collapse rounded-bottom" id="allCat">
                                <div className="navbar-nav ms-auto py-0">
                                    <ul className="list-unstyled categories-bars">
                                        {categories.filter(c => c !== 'All Category').map((cat, idx) => (
                                            <li key={idx}>
                                                <div className="categories-bars-item">
                                                    <Link to={`/shop?category=${cat}`}>{cat}</Link>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </nav>
                    </div>
                    <div className="col-12 col-lg-9">
                        <nav className="navbar navbar-expand-lg navbar-light bg-primary ">
                            <Link to="/" className="navbar-brand d-block d-lg-none">
                                <h1 className="display-5 text-secondary m-0"><i className="fas fa-shopping-bag text-white me-2"></i>Electro</h1>
                            </Link>
                            <button className="navbar-toggler ms-auto" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
                                <span className="fa fa-bars fa-1x"></span>
                            </button>
                            <div className="collapse navbar-collapse" id="navbarCollapse">
                                <div className="navbar-nav ms-auto py-0">
                                    <Link to="/" className="nav-item nav-link">Home</Link>
                                    <Link to="/shop" className="nav-item nav-link">Shop</Link>
                                    <Link to={firstProductId ? `/product/${firstProductId}` : '/'} onClick={() => { if (!firstProductId) alert('Loading product data... Please try again shortly.'); }} className="nav-item nav-link">Single Page</Link>
                                    <div className="nav-item dropdown">
                                        <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Pages</a>
                                        <div className="dropdown-menu m-0">
                                            <Link to="/bestseller" className="dropdown-item">Bestseller</Link>
                                            <Link to="/cart" className="dropdown-item">Cart Page</Link>
                                            <Link to="/checkout" className="dropdown-item">Checkout</Link>
                                            <Link to="/404" className="dropdown-item">404 Page</Link>
                                        </div>
                                    </div>
                                    <Link to="/contact" className="nav-item nav-link me-2">Contact</Link>
                                </div>
                                <a href="tel:+01234567890" className="btn btn-secondary rounded-pill py-2 px-4 px-lg-3 mb-3 mb-md-3 mb-lg-0">
                                    <i className="fa fa-mobile-alt me-2"></i> +0123 456 7890
                                </a>
                            </div>
                        </nav>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Header;
