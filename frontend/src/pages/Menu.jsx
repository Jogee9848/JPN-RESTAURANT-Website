import { useState, useEffect } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/api/menu`);
        setMenuItems(response.data);
      } catch (error) {
        console.error('Error fetching menu:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  return (
    <div className="container page-section">
      <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Our Exquisite Menu</h2>
      
      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading culinary delights...</p>
      ) : menuItems.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center' }}>
          <p>The menu is currently being updated by our chefs. Please check back later.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-3">
          {menuItems.map(item => (
            <div key={item.id} className="glass-panel menu-card" style={{ padding: '0', overflow: 'hidden' }}>
              {item.imageUrl ? (
                <img src={item.imageUrl} alt={item.name} className="menu-image" />
              ) : (
                <div className="menu-image" style={{ background: 'var(--surface-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>No Image</span>
                </div>
              )}
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{item.name}</h3>
                  <span style={{ color: 'var(--primary-color)', fontWeight: 'bold', fontSize: '1.25rem' }}>${item.price.toFixed(2)}</span>
                </div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>{item.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem', background: 'rgba(255, 107, 107, 0.1)', color: 'var(--primary-color)', borderRadius: '999px' }}>
                    {item.category}
                  </span>
                  <button onClick={() => addToCart(item)} className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Menu;
