import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import { UserPlus, Mail, Lock, User, AlertTriangle, ShieldCheck, Phone } from 'lucide-react';

export const Register: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (password !== confirmPassword) {
      setError('รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน');
      return;
    }

    if (password.length < 6) {
      setError('รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร');
      return;
    }

    setSubmitting(true);

    try {
      // For demonstration and simplicity, we can include extra metadata in user signup
      // If role is artist, we can prefill some artist fields
      const metaData: Record<string, any> = {
        full_name: fullName,
        phone: phone,
        role: 'customer'
      };

      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metaData
        }
      });

      if (signUpError) {
        setError(signUpError.message);
        setSubmitting(false);
        return;
      }

      if (data.user) {
        setSuccess(true);
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      }
    } catch (err: any) {
      setError('เกิดข้อผิดพลาดในการเชื่อมต่อระบบลงทะเบียน');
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
      minHeight: '80vh',
      backgroundColor: 'var(--bg-primary)'
    }}>
      <div className="glass-panel" style={{
        width: '100%',
        maxWidth: '500px',
        padding: '2.5rem'
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', marginBottom: '0.5rem' }}>
            REGIS<span className="editorial-header">ter</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            สร้างบัญชีผู้ใช้ใหม่สำหรับ 157 TATTOO
          </p>
        </div>

        {/* Success Alert */}
        {success ? (
          <div style={{
            backgroundColor: 'rgba(40, 167, 69, 0.15)',
            border: '1px solid #28a745',
            borderRadius: '4px',
            color: '#75ec88',
            padding: '1rem',
            marginBottom: '1.5rem',
            textAlign: 'center'
          }}>
            <ShieldCheck size={28} style={{ margin: '0 auto 0.5rem auto' }} />
            <h4 style={{ color: '#ffffff', marginBottom: '0.3rem' }}>ลงทะเบียนสำเร็จ!</h4>
            <p style={{ fontSize: '0.85rem' }}>ระบบกำลังนำทางคุณไปสู่หน้าเข้าสู่ระบบ...</p>
          </div>
        ) : (
          <>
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
              <div className="form-group">
                <label className="form-label" htmlFor="fullName">ชื่อ-นามสกุลจริง</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{
                    position: 'absolute',
                    left: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)'
                  }} />
                  <input
                    id="fullName"
                    type="text"
                    className="form-control"
                    placeholder="สมชาย แสนสุข"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    style={{ paddingLeft: '2.8rem' }}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="phone">เบอร์โทรศัพท์ติดต่อ</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={16} style={{
                    position: 'absolute',
                    left: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)'
                  }} />
                  <input
                    id="phone"
                    type="tel"
                    className="form-control"
                    placeholder="09X-XXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    style={{ paddingLeft: '2.8rem' }}
                  />
                </div>
              </div>

              <div className="form-group">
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

              <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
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
                      placeholder="ขั้นต่ำ 6 ตัว"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      style={{ paddingLeft: '2.8rem' }}
                    />
                  </div>
                </div>
                <div>
                  <label className="form-label" htmlFor="confirmPassword">ยืนยันรหัสผ่าน</label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={16} style={{
                      position: 'absolute',
                      left: '1rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--text-muted)'
                    }} />
                    <input
                      id="confirmPassword"
                      type="password"
                      className="form-control"
                      placeholder="ยืนยันรหัสผ่าน"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      style={{ paddingLeft: '2.8rem' }}
                    />
                  </div>
                </div>
              </div>



              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
                style={{ width: '100%', marginTop: '1.5rem', padding: '0.9rem' }}
              >
                {submitting ? 'กำลังสร้างบัญชี...' : <>สมัครสมาชิก <UserPlus size={16} /></>}
              </button>
            </form>
          </>
        )}

        {/* Login Redirect */}
        <div style={{
          textAlign: 'center',
          marginTop: '2rem',
          fontSize: '0.9rem',
          borderTop: '1px solid var(--divider-color)',
          paddingTop: '1.5rem',
          color: 'var(--text-secondary)'
        }}>
          มีบัญชีกับทางร้านอยู่แล้ว?{' '}
          <Link to="/login" style={{ color: 'var(--text-primary)', fontWeight: 'bold', textDecoration: 'underline' }}>
            เข้าสู่ระบบที่นี่
          </Link>
        </div>
      </div>
    </div>
  );
};
