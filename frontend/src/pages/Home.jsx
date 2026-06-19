import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container page-section">
      <div className="hero-section" style={{ textAlign: 'center', margin: '4rem 0' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1rem', background: 'linear-gradient(to right, #ff6b6b, #fca5a5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Experience Culinary Excellence
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Discover a world of flavors with our exquisitely crafted dishes. Book your table today and embark on a gastronomic journey.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/menu" className="btn-primary">Explore Menu</Link>
          <Link to="/reservations" className="btn-primary" style={{ backgroundColor: 'transparent', border: '1px solid var(--primary-color)' }}>Book a Table</Link>
        </div>
      </div>

      <div className="glass-panel" style={{ marginTop: '4rem' }}>
        <div className="grid md:grid-cols-3" style={{ textAlign: 'center' }}>
          <div>
            <h3 style={{ color: 'var(--primary-color)' }}>Fresh Ingredients</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Sourced daily from local farmers to ensure the highest quality.</p>
          </div>
          <div>
            <h3 style={{ color: 'var(--primary-color)' }}>Expert Chefs</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Masterfully crafted recipes by our team of award-winning chefs.</p>
          </div>
          <div>
            <h3 style={{ color: 'var(--primary-color)' }}>Cozy Ambience</h3>
            <p style={{ color: 'var(--text-secondary)' }}>A perfectly designed environment for memorable dining experiences.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
