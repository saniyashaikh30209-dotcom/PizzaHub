import { useState } from 'react';
import './CustomPizza.css';

function CustomPizza({ onAddToCart }) {
  function CustomPizza() {
    const [base, setBase] = useState('Regular');
    const [sauce, setSauce] = useState('Tomato');
    const [cheese, setCheese] = useState('Mozzarella');
    const [vegetables, setVegetables] = useState([]);

    const prices = {
      base: { Regular: 100, Thin: 120, Cheese: 150 },
      sauce: { Tomato: 20, Barbecue: 30, Pesto: 40 },
      cheese: { Mozzarella: 50, Cheddar: 60, None: 0 },
      vegetables: { Onion: 15, Capsicum: 15, Tomato: 15, Corn: 20 }
    };

    const toggleVegetable = (item) => {
      setVegetables((old) =>
        old.includes(item)
          ? old.filter((v) => v !== item)
          : [...old, item]
      );
    };

    const total =
      prices.base[base] +
      prices.sauce[sauce] +
      prices.cheese[cheese] +
      vegetables.reduce((sum, item) => sum + prices.vegetables[item], 0);

    return (
      <section className="custom-pizza">
        <h2>🍕 Build Your Own Pizza</h2>

        <label>Choose Pizza Base</label>
        <select value={base} onChange={(e) => setBase(e.target.value)}>
          <option>Regular</option>
          <option>Thin</option>
          <option>Cheese</option>
        </select>

        <label>Choose Sauce</label>
        <select value={sauce} onChange={(e) => setSauce(e.target.value)}>
          <option>Tomato</option>
          <option>Barbecue</option>
          <option>Pesto</option>
        </select>

        <label>Choose Cheese</label>
        <select value={cheese} onChange={(e) => setCheese(e.target.value)}>
          <option>Mozzarella</option>
          <option>Cheddar</option>
          <option>None</option>
        </select>

        <label>Choose Vegetables</label>
        {Object.keys(prices.vegetables).map((item) => (
          <div key={item}>
            <input
              type="checkbox"
              checked={vegetables.includes(item)}
              onChange={() => toggleVegetable(item)}
            />
            {item}
          </div>
        ))}

        <h3>Total Price: ₹{total}</h3>
        <button
          onClick={() => onAddToCart({
            name: 'Custom Pizza',
            base,
            sauce,
            cheese,
            vegetables,
            price: total
          })}
        >

        </button>
      </section>
    );
  }
}

export default CustomPizza;