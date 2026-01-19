import { ArrowRight, Compass, Camera, Map } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={heroContainer}>
      <div style={contentBox}>
        <div style={badge}>✨ YOUR DIGITAL TRAVEL JOURNAL</div>
        <h1 style={mainTitle}>Capture the World,<br /><span style={{ color: '#00b4d8' }}>One Memory</span> at a Time.</h1>
        <p style={subText}>The premium organizer for explorers. Track your trips, expenses, and favorite moments in one catchy interface.</p>
        <div style={buttonGroup}>
          <Link to="/trips" style={primaryBtn}>Get Started <ArrowRight size={20} /></Link>
        </div>
        <div style={featureGrid}>
          <div style={featureItem}><Compass color="#00b4d8" /> <span>Plan</span></div>
          <div style={featureItem}><Camera color="#00b4d8" /> <span>Capture</span></div>
          <div style={featureItem}><Map color="#00b4d8" /> <span>Relive</span></div>
        </div>
      </div>
    </div>
  );
}

const heroContainer = {
  height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80')`,
  backgroundSize: 'cover', backgroundPosition: 'center', color: 'white', textAlign: 'center'
};

const contentBox = { maxWidth: '800px', padding: '20px' };
const badge = { background: 'rgba(0, 180, 216, 0.15)', color: '#00b4d8', padding: '8px 20px', borderRadius: '50px', display: 'inline-block', fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '20px', border: '1px solid #00b4d8' };
const mainTitle = { fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: '800', marginBottom: '20px', lineHeight: '1.1' };
const subText = { fontSize: '1.2rem', opacity: 0.9, marginBottom: '40px' };
const buttonGroup = { display: 'flex', justifyContent: 'center', marginBottom: '50px' };
const primaryBtn = { background: '#00b4d8', color: 'white', padding: '15px 40px', borderRadius: '12px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', transition: '0.3s', boxShadow: '0 10px 20px rgba(0,180,216,0.3)' };
const featureGrid = { display: 'flex', gap: '40px', justifyContent: 'center', opacity: 0.8 };
const featureItem = { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.1rem' };