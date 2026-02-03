import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Shop = () => {
    const location = useLocation();
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState([]);
    const [filters, setFilters] = useState({
        category: 'All',
        priceRange: 5000,
        sortBy: 'default'
    });

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/products');
                const data = await response.json();
                setProducts(data);
                setFilteredProducts(data);

                const uniqueCategories = ['All', ...new Set(data.map(p => p.category))];
                setCategories(uniqueCategories);

                const params = new URLSearchParams(location.search);
                const catParam = params.get('category');
                if (catParam && uniqueCategories.includes(catParam)) {
                    setFilters(f => ({ ...f, category: catParam }));
                }

                setLoading(false);
            } catch (error) {
                console.error('Error fetching products:', error);
                setLoading(false);
            }
        };
        fetchProducts();
    }, [location.search]);

    useEffect(() => {
        let result = [...products];

        const params = new URLSearchParams(location.search);
        const searchParam = params.get('search');
        if (searchParam) {
            result = result.filter(p =>
                p.name.toLowerCase().includes(searchParam.toLowerCase()) ||
                p.category.toLowerCase().includes(searchParam.toLowerCase())
            );
        }


        if (filters.category !== 'All' && filters.category !== 'All Categories') {
            result = result.filter(p => p.category === filters.category);
        }

        result = result.filter(p => p.price <= filters.priceRange);

        if (filters.sortBy === 'low-high') {
            result.sort((a, b) => a.price - b.price);
        } else if (filters.sortBy === 'high-low') {
            result.sort((a, b) => b.price - a.price);
        }

        setFilteredProducts(result);


        if (window.WOW) {
            new window.WOW().init();
        }
    }, [filters, products, location.search]);

    if (loading) return <div className="text-center py-5">Loading...</div>;

    return (
        <>
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6 wow fadeInUp" data-wow-delay="0.1s">Shop Page</h1>
                <ol className="breadcrumb justify-content-center mb-0 wow fadeInUp" data-wow-delay="0.3s">
                    <li className="breadcrumb-item"><a href="/">Home</a></li>
                    <li className="breadcrumb-item active text-white">Shop</li>
                </ol>
            </div>

            <div className="container-fluid shop py-5">
                <div className="container py-5">
                    <div className="row g-4">
                        <div className="col-lg-3 wow fadeInUp" data-wow-delay="0.1s">
                            <div className="product-categories mb-4">
                                <h4>Products Categories</h4>
                                <ul className="list-unstyled">
                                    {categories.map((cat, idx) => (
                                        <li key={idx}>
                                            <div className="categories-item">
                                                <a
                                                    href="#"
                                                    className={`text-dark ${filters.category === cat ? 'fw-bold text-primary' : ''}`}
                                                    onClick={(e) => { e.preventDefault(); setFilters({ ...filters, category: cat }) }}
                                                >
                                                    <i className="fas fa-angle-right text-secondary me-2"></i> {cat}
                                                </a>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="price mb-4">
                                <h4 className="mb-2">Price (Max: ${filters.priceRange})</h4>
                                <input
                                    type="range"
                                    className="form-range w-100"
                                    min="0"
                                    max="5000"
                                    step="100"
                                    value={filters.priceRange}
                                    onChange={(e) => setFilters({ ...filters, priceRange: parseInt(e.target.value) })}
                                />
                                <div className="d-flex justify-content-between">
                                    <span>$0</span>
                                    <span>$5,000</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-9 wow fadeInUp" data-wow-delay="0.1s">
                            <div className="row g-4 mb-4">
                                <div className="col-lg-12 text-center wow fadeInUp" data-wow-delay="0.1s">
                                    <h1>Our Products</h1>
                                </div>
                                <div className="col-xl-12">
                                    <div className="bg-light ps-3 py-3 rounded d-flex justify-content-between mb-4">
                                        <label htmlFor="sort">Sort By:</label>
                                        <select
                                            id="sort"
                                            className="border-0 bg-light me-3"
                                            value={filters.sortBy}
                                            onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                                        >
                                            <option value="default">Default</option>
                                            <option value="low-high">Price: Low to High</option>
                                            <option value="high-low">Price: High to Low</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="row g-4 product justify-content-center">
                                {filteredProducts.length > 0 ? (
                                    filteredProducts.slice(0, 12).map((product, index) => (
                                        <div className="col-md-6 col-lg-4" key={product._id}>
                                            <ProductCard product={product} index={index} />
                                        </div>
                                    ))
                                ) : (
                                    <div className="col-12 text-center py-5">
                                        <h4>No products found matching your filters.</h4>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Shop;
