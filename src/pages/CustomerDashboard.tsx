import React, { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { useAuth } from '../context/AuthContext';
import { Calendar, FileText, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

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
  profiles?: {
    full_name: string;
    instagram_username?: string;
  } | null;
}

// Mock active bookings styled as B&W Realism requests
const MOCK_BOOKINGS: BookingRecord[] = [
  {
    id: 'mock-b1',
    artist_id: 'artist-bom-uuid',
    customer_name: 'สมชาย รักดี',
    customer_phone: '0812345678',
    customer_line_id: null,
    customer_email: 'somchai@example.com',
    medical_info: 'ไม่มี',
    tattoo_description: 'รูปหัวกะโหลกสวมมงกุฎดอกไม้สไตล์ Chicano ขอเส้นบางขอบนวล',
    tattoo_placement: 'แขนขวาด้านบน',
    tattoo_size: '10x15 ซม.',
    reference_image_url: 'https://images.unsplash.com/photo-1590246814883-57c511e76523?q=80&w=300',
    placement_image_url: null,
    booking_date: new Date(Date.now() + 172800000).toISOString().split('T')[0], // 2 days later
    booking_time: '14:00',
    status: 'pending',
    deposit_amount: 500,
    artist_notes: 'ช่างตรวจลายและตำแหน่งเรียบร้อยครับ ขนาด 10x15 ซม. รับทำครับ รบกวนชำระเงินมัดจำล็อคคิว 500 บาท และส่งสลิปหลักฐานตอบกลับทางอีเมลนี้เพื่อยืนยันวันนัดหมายหลักครับ',
    created_at: new Date().toISOString(),
    profiles: { full_name: 'ช่างบอม (Oat)' }
  }
];

export const CustomerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const fetchBookings = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          profiles:artist_id(full_name, instagram_username)
        `)
        .eq('customer_id', user.id)
        .order('booking_date', { ascending: true });

      if (error) {
        console.warn('Error fetching user bookings, using mock:', error);
        setBookings(MOCK_BOOKINGS);
      } else if (data && data.length > 0) {
        const formattedData = data.map((b: any) => ({
          ...b,
          profiles: b.profiles ? { full_name: b.profiles.full_name, instagram_username: b.profiles.instagram_username } : null
        })) as BookingRecord[];
        setBookings(formattedData);
      } else {
        setBookings([]);
      }
    } catch (err) {
      console.error(err);
      setBookings(MOCK_BOOKINGS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const handleCancelBooking = async (bookingId: string) => {
    if (!window.confirm('คุณแน่ใจหรือไม่ว่าต้องการยกเลิกคำขอจองคิวนี้?')) return;
    
    setCancellingId(bookingId);
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status: 'cancelled' })
        .eq('id', bookingId);

      if (error) {
        alert('เกิดข้อผิดพลาดในการยกเลิกคิว: ' + error.message);
      } else {
        setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'cancelled' } : b));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusBadge = (status: BookingRecord['status']) => {
    switch (status) {
      case 'pending': return <span className="badge badge-pending">รอตรวจสอบ</span>;
      case 'approved': return <span className="badge badge-approved">อนุมัติคิว/มัดจำแล้ว</span>;
      case 'completed': return <span className="badge badge-completed">สักเสร็จสิ้น</span>;
      case 'cancelled': return <span className="badge badge-cancelled">ยกเลิกแล้ว</span>;
      case 'rejected': return <span className="badge badge-rejected">ปฏิเสธคิว</span>;
      default: return <span className="badge badge-pending">{status}</span>;
    }
  };

  return (
    <div style={{ padding: '6rem 0', minHeight: '80vh', backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          marginBottom: '4rem',
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: '2rem'
        }}>
          <div>
            <h2 style={{ fontSize: '2.8rem', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>
              ประวัติการจอง <span className="editorial-header">คิวสักของฉัน</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: 300, marginTop: '0.25rem' }}>
              ติดตามสถานะความคืบหน้า ยอดเงินมัดจำ และข้อตกลงประเมินแบบจากช่างสัก 157 TATTOO
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/booking" className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', borderRadius: '0' }}>
              จองคิวใหม่
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="spinner" />
        ) : bookings.length === 0 ? (
          /* Empty State */
          <div className="glass-panel" style={{ padding: '5rem 2rem', textAlign: 'center', border: '1px dashed var(--border-color)', borderRadius: '16px' }}>
            <Calendar size={36} style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }} />
            <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1.5rem', fontWeight: 500 }}>
              ยังไม่มีประวัติคิวจอง
            </h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto 2.5rem auto', fontSize: '0.9rem', fontWeight: 300 }}>
              ยื่นข้อเสนอคำขอออกแบบลายสัก ขนาด และช่างสักที่ต้องการ เพื่อเริ่มประเมินงานกับทางร้าน
            </p>
            <Link to="/booking" className="btn btn-primary" style={{ borderRadius: '0' }}>
              เริ่มส่งคำขอจองคิวสัก
            </Link>
          </div>
        ) : (
          /* Bookings List */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {bookings.map(b => (
              <div key={b.id} className="glass-panel" style={{
                padding: '2.5rem',
                borderLeft: b.status === 'approved' ? '3px solid var(--color-success)' : b.status === 'pending' ? '3px solid var(--color-warning)' : '3px solid var(--border-color)',
                borderRadius: '16px',
                backgroundColor: 'var(--bg-secondary)',
                boxShadow: 'none'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  borderBottom: '1px solid var(--divider-color)',
                  paddingBottom: '1.5rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Calendar size={20} style={{ color: 'var(--text-primary)' }} />
                    <div>
                      <h4 style={{ color: 'var(--text-primary)', fontSize: '1.2rem', fontFamily: 'var(--font-thai)', fontWeight: 600 }}>
                        นัดหมายวันที่: {b.booking_date} | รอบเวลา: {b.booking_time} น.
                      </h4>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.15rem', fontWeight: 300 }}>
                        วันที่ยื่นจอง: {new Date(b.created_at).toLocaleDateString('th-TH')}
                      </p>
                    </div>
                  </div>
                  <div>
                    {getStatusBadge(b.status)}
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '2.5rem'
                }}>
                  {/* Info Column */}
                  <div>
                    <h5 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                      ข้อมูลสรุปลายสัก
                    </h5>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
                      <div className="detail-item">
                        <span className="detail-label">ช่างสักประจำคิว:</span>
                        <span className="detail-value">{b.profiles?.full_name || 'ช่างที่คิวว่าง'}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">ตำแหน่งบนร่างกาย:</span>
                        <span className="detail-value">{b.tattoo_placement}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">ขนาดลายระบุ:</span>
                        <span className="detail-value">{b.tattoo_size}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">โรคประจำตัว/การแพ้:</span>
                        <span className="detail-value" style={{ color: b.medical_info && b.medical_info.toLowerCase() !== 'ไม่มี' && b.medical_info.trim() !== '' ? '#ffb86c' : 'inherit' }}>
                          {b.medical_info || 'ไม่มี'}
                        </span>
                      </div>
                      <div className="detail-item" style={{ borderBottom: 'none' }}>
                        <span className="detail-label">ค่ามัดจำรักษาสิทธิ์:</span>
                        <span className="detail-value" style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>
                          {b.deposit_amount > 0 ? `${b.deposit_amount.toLocaleString()} บาท` : 'รอประเมินแบบ'}
                        </span>
                      </div>
                    </div>

                    <div style={{ marginTop: '1.5rem', backgroundColor: 'var(--bg-primary)', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
                        <FileText size={14} /> รายละเอียดลายสัก:
                      </span>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.7', fontWeight: 300 }}>{b.tattoo_description}</p>
                    </div>
                  </div>

                  {/* Attached Images Column */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    
                    {/* Design Reference */}
                    <div>
                      <h5 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.02em', fontWeight: 600 }}>
                        ลายตัวอย่างอ้างอิง
                      </h5>
                      {b.reference_image_url ? (
                        <div style={{
                          width: '100%',
                          maxWidth: '220px',
                          height: '140px',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          border: '1px solid var(--border-color)',
                          backgroundColor: '#000000'
                        }}>
                          <img
                            src={b.reference_image_url}
                            alt="Reference"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>
                      ) : (
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 300 }}>ไม่มีภาพลายอ้างอิง</div>
                      )}
                    </div>

                    {/* Body Placement */}
                    <div>
                      <h5 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.02em', fontWeight: 600 }}>
                        รูปสรีระ/ตำแหน่งที่จะสัก
                      </h5>
                      {b.placement_image_url ? (
                        <div style={{
                          width: '100%',
                          maxWidth: '220px',
                          height: '140px',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          border: '1px solid var(--border-color)',
                          backgroundColor: '#000000'
                        }}>
                          <img
                            src={b.placement_image_url}
                            alt="Placement"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>
                      ) : (
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 300 }}>ไม่มีภาพตำแหน่งร่างกาย</div>
                      )}
                    </div>

                  </div>

                  {/* Artist Notes Column */}
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h5 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                        บันทึกการประเมินจากช่าง
                      </h5>
                      <div style={{
                        padding: '1.25rem',
                        backgroundColor: b.artist_notes ? 'var(--bg-primary)' : 'transparent',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        fontSize: '0.85rem',
                        lineHeight: '1.7',
                        color: b.artist_notes ? 'var(--text-primary)' : 'var(--text-secondary)',
                        fontWeight: 300
                      }}>
                        {b.artist_notes || 'ช่างสักกำลังตรวจสอบแบบลายสักและความสมบูรณ์ของภาพ โปรดรอสักครู่...'}
                      </div>
                    </div>

                    {/* Action buttons (Monochrome style) */}
                    <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      {b.status === 'pending' && (
                        <button
                          onClick={() => handleCancelBooking(b.id)}
                          className="btn btn-red"
                          disabled={cancellingId === b.id}
                          style={{ width: '100%', padding: '0.6rem', fontSize: '0.8rem', borderRadius: '0' }}
                        >
                          ยกเลิกคิวจอง
                        </button>
                      )}
                      
                      {b.status === 'approved' && b.deposit_amount > 0 && (
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          color: 'var(--color-success)',
                          fontSize: '0.85rem',
                          fontWeight: '500',
                          width: '100%',
                          justifyContent: 'center',
                          padding: '0.75rem',
                          backgroundColor: 'var(--color-success-bg)',
                          borderRadius: '8px',
                          border: '1px solid var(--color-success)'
                        }}>
                          <ShieldCheck size={16} /> อนุมัติการมัดจำและยืนยันคิวแล้ว
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
