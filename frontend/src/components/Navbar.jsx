import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cart } = useCart();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="glass-nav" style={{ padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div className="logo" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
        <Link to="/" className="logo-link" style={{ color: 'inherit', textDecoration: 'none' }}>JPN Restaurant</Link>
      </div>
      <div className="nav-links" style={{ display: 'flex', gap: '2rem' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Home</Link>
        <Link to="/menu" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Menu</Link>
        <Link to="/reservations" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Reservations</Link>
      </div>
      <div className="nav-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Link to="/cart" style={{ color: 'white', textDecoration: 'none', fontWeight: '500', position: 'relative' }}>
          Cart
          {totalItems > 0 && (
            <span style={{ position: 'absolute', top: '-8px', right: '-12px', background: 'var(--primary-color)', color: 'white', borderRadius: '50%', padding: '0.1rem 0.4rem', fontSize: '0.7rem' }}>
              {totalItems}
            </span>
          )}
        </Link>
        {token ? (
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Hi, {user.name}</span>
            <button onClick={handleLogout} className="btn-primary" style={{ padding: '0.5rem 1rem' }}>Logout</button>
          </div>
        ) : (
          <Link to="/login" className="btn-primary" style={{ padding: '0.5rem 1rem' }}>Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
