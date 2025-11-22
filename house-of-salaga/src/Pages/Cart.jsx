import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "../components/Cart.module.css"; // <-- correct path

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Floral Dress",
      price: 59.99,
      quantity: 1,
      image: "https://picsum.photos/seed/dress1/100/120",
      color: "Blue",
      size: "M",
    },
    {
      id: 2,
      name: "Evening Gown",
      price: 129.99,
      quantity: 1,
      image: "https://picsum.photos/seed/dress2/100/120",
      color: "Black",
      size: "S",
    },
  ]);

  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [notification, setNotification] = useState({ show: false, message: "", type: "" });

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 9.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax - discount;

  const updateQuantity = (id, qty) => {
    if (qty < 1 || qty > 10) return;
    setCartItems(cartItems.map(item => (item.id === id ? { ...item, quantity: qty } : item)));
  };

  const removeItem = id => setCartItems(cartItems.filter(item => item.id !== id));

  const handleApplyPromo = () => {
    if (promoCode === "DRESS20") {
      setDiscount(subtotal * 0.2);
      showNotification("Promo code applied successfully!", "success");
    } else {
      showNotification("Invalid promo code", "error");
    }
  };

  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: "", type: "" }), 3000);
  };

  if (cartItems.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <h2>Your cart is empty</h2>
        <p>Add some products to get started.</p>
        <Link to="/" className={styles.emptyCartBtn}>Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Shopping Cart</h1>

      <table className={styles.cartTable}>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map(item => (
            <tr key={item.id}>
              <td>
                <div className={styles.productInfo} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <img src={item.image} alt={item.name} width={80} />
                  <div>
                    <p>{item.name}</p>
                    <p>Color: {item.color}</p>
                    <p>Size: {item.size}</p>
                  </div>
                </div>
              </td>
              <td>${item.price.toFixed(2)}</td>
              <td>
                <div className={styles.quantitySelector}>
                  <button className={styles.quantityBtn} onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                  <button className={styles.quantityBtn} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
              </td>
              <td>${(item.price * item.quantity).toFixed(2)}</td>
              <td>
                <button className={styles.removeBtn} onClick={() => removeItem(item.id)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.summary}>
        <div className={styles.summaryRow}>
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className={styles.summaryRow}>
          <span>Shipping</span>
          <span>${shipping.toFixed(2)}</span>
        </div>
        <div className={styles.summaryRow}>
          <span>Tax</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        {discount > 0 && (
          <div className={styles.summaryRow}>
            <span>Discount</span>
            <span style={{ color: "green" }}>-${discount.toFixed(2)}</span>
          </div>
        )}
        <div className={`${styles.summaryRow} ${styles.totalAmount}`}>
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <input className={styles.promoInput} value={promoCode} onChange={e => setPromoCode(e.target.value)} placeholder="Promo code" disabled={discount>0} />
        <button className={styles.promoBtn} onClick={handleApplyPromo} disabled={discount>0}>{discount>0?"Applied":"Apply"}</button>

        <Link to="/Checkout"><button className={styles.checkoutBtn}>Proceed to Checkout</button></Link>
      </div>

      {notification.show && (
        <div className={`${styles.notification} ${styles.show} ${styles[notification.type]}`}>
          {notification.message}
        </div>
      )}
    </div>
  );
};

export default Cart;
