function OrderConfirmation({ order, onContinue }) {
  return (
    <div style={{
      maxWidth: '500px',
      margin: '40px auto',
      padding: '30px',
      background: '#fff',
      borderRadius: '18px',
      boxShadow: '0 5px 25px rgba(0,0,0,0.1)',
      textAlign: 'center'
    }}>
      <div style={{ fontSize: '60px' }}>✅</div>

      <h1 style={{ color: '#2e9d50' }}>
        Order Placed Successfully!
      </h1>

      <p>Thank you for ordering from PizzaHub! 🍕</p>

      <hr />

      <h3>Order Details</h3>

      <p><b>Order ID:</b> {order?._id || 'Not available'}</p>
      <p><b>Name:</b> {order?.name || 'Customer'}</p>
      <p><b>Phone:</b> {order?.phone || 'Not available'}</p>
      <p><b>Address:</b> {order?.address || 'Not available'}</p>
      <p><b>Total Amount:</b> ₹{order?.totalAmount || 0}</p>
      <p><b>Payment:</b> {order?.paymentMethod || 'COD'}</p>
      <p><b>Status:</b> {order?.status || 'Pending'}</p>

      <button
        onClick={onContinue}
        style={{
          width: '100%',
          padding: '14px',
          marginTop: '20px',
          background: '#e63920',
          color: 'white',
          border: 'none',
          borderRadius: '10px',
          fontSize: '16px',
          cursor: 'pointer'
        }}
      >
        Continue Shopping
      </button>
    </div>
  );
}

export default OrderConfirmation;