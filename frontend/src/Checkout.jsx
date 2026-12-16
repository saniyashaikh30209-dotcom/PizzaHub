import React, { useState } from 'react';
import './Checkout.css';

function Checkout({ cart, onPlaceOrder }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');

  const totalAmount = cart.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    onPlaceOrder({
      name,
      phone,
      address,
      items: cart,
      totalAmount,
      paymentMethod
    });
  };

  return (
    <div className="checkout-container">
      <h1>🍕 Checkout</h1>

      <h2>Order Summary</h2>

      {cart.map((item, index) => (
        <p key={index}>
          {item.name} - ₹{item.price}
        </p>
      ))}

      <h2>Total: ₹{totalAmount}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <textarea
          placeholder="Delivery Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <div className="payment-section">
          <h2>Select Payment Method</h2>

          <label className="payment-option">
            <input
              type="radio"
              name="payment"
              value="COD"
              checked={paymentMethod === 'COD'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Cash on Delivery
          </label>

          <label className="payment-option">
            <input
              type="radio"
              name="payment"
              value="Online"
              disabled
            />
            Online Payment
            <span className="coming-soon"> (Coming Soon)</span>
          </label>
        </div>

        <button type="submit">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Checkout;