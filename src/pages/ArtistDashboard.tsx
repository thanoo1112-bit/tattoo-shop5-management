import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, Image as ImageIcon, User, LogOut, Check, X, Menu, ShieldCheck, UploadCloud } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';

interface BookingRecord {
  id: string;
  artist_id: string | null;
  customer_name: string;
  customer_phone: string;
  customer_line_id: string | null;
  customer_email: string | null;
  medical_info: string | null;
  tattoo_description: string;
  tattoo_placement: string;
  tattoo_size: string;
  reference_image_url: string | null;
  placement_image_url: string | null;
  booking_date: string;
  booking_time: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed' | 'cancelled';
  deposit_amount: number;
  artist_notes: string | null;
  created_at: string;
}



export function ArtistDashboard() {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'bookings' | 'portfolio' | 'profile'>('bookings');
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  // const [loading, setLoading] = useState(true);
  const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null);
  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => { if (e.target.files && e.target.files[0]) { setProfileImagePreview(URL.createObjectURL(e.target.files[0])); } };
  const [bookingStatusFilter, setBookingStatusFilter] = useState<'pending' | 'approved' | 'completed' | 'all'>('pending');

  const [portfolioImages, setPortfolioImages] = useState([
    'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=400'
  ]);

  useEffect(() => {
    fetchBookings();
  }, [profile, isAdminMode]);

  const fetchBookings = async () => {
    if (!profile) return;
    try {
      // setLoading(true);
      let query = supabase
        .from('bookings')
        .select('*');
        
      if (!(profile.role === 'admin' && isAdminMode)) {
        query = query.eq('artist_id', profile.id);
      }
      
      const { data, error } = await query.order('created_at', { ascending: false });
      
      if (error) throw error;
      setBookings(data || []);
    } catch (err: any) {
      console.error(err);
      alert('เกิดข้อผิดพลาดในการโหลดคิว: ' + err.message);
    } finally {
      // setLoading(false);
    }
  };

  const updateBookingStatus = async (id: string, status: BookingRecord['status']) => {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status })
        .eq('id', id);
        
      if (error) throw error;
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
      alert('อัปเดตสถานะเรียบร้อยแล้ว!');
    } catch (err: any) {
      alert('ไม่สามารถบันทึกข้อมูลได้: ' + err.message);
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const SidebarContent = () => (
    <div style={{ padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--accent-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <User size={20} color="#fff" />
        </div>
        <div>
          <h4 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-serif)' }}>{profile?.full_name || 'ช่างสัก'}</h4>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{profile?.role === 'admin' ? 'Owner / Head Artist' : 'Artist'}</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        <button onClick={() => { setActiveTab('bookings'); setIsAdminMode(false); setIsMobileSidebarOpen(false); }} className={`btn ${activeTab === 'bookings' && !isAdminMode ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%', justifyContent: 'flex-start', borderRadius: '8px', padding: '0.6rem 1rem' }}>
          <Calendar size={14} /> จัดการคิวจอง
        </button>
        <button onClick={() => { setActiveTab('portfolio'); setIsMobileSidebarOpen(false); }} className={`btn ${activeTab === 'portfolio' ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%', justifyContent: 'flex-start', borderRadius: '8px', padding: '0.6rem 1rem' }}>
          <ImageIcon size={14} /> อัปโหลดผลงาน
        </button>
        <button onClick={() => { setActiveTab('profile'); setIsMobileSidebarOpen(false); }} className={`btn ${activeTab === 'profile' ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%', justifyContent: 'flex-start', borderRadius: '8px', padding: '0.6rem 1rem' }}>
          <User size={14} /> ตั้งค่าโปรไฟล์
        </button>
        
        {profile?.role === 'admin' && (
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
            <button onClick={() => { setActiveTab('bookings'); setIsAdminMode(true); setIsMobileSidebarOpen(false); }} className={`btn ${activeTab === 'bookings' && isAdminMode ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%', justifyContent: 'flex-start', borderRadius: '8px', padding: '0.6rem 1rem' }}>
              <ShieldCheck size={14} /> ดูคิวช่างทั้งหมด
            </button>
          </div>
        )}
      </div>

      <button onClick={handleLogout} className="btn btn-outline" style={{ width: '100%', borderRadius: '8px', border: '1px solid var(--border-color)', marginTop: 'auto' }}>
        <LogOut size={14} /> ออกจากระบบ
      </button>
    </div>
  );

  const filteredBookings = bookings.filter(b => {
    if (bookingStatusFilter !== 'all' && b.status !== bookingStatusFilter) return false;
    return true;
  });

  return (
    <div style={{ display: 'flex', minHeight: '90vh', backgroundColor: 'var(--bg-primary)' }}>
      {/* DESKTOP SIDEBAR */}
      <aside style={{ width: '260px', borderRight: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', position: 'sticky', top: '67px', height: 'calc(100vh - 67px)', zIndex: 50 }} className="desktop-sidebar">
        <SidebarContent />
      </aside>

      {/* MOBILE DRAWER */}
      {isMobileSidebarOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 2000, display: 'flex' }} onClick={() => setIsMobileSidebarOpen(false)}>
          <div style={{ width: '270px', height: '100%', backgroundColor: 'var(--bg-secondary)', borderRight: '1px solid var(--border-color)' }} onClick={e => e.stopPropagation()}>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* MAIN DASHBOARD */}
      <main style={{ flex: 1, padding: '3rem 2rem' }} className="backoffice-main">
        <div style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }} className="mobile-backoffice-header">
          <button onClick={() => setIsMobileSidebarOpen(true)} className="btn btn-outline" style={{ padding: '0.5rem 0.75rem' }}>
            <Menu size={16} /> เมนู
          </button>
          <span style={{ fontSize: '0.85rem', fontWeight: 500, fontFamily: 'var(--font-serif)' }}>157 TATTOO CONTROL</span>
        </div>

        {activeTab === 'bookings' && (
          <div>
            <div style={{ marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>
                {isAdminMode ? 'ควบคุมระบบร้าน' : 'ระบบจัดการคิวงานช่างสัก'}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                {isAdminMode ? 'ยอดจองทั้งหมด' : 'จัดการและอัปเดตสถานะคิวจองของคุณ'}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem', borderBottom: '1px solid var(--divider-color)', paddingBottom: '1.25rem' }}>
              {(['pending', 'approved', 'completed', 'all'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setBookingStatusFilter(f)}
                  className={`btn ${bookingStatusFilter === f ? 'btn-primary' : 'btn-outline'}`}
                  style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', borderRadius: '4px' }}
                >
                  {f === 'pending' && 'รอดำเนินการ (Pending)'}
                  {f === 'approved' && 'อนุมัติแล้ว (Approved)'}
                  {f === 'completed' && 'สักเสร็จสิ้น (Completed)'}
                  {f === 'all' && 'ทั้งหมด (All)'}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {filteredBookings.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>ไม่มีคิวจองในสถานะนี้</div>
              ) : (
                filteredBookings.map(b => (
                  <div key={b.id} className="glass-panel" style={{ padding: '2rem', borderRadius: '16px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                      <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem' }}>รายละเอียดคิวจอง</h4>
                      <span className={`badge badge-${b.status}`}>{b.status === 'pending' ? 'รอประเมิน' : b.status === 'approved' ? 'อนุมัติแล้ว' : b.status === 'completed' ? 'เสร็จสิ้น' : b.status}</span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
                      <div>
                        <h5 style={{ color: 'var(--text-primary)', marginBottom: '0.75rem', fontSize: '0.85rem' }}>ข้อมูลลูกค้า</h5>
                        <p style={{ margin: '0 0 0.5rem 0', color: 'var(--text-secondary)' }}><strong>เบอร์โทร:</strong> {b.customer_phone} | <strong>อีเมล:</strong> {b.customer_email || 'ไม่ได้ระบุ'}</p>
                        <p style={{ margin: '0 0 0.5rem 0', color: 'var(--text-secondary)' }}><strong>ตำแหน่งสัก:</strong> {b.tattoo_placement} | <strong>ขนาดลาย:</strong> {b.tattoo_size} | <strong>เวลา:</strong> {b.booking_time} น.</p>
                        {b.medical_info && b.medical_info !== 'ไม่มี' && (
                           <p style={{ margin: 0, color: 'var(--color-error)' }}>⚠️ <strong>โรคประจำตัว:</strong> <span style={{ textDecoration: 'underline' }}>{b.medical_info}</span></p>
                        )}
                      </div>

                      {b.status === 'pending' && (
                        <div style={{ display: 'flex', gap: '1rem' }}>
                          <button onClick={() => updateBookingStatus(b.id, 'approved')} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>ประเมินคิวจอง / อนุมัติ</button>
                          <button onClick={() => updateBookingStatus(b.id, 'rejected')} className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>ปฏิเสธ</button>
                        </div>
                      )}
                      
                      {b.status === 'approved' && (
                        <button onClick={() => updateBookingStatus(b.id, 'completed')} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>
                          <Check size={13} /> สักเสร็จสิ้น (Complete)
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div>
            <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', marginBottom: '2rem' }}>อัปโหลดผลงาน (Portfolio)</h2>
            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '16px', backgroundColor: 'var(--bg-secondary)', marginBottom: '3rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div>
                  <label className="form-label">ชื่อผลงาน (Title)</label>
                  <input type="text" className="form-input" placeholder="เช่น หนุมานคลุกฝุ่นเต็มหลัง" />
                </div>
                <div>
                  <label className="form-label">หมวดหมู่สไตล์ (Style)</label>
                  <select className="form-input" style={{ backgroundColor: 'var(--bg-primary)', cursor: 'pointer' }}>
                    <option value="Chicano">Chicano</option>
                    <option value="Dark World">Dark World</option>
                    <option value="Blackwork">Blackwork</option>
                    <option value="Darkwork Demon Alien">Darkwork Demon Alien</option>
                    <option value="Font">Font</option>
                    <option value="Japanese">Japanese</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">รายละเอียด/คำอธิบาย (Description)</label>
                  <textarea className="form-input" rows={3} placeholder="บอกเล่าเรื่องราวหรือรายละเอียดของงานสักชิ้นนี้..."></textarea>
                </div>
              </div>

              <div style={{ padding: '3rem 2rem', borderRadius: '12px', backgroundColor: 'rgba(0,0,0,0.3)', border: '1px dashed var(--accent-color)', textAlign: 'center', transition: 'all 0.3s ease' }}>
                <input type="file" accept="image/*" id="portfolio-upload" style={{ display: 'none' }} />
                <label htmlFor="portfolio-upload" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'rgba(212, 175, 55, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem' }}>
                    <UploadCloud size={32} color="var(--accent-color)" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-serif)', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>อัปโหลดไฟล์รูปภาพ</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>รองรับไฟล์ JPG, PNG หรือ WEBP (ขนาดไม่เกิน 5MB)</p>
                  </div>
                  <span className="btn btn-outline" style={{ marginTop: '0.5rem', padding: '0.5rem 1.5rem', fontSize: '0.85rem', borderRadius: '8px' }}>เลือกไฟล์รูปภาพ</span>
                </label>
              </div>

              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn btn-primary" style={{ padding: '0.75rem 2.5rem', borderRadius: '8px' }}>บันทึกและอัปโหลดผลงาน</button>
              </div>
            </div>
            
            <div style={{ marginTop: '4rem' }}>
                <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>ผลงานที่อัปโหลดแล้ว (Your Portfolio)</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
              {portfolioImages.map((img, i) => (
                <div key={i} style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden' }}>
                  <img src={img} alt="Portfolio" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                  <button 
                    onClick={() => setPortfolioImages(prev => prev.filter((_, idx) => idx !== i))}
                    style={{ position: 'absolute', top: '8px', right: '8px', backgroundColor: 'rgba(0,0,0,0.6)', color: 'white', border: 'none', borderRadius: '50%', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div>
            <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', marginBottom: '2rem' }}>ตั้งค่าโปรไฟล์ช่าง (Artist Profile)</h2>
            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '16px', backgroundColor: 'var(--bg-secondary)', marginBottom: '2rem' }}>
              
              <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                <div style={{ flex: '0 0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                   <div style={{ width: '120px', height: '120px', borderRadius: '50%', backgroundColor: 'rgba(212, 175, 55, 0.1)', border: '2px dashed var(--accent-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                      {profileImagePreview ? (
                        <img src={profileImagePreview} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <User size={48} color="var(--accent-color)" />
                      )}
                   </div>
                   <input type="file" accept="image/*" id="profile-upload" style={{ display: 'none' }} onChange={handleProfileImageChange} />
                   <label htmlFor="profile-upload" className="btn btn-outline" style={{ cursor: 'pointer', padding: '0.4rem 1rem', fontSize: '0.8rem', borderRadius: '8px' }}>
                     เปลี่ยนรูปโปรไฟล์
                   </label>
                </div>

                <div style={{ flex: 1, minWidth: '250px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <label className="form-label">ชื่อช่าง (Artist Name)</label>
                    <input type="text" className="form-input" defaultValue={profile?.full_name || ''} placeholder="เช่น ช่างบอม (Bom)" />
                  </div>
                  <div>
                    <label className="form-label">ประวัติ / ข้อมูลส่วนตัว (Bio)</label>
                    <textarea className="form-input" rows={4} placeholder="เล่าประสบการณ์หรือความถนัดของคุณ..."></textarea>
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
                 <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)', marginBottom: '1rem', color: 'var(--accent-color)' }}>สไตล์ความถนัด (Styles)</h3>
                 <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>เลือกสไตล์หลักที่คุณถนัด หรือเพิ่มสไตล์ใหม่ของคุณเอง (จะแสดงในหน้าแรก)</p>
                 
                 <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                    {['Chicano', 'Dark World', 'Blackwork', 'Japanese', 'Minimal'].map(style => (
                      <label key={style} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: 'var(--bg-primary)', borderRadius: '20px', border: '1px solid var(--border-color)', cursor: 'pointer', fontSize: '0.85rem' }}>
                        <input type="checkbox" defaultChecked={style === 'Chicano' || style === 'Dark World'} style={{ accentColor: 'var(--accent-color)', cursor: 'pointer' }} />
                        <span>{style}</span>
                      </label>
                    ))}
                 </div>

                 <div style={{ display: 'flex', gap: '0.5rem', maxWidth: '400px' }}>
                   <input type="text" className="form-input" placeholder="เพิ่มสไตล์ใหม่ (เช่น Old School)" />
                   <button className="btn btn-outline" style={{ whiteSpace: 'nowrap', borderRadius: '8px' }}>+ เพิ่มสไตล์</button>
                 </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
                <button className="btn btn-primary" style={{ padding: '0.75rem 3rem', borderRadius: '8px' }}>บันทึกข้อมูลโปรไฟล์</button>
              </div>

            </div>
          </div>
        )}
      </main>
    </div>
  );
}