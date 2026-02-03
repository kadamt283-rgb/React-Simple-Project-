import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();

    const handleQuantityChange = (productId, newQuantity) => {
        if (newQuantity < 1) return;
        updateQuantity(productId, newQuantity);
    };

    return (
        <>
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6 wow fadeInUp" data-wow-delay="0.1s">Cart</h1>
                <ol className="breadcrumb justify-content-center mb-0 wow fadeInUp" data-wow-delay="0.3s">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                    <li className="breadcrumb-item active text-white">Cart</li>
                </ol>
            </div>

            <div className="container-fluid py-5">
                <div className="container py-5">
                    {cartItems.length > 0 ? (
                        <div className="table-responsive">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th scope="col">Products</th>
                                        <th scope="col">Name</th>
                                        <th scope="col">Price</th>
                                        <th scope="col">Quantity</th>
                                        <th scope="col">Total</th>
                                        <th scope="col">Handle</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cartItems.map((item) => (
                                        <tr key={item._id}>
                                            <th scope="row">
                                                <div className="d-flex align-items-center">
                                                    <img src={item.image} className="img-fluid me-5 rounded-circle" style={{ width: '80px', height: '80px' }} alt={item.name} />
                                                </div>
                                            </th>
                                            <td>
                                                <p className="mb-0 mt-4">{item.name}</p>
                                            </td>
                                            <td>
                                                <p className="mb-0 mt-4">${item.price.toFixed(2)}</p>
                                            </td>
                                            <td>
                                                <div className="input-group quantity mt-4" style={{ width: '100px' }}>
                                                    <div className="input-group-btn">
                                                        <button
                                                            className="btn btn-sm btn-minus rounded-circle bg-light border"
                                                            onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                                                        >
                                                            <i className="fa fa-minus"></i>
                                                        </button>
                                                    </div>
                                                    <input type="text" className="form-control form-control-sm text-center border-0" value={item.quantity} readOnly />
                                                    <div className="input-group-btn">
                                                        <button
                                                            className="btn btn-sm btn-plus rounded-circle bg-light border"
                                                            onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                                                        >
                                                            <i className="fa fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <p className="mb-0 mt-4">${(item.price * item.quantity).toFixed(2)}</p>
                                            </td>
                                            <td>
                                                <button
                                                    className="btn btn-md rounded-circle bg-light border mt-4"
                                                    onClick={() => removeFromCart(item._id)}
                                                >
                                                    <i className="fa fa-times text-danger"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <div className="row g-4 justify-content-end">
                                <div className="col-8"></div>
                                <div className="col-sm-8 col-md-7 col-lg-6 col-xl-4">
                                    <div className="bg-light rounded">
                                        <div className="p-4">
                                            <h1 className="display-6 mb-4">Cart <span className="fw-normal">Total</span></h1>
                                            <div className="d-flex justify-content-between mb-4">
                                                <h5 className="mb-0 me-4">Subtotal:</h5>
                                                <p className="mb-0">${getCartTotal().toFixed(2)}</p>
                                            </div>
                                            <div className="d-flex justify-content-between">
                                                <h5 className="mb-0 me-4">Shipping</h5>
                                                <div className="">
                                                    <p className="mb-0">Flat rate: $0.00</p>
                                                </div>
                                            </div>
                                            <p className="mb-0 text-end">Shipping to Ukraine.</p>
                                        </div>
                                        <div className="py-4 mb-4 border-top border-bottom d-flex justify-content-between">
                                            <h5 className="mb-0 ps-4 me-4">Total</h5>
                                            <p className="mb-0 pe-4">${getCartTotal().toFixed(2)}</p>
                                        </div>
                                        <Link
                                            to="/checkout"
                                            className="btn border-secondary rounded-pill px-4 py-3 text-primary text-uppercase mb-4 ms-4"
                                        >
                                            Proceed Checkout
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-5">
                            <h2>Your cart is empty.</h2>
                            <Link to="/shop" className="btn btn-primary rounded-pill py-3 px-5 mt-3">Go to Shop</Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Cart;
