import { useEffect, useState } from 'react';

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const userId = localStorage.getItem('userId');

  useEffect(() => {
    const fetchOrders = async () => {
      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `http://https://pizzahub-1-txdn.onrender.com/api/orders/my-orders/${userId}`
        );

        const data = await response.json();

        if (data.success) {
          setOrders(data.orders);
        } else {
          setError(data.message || 'Unable to load orders');
        }
      } catch (err) {
        setError('Backend connection failed!');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userId]);

  if (loading) {
    return <h2>Loading Orders...</h2>;
  }

  return (
    <div className="my-orders">
      <h2>🍕 My Orders</h2>

      {!userId ? (
        <p>Please login first!</p>
      ) : error ? (
        <p>{error}</p>
      ) : orders.length === 0 ? (
        <p>No previous orders found.</p>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order._id}>
            <h3>Order ID: {order._id}</h3>

            {order.items.map((item, index) => (
              <p key={index}>
                {item.pizza?.name || 'Pizza'} -
                Quantity: {item.quantity} -
                ₹{item.price}
              </p>
            ))}

            <h3>Total: ₹{order.totalAmount}</h3>
            <p>
  Order Status:
  <strong> {order.status || "Pending"}</strong>
</p>
            <p>Name: {order.name}</p>
            <p>Address: {order.address}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;
