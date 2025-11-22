import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from '../components/Checkout.module.css';



const Checkout = ({ cartItems, clearCart }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    paymentMethod: 'card',
  });

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 9.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const orderData = {
        customer: formData,
        items: cartItems,
        total: total,
        paymentMethod: formData.paymentMethod
      };

      await axios.post('http://localhost:5000/api/orders', orderData);

      alert('Order placed successfully!');
      clearCart();
      navigate('/');
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className={styles.container}>
        <h2>Your cart is empty</h2>
        <Link to="/" className={styles.checkoutBtn}>Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.breadcrumb}>
        <Link to="/">Home</Link> &gt; <Link to="/cart">Cart</Link> &gt; <span className={styles.current}>Checkout</span>
      </div>

      <div className={styles.checkoutContainer}>
        <div className={styles.checkoutFormSection}>
          <h1 className={styles.sectionTitle}>Checkout</h1>
          <form onSubmit={handleSubmit}>
            <h2 className={styles.sectionTitle}>Shipping Information</h2>
            <div className={styles.formRow}>
              <div className={styles.formCol}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>First Name</label>
                  <input type="text" name="firstName" className={styles.formInput} required onChange={handleChange} />
                </div>
              </div>
              <div className={styles.formCol}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Last Name</label>
                  <input type="text" name="lastName" className={styles.formInput} required onChange={handleChange} />
                </div>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Email</label>
              <input type="email" name="email" className={styles.formInput} required onChange={handleChange} />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Address</label>
              <input type="text" name="address" className={styles.formInput} required onChange={handleChange} />
            </div>

            <div className={styles.formRow}>
              <div className={styles.formCol}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>City</label>
                  <input type="text" name="city" className={styles.formInput} required onChange={handleChange} />
                </div>
              </div>
              <div className={styles.formCol}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Zip Code</label>
                  <input type="text" name="zipCode" className={styles.formInput} required onChange={handleChange} />
                </div>
              </div>
            </div>

            <h2 className={styles.sectionTitle}>Payment Method</h2>
            <div className={styles.formGroup}>
              <label>
                <input type="radio" name="paymentMethod" value="card" checked={formData.paymentMethod === 'card'} onChange={handleChange} /> Credit/Debit Card
              </label>
              <label>
                <input type="radio" name="paymentMethod" value="cod" checked={formData.paymentMethod === 'cod'} onChange={handleChange} /> Cash on Delivery
              </label>
            </div>

            {formData.paymentMethod === 'card' && (
              <>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Card Number</label>
                  <input type="text" name="cardNumber" className={styles.formInput} required onChange={handleChange} />
                </div>
                <div className={styles.formRow}>
                  <div className={styles.formCol}>
                    <div className={styles.formGroup}>
                      <label className={styles.formLabel}>Expiry Date</label>
                      <input type="text" name="expiryDate" placeholder="MM/YY" className={styles.formInput} required onChange={handleChange} />
                    </div>
                  </div>
                  <div className={styles.formCol}>
                    <div className={styles.formGroup}>
                      <label className={styles.formLabel}>CVV</label>
                      <input type="text" name="cvv" className={styles.formInput} required onChange={handleChange} />
                    </div>
                  </div>
                </div>
              </>
            )}

            <button type="submit" className={styles.checkoutBtn}>Place Order</button>
          </form>
        </div>

        <div className={styles.summarySection}>
          <h2 className={styles.summaryTitle}>Order Summary</h2>
          {cartItems.map(item => (
            <div key={item.id} className={styles.summaryRow}>
              <span>{item.name} x {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className={`${styles.summaryRow} ${styles.total}`}>
            <span>Total</span>
            <span className={styles.totalAmount}>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
