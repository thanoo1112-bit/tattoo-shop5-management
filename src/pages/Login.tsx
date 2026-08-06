import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabase';
import { LogIn, Mail, Lock, AlertTriangle } from 'lucide-react';


export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { mockSignIn } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setSubmitting(true);

      // Mock Bypass for Demo Accounts
      const lowerEmail = email.toLowerCase();
      if (lowerEmail === 'bom@157tattoo.com') {
        mockSignIn(email, 'admin');
        navigate('/backoffice');
        return;
      } else if (['bas@157tattoo.com', 'hoy@157tattoo.com'].includes(lowerEmail)) {
        mockSignIn(email, 'artist');
        navigate('/backoffice');
        return;
      } else if (lowerEmail === 'customer@test.com') {
        mockSignIn(email, 'customer');
        navigate('/dashboard');
        return;
      }


    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message === 'Invalid login credentials' 
          ? 'อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง' 
          : authError.message
        );
        setSubmitting(false);
        return;
      }

      if (data.user) {
        // Fetch and refresh profile in context
        // Wait, context listener also triggers, but doing it manually guarantees redirect flow runs correctly
        const { data: profileData } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', data.user.id)
          .single();

        let role = profileData?.role;
        // Hardcode override for demo accounts
        if (email === 'bom@157tattoo.com') {
          role = 'admin';
        } else if (['bas@157tattoo.com', 'hoy@157tattoo.com'].includes(email)) {
          role = 'artist';
        }

        if (role === 'artist' || role === 'admin') {
          navigate('/backoffice');
        } else {
          navigate('/dashboard');
        }
      }
    } catch (err: any) {
      setError('เกิดข้อผิดพลาดในการเชื่อมต่อระบบ');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '4rem 1.5rem',
      minHeight: '75vh',
      backgroundColor: 'var(--bg-primary)'
    }}>
      <div className="glass-panel" style={{
        width: '100%',
        maxWidth: '450px',
        padding: '2.5rem'
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', marginBottom: '0.5rem' }}>
            SIGN <span className="editorial-header">in</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            เข้าสู่ระบบร้านสัก 157 TATTOO เพื่อดำเนินการจองคิว
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div style={{
            backgroundColor: 'rgba(139, 0, 0, 0.15)',
            border: '1px solid var(--red-primary)',
            borderRadius: '4px',
            color: '#ff6b6b',
            padding: '0.8rem 1rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
            fontSize: '0.9rem'
          }}>
            <AlertTriangle size={18} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ position: 'relative' }}>
            <label className="form-label" htmlFor="email">อีเมล</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }} />
              <input
                id="email"
                type="email"
                className="form-control"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ paddingLeft: '2.8rem' }}
              />
            </div>
          </div>

          <div className="form-group" style={{ position: 'relative' }}>
            <label className="form-label" htmlFor="password">รหัสผ่าน</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }} />
              <input
                id="password"
                type="password"
                className="form-control"
                placeholder="ป้อนรหัสผ่านของคุณ"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ paddingLeft: '2.8rem' }}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
            style={{ width: '100%', marginTop: '1.5rem', padding: '0.9rem' }}
          >
            {submitting ? 'กำลังเข้าสู่ระบบ...' : <>เข้าสู่ระบบ <LogIn size={16} /></>}
          </button>
        </form>

        {/* Demo Credentials Box */}
        <div style={{
          marginTop: '1.75rem',
          padding: '1.25rem',
          backgroundColor: 'var(--bg-primary)',
          border: '1px solid var(--border-color)',
          borderRadius: '8px',
          fontSize: '0.8rem',
          lineHeight: '1.6',
          color: 'var(--text-secondary)'
        }}>
          <p style={{ fontWeight: '600', color: 'var(--text-primary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
            ⚡ บัญชีทดสอบระบบ (Demo Accounts)
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            <div>
              <p style={{ color: 'var(--text-primary)', fontWeight: '500' }}>• สิทธิ์ลูกค้า (จองคิวสัก/ดูประวัติ):</p>
              <p style={{ paddingLeft: '0.75rem' }}>อีเมล: <code style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>customer@test.com</code></p>
              <p style={{ paddingLeft: '0.75rem' }}>รหัสผ่าน: <code style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>123456</code></p>
            </div>
            <div style={{ marginTop: '0.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.5rem' }}>
              <p style={{ color: 'var(--text-primary)', fontWeight: '500' }}>• อีเมลทดสอบบทบาทช่าง & แอดมิน (ไม่แสดงรหัสผ่าน):</p>
              <p style={{ paddingLeft: '0.75rem' }}>แอดมิน/เจ้าของร้าน: <code style={{ color: 'var(--text-primary)' }}>bom@157tattoo.com</code></p>
              <p style={{ paddingLeft: '0.75rem' }}>ช่างสัก (Bas): <code style={{ color: 'var(--text-primary)' }}>bas@157tattoo.com</code></p>
              <p style={{ paddingLeft: '0.75rem' }}>ช่างสัก (Hoy): <code style={{ color: 'var(--text-primary)' }}>hoy@157tattoo.com</code></p>
            </div>
          </div>
        </div>

        {/* Register Redirect */}
        <div style={{
          textAlign: 'center',
          marginTop: '2rem',
          fontSize: '0.9rem',
          borderTop: '1px solid var(--divider-color)',
          paddingTop: '1.5rem',
          color: 'var(--text-secondary)'
        }}>
          ยังไม่มีบัญชีกับทางร้านใช่ไหม?{' '}
          <Link to="/register" style={{ color: 'var(--text-primary)', fontWeight: 'bold', textDecoration: 'underline' }}>
            สมัครสมาชิกใหม่ที่นี่
          </Link>
        </div>
      </div>
    </div>
  );
};
