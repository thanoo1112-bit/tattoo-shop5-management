import React from 'react';
import { Phone, Mail, MapPin, Clock, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" style={{
      backgroundColor: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)',
      color: 'var(--text-secondary)',
      padding: '4.5rem 0 2.5rem 0',
      fontSize: '0.85rem',
      transition: 'background-color var(--transition-normal), border-color var(--transition-normal)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '3rem',
          marginBottom: '4rem'
        }}>
          {/* Logo & About */}
          <div>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1.25rem', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span className="brand-title" style={{ fontSize: '1.7rem', fontWeight: 700 }}>157</span> 
              <span style={{ fontSize: '0.95rem', fontWeight: 300, letterSpacing: '0.2em' }}>TATTOO</span>
            </h3>
            <p style={{ lineHeight: '1.75', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontWeight: 300 }}>
              จุดหมายของคนรักรอยสักในเชียงราย ให้บริการสักลายครอบคลุมทุกสไตล์ ไม่ว่าจะเป็น Chicano, งานถมดำ Blackwork, หรืองานญี่ปุ่น Japan Style รังสรรค์โดยทีมช่างมากประสบการณ์ พร้อมดูแลคุณอย่างมืออาชีพ
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontWeight: 500 }}>
              <ShieldCheck size={18} />
              <span>มาตรฐานความสะอาด ปลอดโรค 100%</span>
            </div>
          </div>

          {/* Opening & Rules */}
          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
              เวลาทำการ & กฎของร้าน
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <Clock size={16} style={{ color: 'var(--text-primary)', flexShrink: 0 }} />
                <span style={{ fontWeight: 300 }}>เปิดให้บริการ 10.00 - 23.30 น.</span>
              </li>
              <li style={{ 
                borderLeft: '2px solid var(--text-primary)', 
                paddingLeft: '0.8rem', 
                marginTop: '0.5rem',
                fontSize: '0.8rem',
                lineHeight: '1.6'
              }}>
                <strong style={{ color: 'var(--text-primary)' }}>กฎเหล็ก:</strong> ผู้ใช้บริการต้องมีอายุ 18 ปีขึ้นไป และงดเครื่องดื่มแอลกอฮอล์ก่อนรับบริการ 24 ชม.
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
              ติดต่อเรา
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
                <MapPin size={18} style={{ color: 'var(--text-primary)', flexShrink: 0, marginTop: '0.15rem' }} />
                <span style={{ lineHeight: '1.6', fontWeight: 300 }}>
                  151/3 1299 อำเภอเวียงชัย จังหวัดเชียงราย 57210
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <Phone size={16} style={{ color: 'var(--text-primary)', flexShrink: 0 }} />
                <a href="tel:0910702369" style={{ color: 'var(--text-primary)', fontWeight: 300 }} className="footer-link-hover">091-070-2369</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                {/* Inline SVG for Instagram since lucide version was failing */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-primary)', flexShrink: 0 }}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                <a href="https://instagram.com/157_tattoo" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-primary)', fontWeight: 300 }} className="footer-link-hover">
                  @157_tattoo
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <Mail size={16} style={{ color: 'var(--text-primary)', flexShrink: 0 }} />
                <a href="mailto:157tattoocr@gmail.com" style={{ color: 'var(--text-primary)', fontWeight: 300 }} className="footer-link-hover">
                  157tattoocr@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div style={{
          borderTop: '1px solid var(--divider-color)',
          paddingTop: '1.75rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          color: 'var(--text-secondary)',
          fontSize: '0.75rem',
          fontWeight: 300
        }}>
          <p>© {new Date().getFullYear()} 157 TATTOO. All Rights Reserved.</p>
          <p>Chiang Rai, Thailand</p>
        </div>
      </div>
      
      <style>{`
        .footer-link-hover:hover {
          text-decoration: underline;
          color: var(--text-primary) !important;
        }
      `}</style>
    </footer>
  );
};
