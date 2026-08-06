import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
  const { user, profile, signOut, theme, toggleTheme } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  
  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 50);
    }
    setIsOpen(false);
  };
  
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    if (window.location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };
  
  const handleLogout = async () => {
    await signOut();
    navigate('/');
    setIsOpen(false);
  };

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      backgroundColor: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border-color)',
      padding: '1.25rem 0',
      transition: 'background-color var(--transition-normal), border-color var(--transition-normal)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo Section */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span className="brand-title" style={{
            fontSize: '2rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            fontFamily: "var(--font-serif)"
          }}>
            157
          </span>
          <span style={{
            color: 'var(--text-primary)',
            fontSize: '1.1rem',
            fontWeight: 400,
            letterSpacing: '0.25em',
            fontFamily: "var(--font-serif)"
          }}>
            TATTOO
          </span>
        </Link>

        {/* Desktop Menu */}
        <div style={{
          display: 'none',
          alignItems: 'center',
          gap: '2.5rem'
        }} className="desktop-nav-links">
          <Link to="/" onClick={handleHomeClick} style={{ color: 'var(--text-primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }} className="nav-link-hover">หน้าแรก</Link>
          <Link to="/portfolio" style={{ color: 'var(--text-primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }} className="nav-link-hover">ผลงานสัก</Link>
          <a href="/#artists" onClick={(e) => handleScroll(e, "artists")} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }} className="nav-link-hover">ช่างสัก</a>
          <a href="#contact" onClick={(e) => handleScroll(e, "contact")} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }} className="nav-link-hover">ติดต่อ</a>
        </div>

        {/* Right User Actions */}
        <div style={{
          display: 'none',
          alignItems: 'center',
          gap: '1.5rem'
        }} className="desktop-nav-links">
          {user ? (
            <>
              {profile?.role === 'artist' ? (
                <Link to="/backoffice" style={{ color: 'var(--text-primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'bold' }} className="nav-link-hover">หลังบ้านช่างสัก</Link>
              ) : (
                <>
                  <Link to="/booking" style={{ color: 'var(--text-primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'bold' }} className="nav-link-hover">จองคิวสัก</Link>
                  <Link to="/dashboard" style={{ color: 'var(--text-primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }} className="nav-link-hover">ประวัติการจอง</Link>
                </>
              )}
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  สวัสดี, {profile?.full_name?.split(' ')[0] || 'ลูกค้า'}
                </span>
                
                

                <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.45rem 1rem', fontSize: '0.75rem' }}>
                  <LogOut size={13} /> ออกระบบ
                </button>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginLeft: '0.5rem' }}>
              

              <Link to="/login" className="btn btn-outline" style={{ padding: '0.45rem 1.25rem', fontSize: '0.75rem' }}>
                เข้าสู่ระบบ
              </Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '0.45rem 1.25rem', fontSize: '0.75rem' }}>
                สมัครสมาชิก
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger & Theme Switch */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }} className="mobile-only-actions">
          

          <button onClick={toggleMenu} style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            display: 'block'
          }} className="hamburger-btn">
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          top: '67px',
          left: 0,
          width: '100%',
          height: 'calc(100vh - 67px)',
          backgroundColor: 'var(--bg-primary)',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2.5rem',
          padding: '4rem 0',
          zIndex: 999
        }}>
          <Link to="/" onClick={handleHomeClick} style={{ fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>หน้าแรก</Link>
          <Link to="/portfolio" onClick={toggleMenu} style={{ fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>ผลงานสัก</Link>
          <a href="/#artists" onClick={(e) => handleScroll(e, "artists")} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>ช่างสัก</a>
          <a href="#contact" onClick={(e) => handleScroll(e, "contact")} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>ติดต่อ</a>
          
          {user ? (
            <>
              {profile?.role === 'artist' ? (
                <Link to="/backoffice" onClick={toggleMenu} style={{ fontSize: '1.1rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>หลังบ้านช่างสัก</Link>
              ) : (
                <>
                  <Link to="/booking" onClick={toggleMenu} style={{ fontSize: '1.1rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>จองคิวสัก</Link>
                  <Link to="/dashboard" onClick={toggleMenu} style={{ fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>ประวัติการจอง</Link>
                </>
              )}
              
              <div style={{
                borderTop: '1px solid var(--border-color)',
                width: '80%',
                textAlign: 'center',
                paddingTop: '2.5rem',
                marginTop: '1rem'
              }}>
                <p style={{ marginBottom: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  ผู้ใช้: {profile?.full_name || 'ลูกค้า'}
                </p>
                <button onClick={handleLogout} className="btn btn-outline" style={{ width: '100%', padding: '0.75rem' }}>
                  <LogOut size={16} /> ออกจากระบบ
                </button>
              </div>
            </>
          ) : (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              width: '80%',
              marginTop: '1rem'
            }}>
              <Link to="/login" onClick={toggleMenu} className="btn btn-outline" style={{ width: '100%', padding: '0.75rem' }}>
                เข้าสู่ระบบ
              </Link>
              <Link to="/register" onClick={toggleMenu} className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>
                สมัครสมาชิก
              </Link>
            </div>
          )}
        </div>
      )}



      {/* RWD CSS styles in React component style (safe & isolated) */}
      <style>{`
        @media (min-width: 769px) {
          .desktop-nav-links {
            display: flex !important;
          }
          .hamburger-btn, .mobile-only-actions {
            display: none !important;
          }
        }
        .nav-link-hover {
          position: relative;
        }
        .nav-link-hover::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -4px;
          left: 0;
          background-color: var(--text-primary);
          transition: var(--transition-normal);
        }
        .nav-link-hover:hover::after {
          width: 100%;
        }
      `}</style>
    </nav>
  );
};
