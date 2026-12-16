import React from 'react';

function Cart({ cart, onRemove, onCheckout }) {
  const totalAmount = cart.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0
  );

  return (
    <div className="cart-page">
      <h1>🛒 Your Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <h3>{item.name}</h3>
              <p>Price: ₹{item.price}</p>

              <button onClick={() => onRemove(index)}>
                Remove
              </button>
            </div>
          ))}

          <h2>Total Amount: ₹{totalAmount}</h2>
         <button onClick={onCheckout}>
  Proceed to Checkout
</button>
        </>
      )}
    </div>
  );
}

export default Cart;