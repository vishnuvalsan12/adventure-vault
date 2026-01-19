import { Link } from 'react-router-dom';
import { Globe } from 'lucide-react';
export default function Navbar() {
  return (
    <nav style={{ 
      background: 'var(--royal-blue)', 
      padding: '20px 50px', 
      display: 'flex', 
      justifyContent: 'space-between',
      borderBottom: '2px solid var(--sky-blue)' 
    }}>
     <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
  <Globe color="var(--sky-blue)" size={28} />
  <h2 style={{ color: 'var(--sky-blue)', margin: 0 }}>Voyago</h2>
</div>
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
      </div>
    </nav>
  );
}