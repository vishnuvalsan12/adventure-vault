import { Globe, Github, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={footerStyle}>
      <div style={footerContent}>
        <div style={brandSection}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Globe color="var(--sky-blue)" size={24} />
            <h3 style={{ margin: 0, letterSpacing: '2px' }}>VOYAGO</h3>
          </div>
          <p style={footerTagline}>Elevating your journey beyond horizons.</p>
        </div>
        
        <div style={socialSection}>
          <Github style={iconStyle} />
          <Instagram style={iconStyle} />
          <Twitter style={iconStyle} />
        </div>
      </div>
      <div style={copyright}>© 2026 Voyago. Designed for Explorers.</div>
    </footer>
  );
}

const footerStyle = {
  marginTop: '50px', padding: '40px 20px',
  background: 'linear-gradient(to top, rgba(0, 180, 216, 0.1), transparent)',
  borderTop: '1px solid rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)'
};
const footerContent = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' };
const footerTagline = { fontSize: '0.8rem', opacity: 0.5, marginTop: '10px' };
const iconStyle = { cursor: 'pointer', opacity: 0.7, transition: '0.3s' };
const copyright = { textAlign: 'center', fontSize: '0.7rem', opacity: 0.3, marginTop: '30px' };