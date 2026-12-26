import AdminOrders from './AdminOrders';
import MyOrders from './MyOrders';
import Checkout from './Checkout';
import Cart from './Cart';
import CustomPizza from './CustomPizza';
import Login from './Login';
import OrderConfirmation from './OrderConfirmation';
import { useState } from 'react';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [confirmationOrder, setConfirmationOrder] = useState(null);

  const userId = localStorage.getItem('userId');

  // Logout Function
  const handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');

    alert('Logged out successfully!');
    window.location.reload();
  };

  // Place Order
  const handlePlaceOrder = async (order) => {
    try {
      const response = await fetch(
        "http://https://pizzahub-1-txdn.onrender.com/api/orders/place",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            userId,
            name: order.name,
            phone: order.phone,
            address: order.address,
            paymentMethod: order.paymentMethod
          })
        }
      );

      const data = await response.json();

      if (data.success) {
        const savedOrder = data.order || data.savedOrder || {};

        setConfirmationOrder({
          ...order,
          ...savedOrder,
          _id: savedOrder._id || data.orderId || data._id,
          status: savedOrder.status || 'Pending'
        });

        setCart([]);
        setShowCheckout(false);
        setShowCart(false);
        setShowOrders(false);
        setShowAdmin(false);
        setShowConfirmation(true);

      } else {
        alert(data.message || "Order could not be placed!");
      }

    } catch (error) {
      console.error("Order Error:", error);
      alert("Unable to place order. Please try again.");
    }
  };

  // Add To Cart
  const addToCart = async (item) => {
    if (!userId) {
      alert("Please login first!");
      return;
    }

    try {
      const pizzaResponse = await fetch(
        "http://https://pizzahub-1-txdn.onrender.com/api/pizzas"
      );

      const pizzaData = await pizzaResponse.json();

      const pizza = pizzaData.pizzas.find(
        (p) => p.name === item.name
      );

      if (!pizza) {
        alert("Pizza not found!");
        return;
      }

      const response = await fetch(
        "http://https://pizzahub-1-txdn.onrender.com/api/cart/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            userId,
            pizzaId: pizza._id,
            quantity: 1
          })
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        alert(data.message || "Could not add pizza!");
        return;
      }

      setCart((previousCart) => [...previousCart, item]);
      alert("Pizza added to cart successfully!");

    } catch (error) {
      console.error(error);
      alert("Backend connection failed!");
    }
  };

  // Remove From Cart
  const removeFromCart = (index) => {
    setCart((previousCart) =>
      previousCart.filter((item, i) => i !== index)
    );
  };

  // Continue Shopping
  const handleContinueShopping = () => {
    setShowConfirmation(false);
    setShowCart(false);
    setShowCheckout(false);
    setShowOrders(false);
    setShowAdmin(false);
  };

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">

        <h2>🍕 PizzaHub</h2>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>

          <button onClick={() => {
            setShowOrders(!showOrders);
            setShowAdmin(false);
            setShowCart(false);
            setShowCheckout(false);
            setShowConfirmation(false);
          }}>
            My Orders
          </button>

          <button onClick={() => {
            setShowAdmin(!showAdmin);
            setShowOrders(false);
            setShowCart(false);
            setShowCheckout(false);
            setShowConfirmation(false);
          }}>
            Admin Panel
          </button>

          <button onClick={handleLogout}>
            Logout
          </button>
        </div>

        <button
          className="cart"
          onClick={() => {
            setShowCart(!showCart);
            setShowOrders(false);
            setShowAdmin(false);
            setShowCheckout(false);
            setShowConfirmation(false);
          }}
        >
          🛒 Cart ({cart.length})
        </button>

      </nav>

      {/* Order Confirmation */}
      {showConfirmation && (
        <OrderConfirmation
          order={confirmationOrder}
          onContinue={handleContinueShopping}
        />
      )}

      {/* My Orders */}
      {showOrders && <MyOrders />}

      {/* Admin Orders */}
      {showAdmin && <AdminOrders />}

      {/* Cart */}
      {showCart && (
        <Cart
          cart={cart}
          onRemove={removeFromCart}
          onCheckout={() => {
            setShowCart(false);
            setShowCheckout(true);
          }}
        />
      )}

      {/* Checkout */}
      {showCheckout && (
        <Checkout
          cart={cart}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">
          <h1>Delicious Pizza, Delivered Fresh!</h1>

          <p>
            Enjoy the taste of happiness with our fresh
            and delicious pizzas.
          </p>

          <a href="#menu" className="order-btn">
            Order Now
          </a>
        </div>

      </section>

      {/* Menu Section */}
      <section className="menu" id="menu">

        <h2>Our Popular Pizzas</h2>

        <div className="pizza-container">

          <div className="pizza-card">
            <div className="pizza-image">🍕</div>
            <h3>Margherita Pizza</h3>
            <p>Classic cheese and tomato pizza.</p>
            <h3>₹199</h3>

            <button onClick={() =>
              addToCart({
                name: 'Margherita Pizza',
                price: 199
              })
            }>
              Add to Cart
            </button>
          </div>

          <div className="pizza-card">
            <div className="pizza-image">🍕</div>
            <h3>Farmhouse Pizza</h3>
            <p>Fresh vegetables and mozzarella.</p>
            <h3>₹299</h3>

            <button onClick={() =>
              addToCart({
                name: 'Farmhouse Pizza',
                price: 299
              })
            }>
              Add to Cart
            </button>
          </div>

          <div className="pizza-card">
            <div className="pizza-image">🍕</div>
            <h3>Paneer Pizza</h3>
            <p>Spicy paneer with delicious toppings.</p>
            <h3>₹349</h3>

            <button onClick={() =>
              addToCart({
                name: 'Paneer Pizza',
                price: 349
              })
            }>
              Add to Cart
            </button>
          </div>

        </div>
      </section>
{/* About Section */}
<section className="about" id="about">
  <h2>About PizzaHub 🍕</h2>

  <p>
    Welcome to PizzaHub! We serve delicious, fresh and
    tasty pizzas made with love.
  </p>

  <div className="about-container">
    <div className="about-card">
      <h3>🍅 Fresh Ingredients</h3>
      <p>We use fresh ingredients for every pizza.</p>
    </div>

    <div className="about-card">
      <h3>🧀 Quality & Taste</h3>
      <p>Enjoy amazing taste and delicious toppings.</p>
    </div>

    <div className="about-card">
      <h3>🚴 Fast Delivery</h3>
      <p>We deliver happiness right to your doorstep.</p>
    </div>
  </div>
</section>
      {/* Login */}
      <Login />

      {/* Footer */}
      <footer id="contact">
        <p>© 2026 PizzaHub. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;