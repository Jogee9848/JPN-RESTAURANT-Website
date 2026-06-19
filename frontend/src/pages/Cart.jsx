import { useCart } from '../context/CartContext';
import { useState } from 'react';
import axios from 'axios';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, getCartTotal } = useCart();
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setStatus({ type: 'loading', message: 'Placing order...' });

    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    // Simulate user details if not fully logged in for demo purposes
    const orderData = {
      customerName: user.name || 'Guest User',
      customerEmail: 'guest@example.com',
      totalAmount: getCartTotal(),
      orderItems: cart.map(item => ({
        menuItem: { id: item.id },
        quantity: item.quantity,
        priceAtTimeOfOrder: item.price
      }))
    };

    try {
      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/api/orders`, orderData, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      setStatus({ type: 'success', message: 'Order placed successfully!' });
      clearCart();
    } catch (error) {
      console.error('Checkout error:', error);
      setStatus({ type: 'error', message: 'Failed to place order.' });
    }
  };

  return (
    <div className="container page-section" style={{ maxWidth: '800px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Your Cart</h2>
      
      {status.message && (
        <div style={{ 
          padding: '1rem', marginBottom: '2rem', borderRadius: '8px', textAlign: 'center',
          backgroundColor: status.type === 'success' ? 'rgba(34, 197, 94, 0.2)' : 
                           status.type === 'error' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(59, 130, 246, 0.2)',
          color: status.type === 'success' ? '#4ade80' : 
                 status.type === 'error' ? '#f87171' : '#60a5fa'
        }}>
          {status.message}
        </div>
      )}

      {cart.length === 0 && status.type !== 'success' ? (
        <div className="glass-panel" style={{ textAlign: 'center' }}>
          <p>Your cart is empty. Add some delicious items from the menu!</p>
        </div>
      ) : cart.length > 0 ? (
        <div className="glass-panel">
          {cart.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--surface-border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{item.name}</h3>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>${item.price.toFixed(2)}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '8px' }}>
                  <button onClick={() => updateQuantity(item.id, -1)} style={{ background: 'transparent', border: 'none', color: 'white', padding: '0.5rem 1rem', cursor: 'pointer' }}>-</button>
                  <span style={{ padding: '0 0.5rem' }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} style={{ background: 'transparent', border: 'none', color: 'white', padding: '0.5rem 1rem', cursor: 'pointer' }}>+</button>
                </div>
                <button onClick={() => removeFromCart(item.id)} style={{ background: 'transparent', border: 'none', color: 'var(--primary-color)', cursor: 'pointer', fontSize: '1.5rem' }}>×</button>
              </div>
            </div>
          ))}
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', paddingTop: '1rem', borderTop: '2px solid var(--surface-border)' }}>
            <h3 style={{ margin: 0 }}>Total:</h3>
            <h3 style={{ margin: 0, color: 'var(--primary-color)' }}>${getCartTotal().toFixed(2)}</h3>
          </div>
          
          <button onClick={handleCheckout} className="btn-primary" style={{ width: '100%', marginTop: '2rem' }} disabled={status.type === 'loading'}>
            {status.type === 'loading' ? 'Processing...' : 'Proceed to Checkout'}
          </button>
        </div>
      ) : null}
    </div>
  );
};

export default Cart;
