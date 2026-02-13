import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-around', padding: '1rem', background: '#222', color: '#fff' }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>MyStore</Link>
      <Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>
        🛒 Cart ({totalItems})
      </Link>
    </nav>
  );
}