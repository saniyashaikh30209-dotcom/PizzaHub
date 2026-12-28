import { useState } from 'react';
import './Login.css';

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `https://pizzahub-1-txdn.onrender.com/api/users/${isRegister ? 'register' : 'login'}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            ...(isRegister && { name }),
            email,
            password
          })
        }
      );

      const data = await response.json();
      console.log("LOGIN USER:", data.user);
console.log("LOGIN ROLE:", data.user?.role);

      if (!response.ok || !data.success) {
        alert(data.message || 'Something went wrong!');
        return;
      }

      if (!isRegister && data.user) {
        localStorage.setItem('userId', data.user.id);
        localStorage.setItem('userName', data.user.name);
        localStorage.setItem('token', data.token);
        localStorage.setItem('userRole', data.user.role);
      }

      alert(data.message);

      if (isRegister) {
        setIsRegister(false);
      }

    } catch (error) {
      console.error(error);
      alert('Backend connection failed! Check your server.');
    }
  };

  return (
    <section className="login-section" id="login">
      <div className="login-box">
        <h2>🍕 PizzaHub</h2>

        <h3>{isRegister ? 'Create Account' : 'Welcome Back!'}</h3>

        <p>
          {isRegister
            ? 'Register to order your favourite pizza.'
            : 'Login to continue ordering delicious pizza.'}
        </p>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            {isRegister ? 'Register' : 'Login'}
          </button>
        </form>

        <p className="switch-text">
          {isRegister
            ? 'Already have an account?'
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </div>
    </section>
  );
}

export default Login;