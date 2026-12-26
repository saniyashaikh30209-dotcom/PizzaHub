import { useEffect, useState } from 'react';

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = 'https://pizzahub-1-txdn.onrender.com';

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');

      const response = await fetch(
        `${API_URL}/api/orders/all`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        alert(data.message || 'Admin access required. Please login again.');
        setOrders([]);
        return;
      }

      if (data.success) {
        setOrders(data.orders);
      } else {
        alert(data.message || 'Unable to fetch orders');
      }
    } catch (error) {
      console.error(error);
      alert('Backend connection failed!');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      const token = localStorage.getItem('token');

      const response = await fetch(
        `${API_URL}/api/orders/update-status/${orderId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        alert(data.message || 'Admin access required. Please login again.');
        return;
      }

      if (data.success) {
        alert('Order status updated!');
        fetchOrders();
      } else {
        alert(data.message || 'Update failed');
      }
    } catch (error) {
      console.error(error);
      alert('Backend connection failed!');
    }
  };

  if (loading) return <h2>Loading Orders...</h2>;

  return (
    <div className="admin-orders">
      <h2>🍕 Admin - All Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map(order => (
          <div className="order-card" key={order._id}>
            <h3>Order ID: {order._id}</h3>
            <p>Name: {order.name}</p>
            <p>Phone: {order.phone}</p>
            <p>Address: {order.address}</p>
            <p>Total: ₹{order.totalAmount}</p>
            <p>Current Status: {order.status || 'Pending'}</p>

            <label>Change Status: </label>
            <select
              value={order.status || 'Pending'}
              onChange={(e) => updateStatus(order._id, e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminOrders;