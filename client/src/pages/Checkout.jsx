import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Checkout = () => {
    const { cartItems, getCartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [billingDetails, setBillingDetails] = useState({
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        country: '',
        postcode: '',
        mobile: '',
        email: '',
        orderNotes: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setBillingDetails(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const orderData = {
            orderItems: cartItems.map(item => ({
                name: item.name,
                qty: item.quantity,
                image: item.image,
                price: item.price,
                product: item._id
            })),
            shippingAddress: billingDetails,
            totalPrice: getCartTotal(),
            paymentMethod: 'Cash on Delivery'
        };

        try {
            const response = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(orderData)
            });

            if (response.ok) {
                const data = await response.json();
                console.log('Order created:', data);
                clearCart();
                alert('Order placed successfully!');
                navigate('/');
            } else {
                const errorData = await response.json();
                setError(errorData.message || 'Something went wrong');
            }
        } catch (err) {
            setError('Failed to connect to server');
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="container-fluid py-5 text-center">
                <div className="container py-5">
                    <h1 className="display-4">Your cart is empty</h1>
                    <Link to="/shop" className="btn btn-primary rounded-pill py-3 px-5 mt-4">Go to Shop</Link>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6 wow fadeInUp" data-wow-delay="0.1s">Checkout</h1>
                <ol className="breadcrumb justify-content-center mb-0 wow fadeInUp" data-wow-delay="0.3s">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                    <li className="breadcrumb-item active text-white">Checkout</li>
                </ol>
            </div>

            <div className="container-fluid py-5">
                <div className="container py-5">
                    <h1 className="mb-4">Billing details</h1>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handlePlaceOrder}>
                        <div className="row g-5">
                            <div className="col-md-12 col-lg-6 col-xl-7">
                                <div className="row">
                                    <div className="col-md-12 col-lg-6">
                                        <div className="form-item w-100">
                                            <label className="form-label my-3">First Name<sup>*</sup></label>
                                            <input type="text" name="firstName" required value={billingDetails.firstName} onChange={handleInputChange} className="form-control" />
                                        </div>
                                    </div>
                                    <div className="col-md-12 col-lg-6">
                                        <div className="form-item w-100">
                                            <label className="form-label my-3">Last Name<sup>*</sup></label>
                                            <input type="text" name="lastName" required value={billingDetails.lastName} onChange={handleInputChange} className="form-control" />
                                        </div>
                                    </div>
                                </div>
                                <div className="form-item">
                                    <label className="form-label my-3">Address <sup>*</sup></label>
                                    <input type="text" name="address" required value={billingDetails.address} onChange={handleInputChange} className="form-control" placeholder="House Number Street Name" />
                                </div>
                                <div className="form-item">
                                    <label className="form-label my-3">Town/City<sup>*</sup></label>
                                    <input type="text" name="city" required value={billingDetails.city} onChange={handleInputChange} className="form-control" />
                                </div>
                                <div className="form-item">
                                    <label className="form-label my-3">Country<sup>*</sup></label>
                                    <input type="text" name="country" required value={billingDetails.country} onChange={handleInputChange} className="form-control" />
                                </div>
                                <div className="form-item">
                                    <label className="form-label my-3">Postcode/Zip<sup>*</sup></label>
                                    <input type="text" name="postcode" required value={billingDetails.postcode} onChange={handleInputChange} className="form-control" />
                                </div>
                                <div className="form-item">
                                    <label className="form-label my-3">Mobile<sup>*</sup></label>
                                    <input type="tel" name="mobile" required value={billingDetails.mobile} onChange={handleInputChange} className="form-control" />
                                </div>
                                <div className="form-item">
                                    <label className="form-label my-3">Email Address<sup>*</sup></label>
                                    <input type="email" name="email" required value={billingDetails.email} onChange={handleInputChange} className="form-control" />
                                </div>
                                <div className="form-item mt-3">
                                    <textarea name="orderNotes" value={billingDetails.orderNotes} onChange={handleInputChange} className="form-control" spellCheck="false" cols="30" rows="11" placeholder="Order Notes (Optional)"></textarea>
                                </div>
                            </div>
                            <div className="col-md-12 col-lg-6 col-xl-5">
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th scope="col">Products</th>
                                                <th scope="col">Name</th>
                                                <th scope="col">Price</th>
                                                <th scope="col">Quantity</th>
                                                <th scope="col">Total</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {cartItems.map((item) => (
                                                <tr key={item._id}>
                                                    <th scope="row">
                                                        <div className="d-flex align-items-center mt-2">
                                                            <img src={item.image} className="img-fluid rounded-circle" style={{ width: '90px', height: '90px' }} alt="" />
                                                        </div>
                                                    </th>
                                                    <td className="py-5">{item.name}</td>
                                                    <td className="py-5">${item.price.toFixed(2)}</td>
                                                    <td className="py-5">{item.quantity}</td>
                                                    <td className="py-5">${(item.price * item.quantity).toFixed(2)}</td>
                                                </tr>
                                            ))}
                                            <tr>
                                                <th scope="row"></th>
                                                <td className="py-5"></td>
                                                <td className="py-5"></td>
                                                <td className="py-5"><p className="mb-0 text-dark py-3">Subtotal</p></td>
                                                <td className="py-5">
                                                    <div className="py-3 border-bottom border-top">
                                                        <p className="mb-0 text-dark">${getCartTotal().toFixed(2)}</p>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <th scope="row"></th>
                                                <td className="py-5"><p className="mb-0 text-dark py-4">Shipping</p></td>
                                                <td colSpan="3" className="py-5">
                                                    <div className="form-check text-start">
                                                        <input type="checkbox" className="form-check-input bg-primary border-0" id="Shipping-1" name="Shipping-1" value="Shipping" defaultChecked />
                                                        <label className="form-check-label" htmlFor="Shipping-1">Free Shipping</label>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <th scope="row"></th>
                                                <td className="py-5"><p className="mb-0 text-dark text-uppercase py-3">TOTAL</p></td>
                                                <td className="py-5"></td>
                                                <td className="py-5"></td>
                                                <td className="py-5">
                                                    <div className="py-3 border-bottom border-top">
                                                        <p className="mb-0 text-dark">${getCartTotal().toFixed(2)}</p>
                                                    </div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div className="row g-4 text-center align-items-center justify-content-center border-bottom py-3">
                                    <div className="col-12">
                                        <div className="form-check text-start my-3">
                                            <input type="checkbox" className="form-check-input bg-primary border-0" id="COD" name="payment" value="COD" defaultChecked />
                                            <label className="form-check-label" htmlFor="COD">Cash on Delivery</label>
                                        </div>
                                    </div>
                                </div>
                                <div className="row g-4 text-center align-items-center justify-content-center pt-4">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="btn border-secondary py-3 px-4 text-uppercase w-100 text-primary"
                                    >
                                        {loading ? 'Processing...' : 'Place Order'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default Checkout;
