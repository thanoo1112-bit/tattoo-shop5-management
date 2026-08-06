import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import { useAuth } from '../context/AuthContext';
import { Calendar, User, Compass, Phone, CheckCircle, Info, ChevronLeft, ChevronRight, Upload } from 'lucide-react';

interface ArtistOption {
  id: string;
  full_name: string;
  specialties?: string[];
}

const MOCK_ARTISTS: ArtistOption[] = [
  { id: 'artist-bom-uuid', full_name: 'ช่างบอม (Bom) - สไตล์ Chicano / Realism ขาวดำ', specialties: ['Chicano Portrait', 'Black & Grey Realism'] },
  { id: 'artist-bas-uuid', full_name: 'ช่างบาส (Bas) - สไตล์เส้นบางเฉียบ / เรขาคณิต', specialties: ['Fine Line', 'Geometric Minimalist'] },
  { id: 'artist-hoy-uuid', full_name: 'ช่างหอย (Hoy) - สไตล์ดั้งเดิม / ถมดำทึบเข้ม (Blackwork)', specialties: ['Japan Style'] }
];

const TIME_SLOTS = [
  { value: '10:00', label: '10:00 น. (รอบเช้า)' },
  { value: '14:00', label: '14:00 น. (รอบบ่าย)' },
  { value: '18:00', label: '18:00 น. (รอบค่ำ)' }
];

export const Booking: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [artists, setArtists] = useState<ArtistOption[]>([]);
  
  // Form fields state
  const [artistId, setArtistId] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [description, setDescription] = useState('');
  const [placement, setPlacement] = useState('');
  const [size, setSize] = useState('');
  const [phone, setPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const [referencePreview, setReferencePreview] = useState<string | null>(null);
  const [placementFile, setPlacementFile] = useState<File | null>(null);
  const [placementPreview, setPlacementPreview] = useState<string | null>(null);
  const [medicalInfo, setMedicalInfo] = useState('');
  
      const [selectedStyle, setSelectedStyle] = useState('');

      const getTodayString = () => {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      };

      const handleStyleSelect = (styleId: string) => {
        setSelectedStyle(styleId);
        if (styleId === 'style-chicano') {
          const found = artists.find(a => 
            a.id === 'artist-bom-uuid' || 
            a.full_name.toLowerCase().includes('oat') || 
            a.full_name.includes('โอ๊ต')
          );
          setArtistId(found ? found.id : '');
        } else if (styleId === 'style-fineline') {
          const found = artists.find(a => 
            a.id === 'artist-bas-uuid' || 
            a.full_name.toLowerCase().includes('art') || 
            a.full_name.includes('อาร์ต')
          );
          setArtistId(found ? found.id : '');
        } else if (styleId === 'style-traditional') {
          const found = artists.find(a => 
            a.id === 'artist-hoy-uuid' || 
            a.full_name.toLowerCase().includes('kao') || 
            a.full_name.includes('เก้า')
          );
          setArtistId(found ? found.id : '');
        } else {
          setArtistId('');
        }
      };

      // UI States
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Load artists
  useEffect(() => {
    const fetchArtists = async () => {
      try {
        const { data, error: fetchErr } = await supabase
          .from('profiles')
          .select('id, full_name, specialties')
          .eq('role', 'artist');

        if (fetchErr) {
          console.warn('Error fetching artists, using mocks:', fetchErr);
          setArtists(MOCK_ARTISTS);
        } else if (data && data.length > 0) {
          setArtists(data as ArtistOption[]);
        } else {
          setArtists(MOCK_ARTISTS);
        }
      } catch (err) {
        console.error(err);
        setArtists(MOCK_ARTISTS);
      }
    };
    fetchArtists();
  }, []);

  // Pre-fill user profile metadata
  useEffect(() => {
    if (user) {
      setCustomerName(user.user_metadata?.full_name || '');
      setPhone(user.user_metadata?.phone || '');
      setCustomerEmail(user.email || '');
    }
  }, [user]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setReferenceFile(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setReferencePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePlacementImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPlacementFile(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPlacementPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const uploadImageFile = async (file: File, bucketName: string): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${user?.id}_${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(bucketName)
      .upload(filePath, file);

    if (uploadError) {
      console.warn(`Storage upload fallback for ${bucketName}:`, uploadError);
      return '';
    }

    const { data: { publicUrl } } = supabase.storage
      .from(bucketName)
      .getPublicUrl(filePath);

    return publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setError('คุณต้องเข้าสู่ระบบก่อนทำการจองคิว');
      return;
    }

    if (bookingDate < getTodayString()) {
      setError('ไม่สามารถเลือกจองคิวย้อนหลังของวันที่ปัจจุบันได้');
      setSubmitting(false);
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      let imageUrl = '';
      if (referenceFile) {
        imageUrl = await uploadImageFile(referenceFile, 'booking-references');
      }

      let placementImageUrl = '';
      if (placementFile) {
        placementImageUrl = await uploadImageFile(placementFile, 'booking-references');
      }

      const bookingPayload = {
        customer_id: user.id,
        artist_id: artistId || null,
        customer_name: customerName,
        customer_phone: phone,
        customer_line_id: null,
        customer_email: customerEmail,
        medical_info: medicalInfo,
        tattoo_description: description,
        tattoo_placement: placement,
        tattoo_size: size,
        reference_image_url: imageUrl || null,
        placement_image_url: placementImageUrl || null,
        booking_date: bookingDate,
        booking_time: bookingTime,
        status: 'pending',
        deposit_amount: 0
      };

      const { error: insertErr } = await supabase
        .from('bookings')
        .insert(bookingPayload);

      if (insertErr) {
        if (insertErr.code === '23505') {
          setError('ช่างสักท่านนี้ในวันและเวลาดังกล่าวมีคิวจองแล้ว กรุณาเลือกช่วงเวลาหรือวันอื่น');
        } else {
          setError(insertErr.message);
        }
        setSubmitting(false);
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 3500);

    } catch (err: any) {
      setError('เกิดข้อผิดพลาดในการส่งข้อมูลการจอง');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div style={{ padding: '6rem 0', minHeight: '80vh', backgroundColor: 'var(--bg-primary)' }}>
      <div className="container" style={{ maxWidth: '700px' }}>
        
        {/* Progress Bar (Monochrome Line) */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '3.5rem',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            width: '100%',
            height: '1px',
            backgroundColor: 'var(--border-color)',
            zIndex: 1
          }} />
          <div style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            width: `${((step - 1) / 3) * 100}%`,
            height: '1px',
            backgroundColor: 'var(--text-primary)',
            zIndex: 1,
            transition: 'var(--transition-normal)'
          }} />
          
          {[1, 2, 3, 4].map(s => (
            <div key={s} style={{
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              backgroundColor: step >= s ? 'var(--text-primary)' : 'var(--bg-primary)',
              border: `1px solid ${step >= s ? 'var(--text-primary)' : 'var(--border-color)'}`,
              color: step >= s ? 'var(--bg-primary)' : 'var(--text-secondary)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontWeight: 500,
              fontSize: '0.8rem',
              zIndex: 2,
              transition: 'var(--transition-normal)'
            }}>
              {s}
            </div>
          ))}
        </div>

        {success ? (
          /* Success Screen */
          <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center', borderRadius: '16px', borderTop: '4px solid var(--text-primary)' }}>
            <CheckCircle size={48} style={{ color: 'var(--text-primary)', margin: '0 auto 1.5rem auto' }} />
            <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-primary)', marginBottom: '1.25rem', fontSize: '2rem', fontWeight: 500 }}>
              ส่งคำขอจองคิวสักสำเร็จ
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.75', marginBottom: '2.5rem', fontWeight: 300, fontSize: '0.95rem' }}>
              แบบร่างและข้อมูลสรีระร่างกายของคุณได้รับการบันทึกในระบบเรียบร้อยแล้ว ช่างสักจะทำการประเมินรูปร่างและความเหมาะสม จากนั้นจะติดต่อกลับเพื่อแจ้งยอดมัดจำและช่องทางโอนเงินยืนยันคิวผ่านทางโทรศัพท์หรือ Line ID
            </p>
            <div className="spinner" style={{ width: '28px', height: '28px' }} />
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>กำลังนำทางคุณกลับหน้าแดชบอร์ดสักครู่...</p>
          </div>
        ) : (
          /* Form Panel (Rounded 16px) */
          <div className="glass-panel" style={{ padding: '3rem', borderRadius: '16px' }}>
            
            {/* Step Header */}
            <div style={{ marginBottom: '2.5rem', borderBottom: '1px solid var(--divider-color)', paddingBottom: '1.25rem' }}>
              {step === 1 && <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-serif)', fontWeight: 500 }}><User size={20} style={{ verticalAlign: 'middle', marginRight: '0.5rem', marginTop: '-2px' }} /> เลือกช่างสักประจำร้าน</h3>}
              {step === 2 && <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-serif)', fontWeight: 500 }}><Calendar size={20} style={{ verticalAlign: 'middle', marginRight: '0.5rem', marginTop: '-2px' }} /> กำหนดวันที่และช่วงเวลานัดหมาย</h3>}
              {step === 3 && <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-serif)', fontWeight: 500 }}><Compass size={20} style={{ verticalAlign: 'middle', marginRight: '0.5rem', marginTop: '-2px' }} /> รายละเอียดงานสัก & รูปตัวอย่าง</h3>}
              {step === 4 && <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-serif)', fontWeight: 500 }}><Phone size={20} style={{ verticalAlign: 'middle', marginRight: '0.5rem', marginTop: '-2px' }} /> สรุปข้อมูลติดต่อผู้จองคิว</h3>}
            </div>

            {/* Error Message */}
            {error && (
              <div style={{
                backgroundColor: 'var(--color-error-bg)',
                border: '1px solid var(--color-error)',
                color: 'var(--color-error)',
                padding: '0.8rem 1.25rem',
                borderRadius: '4px',
                marginBottom: '1.5rem',
                fontSize: '0.9rem'
              }}>{error}</div>
            )}

            <form onSubmit={handleSubmit}>
              
              {/* STEP 1: Select Tattoo Style */}
              {step === 1 && (
                <div>
                  <label className="form-label" style={{ marginBottom: '1.25rem', fontSize: '0.8rem' }}>
                    เลือกสไตล์รอยสักที่ต้องการ (ระบบจะมอบหมายช่างสักที่เชี่ยวชาญสไตล์นั้นให้โดยอัตโนมัติ)
                  </label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    
                    {/* Style 1 */}
                    <label style={{
                      display: 'block',
                      padding: '1.5rem',
                      borderRadius: '12px',
                      border: `1px solid ${selectedStyle === 'style-chicano' ? 'var(--text-primary)' : 'var(--border-color)'}`,
                      backgroundColor: 'var(--bg-primary)',
                      cursor: 'pointer',
                      transition: 'var(--transition-normal)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                        <input
                          type="radio"
                          name="tattooStyle"
                          value="style-chicano"
                          checked={selectedStyle === 'style-chicano'}
                          onChange={() => handleStyleSelect('style-chicano')}
                          style={{ marginRight: '1rem', marginTop: '0.25rem', accentColor: 'var(--text-primary)' }}
                        />
                        <div>
                          <span style={{ fontWeight: '600', color: 'var(--text-primary)', display: 'block', fontSize: '1rem' }}>
                            Chicano & Dark World (Black & Grey)
                          </span>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginTop: '0.2rem', fontWeight: 300 }}>
                            งาน Chicano และงาน Dark World ขาวดำ ที่มีเอกลักษณ์เฉพาะตัว
                          </span>
                          <span style={{ 
                            display: 'inline-block', 
                            fontSize: '0.75rem', 
                            marginTop: '0.75rem', 
                            padding: '0.2rem 0.5rem', 
                            backgroundColor: 'var(--divider-color)', 
                            borderRadius: '4px',
                            color: 'var(--text-primary)',
                            fontWeight: 500
                          }}>
                            ผู้ดูแลคิวงาน: ช่างบอม (Bom)
                          </span>
                        </div>
                      </div>
                    </label>

                    {/* Style 2 */}
                    <label style={{
                      display: 'block',
                      padding: '1.5rem',
                      borderRadius: '12px',
                      border: `1px solid ${selectedStyle === 'style-fineline' ? 'var(--text-primary)' : 'var(--border-color)'}`,
                      backgroundColor: 'var(--bg-primary)',
                      cursor: 'pointer',
                      transition: 'var(--transition-normal)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                        <input
                          type="radio"
                          name="tattooStyle"
                          value="style-fineline"
                          checked={selectedStyle === 'style-fineline'}
                          onChange={() => handleStyleSelect('style-fineline')}
                          style={{ marginRight: '1rem', marginTop: '0.25rem', accentColor: 'var(--text-primary)' }}
                        />
                        <div>
                          <span style={{ fontWeight: '600', color: 'var(--text-primary)', display: 'block', fontSize: '1rem' }}>
                            Blackwork, Darkwork Demon Alien & Font
                          </span>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginTop: '0.2rem', fontWeight: 300 }}>
                            งานสักแนว Blackwork, Darkwork Demon Alien และลวดลายตัวอักษรดุดัน
                          </span>
                          <span style={{ 
                            display: 'inline-block', 
                            fontSize: '0.75rem', 
                            marginTop: '0.75rem', 
                            padding: '0.2rem 0.5rem', 
                            backgroundColor: 'var(--divider-color)', 
                            borderRadius: '4px',
                            color: 'var(--text-primary)',
                            fontWeight: 500
                          }}>
                            ผู้ดูแลคิวงาน: ช่างบาส (Bas)
                          </span>
                        </div>
                      </div>
                    </label>

                    {/* Style 3 */}
                    <label style={{
                      display: 'block',
                      padding: '1.5rem',
                      borderRadius: '12px',
                      border: `1px solid ${selectedStyle === 'style-traditional' ? 'var(--text-primary)' : 'var(--border-color)'}`,
                      backgroundColor: 'var(--bg-primary)',
                      cursor: 'pointer',
                      transition: 'var(--transition-normal)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                        <input
                          type="radio"
                          name="tattooStyle"
                          value="style-traditional"
                          checked={selectedStyle === 'style-traditional'}
                          onChange={() => handleStyleSelect('style-traditional')}
                          style={{ marginRight: '1rem', marginTop: '0.25rem', accentColor: 'var(--text-primary)' }}
                        />
                        <div>
                          <span style={{ fontWeight: '600', color: 'var(--text-primary)', display: 'block', fontSize: '1rem' }}>
                            Japan Style
                          </span>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginTop: '0.2rem', fontWeight: 300 }}>
                            งานสักแนวญี่ปุ่น เน้นการลงเส้นที่พลิ้วไหวและลวดลายที่เป็นเอกลักษณ์
                          </span>
                          <span style={{ 
                            display: 'inline-block', 
                            fontSize: '0.75rem', 
                            marginTop: '0.75rem', 
                            padding: '0.2rem 0.5rem', 
                            backgroundColor: 'var(--divider-color)', 
                            borderRadius: '4px',
                            color: 'var(--text-primary)',
                            fontWeight: 500
                          }}>
                            ผู้ดูแลคิวงาน: ช่างหอย (Hoy)
                          </span>
                        </div>
                      </div>
                    </label>

                    {/* Style 4 */}
                    <label style={{
                      display: 'block',
                      padding: '1.5rem',
                      borderRadius: '12px',
                      border: `1px solid ${selectedStyle === 'style-any' ? 'var(--text-primary)' : 'var(--border-color)'}`,
                      backgroundColor: 'var(--bg-primary)',
                      cursor: 'pointer',
                      transition: 'var(--transition-normal)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                        <input
                          type="radio"
                          name="tattooStyle"
                          value="style-any"
                          checked={selectedStyle === 'style-any'}
                          onChange={() => handleStyleSelect('style-any')}
                          style={{ marginRight: '1rem', marginTop: '0.25rem', accentColor: 'var(--text-primary)' }}
                        />
                        <div>
                          <span style={{ fontWeight: '600', color: 'var(--text-primary)', display: 'block', fontSize: '1rem' }}>
                            สไตล์อื่น ๆ / ยังไม่แน่ใจ (ช่างสักคนใดก็ได้)
                          </span>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginTop: '0.2rem', fontWeight: 300 }}>
                            ส่งแนวลายอ้างอิงให้ช่างเพื่อพิจารณาความถนัดของแต่ละบุคคลและจัดแจงจับคู่ตามคิวว่างให้ทีหลัง
                          </span>
                          <span style={{ 
                            display: 'inline-block', 
                            fontSize: '0.75rem', 
                            marginTop: '0.75rem', 
                            padding: '0.2rem 0.5rem', 
                            backgroundColor: 'var(--divider-color)', 
                            borderRadius: '4px',
                            color: 'var(--text-primary)',
                            fontWeight: 500
                          }}>
                            ผู้ดูแลคิวงาน: ระบบเลือกตามความเหมาะสม
                          </span>
                        </div>
                      </div>
                    </label>

                  </div>
                </div>
              )}

              {/* STEP 2: Date & Time */}
              {step === 2 && (
                <div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="bookingDate">เลือกวันที่ต้องการสัก</label>
                    <input
                      id="bookingDate"
                      type="date"
                      className="form-control"
                      value={bookingDate}
                      min={getTodayString()}
                      onChange={(e) => setBookingDate(e.target.value)}
                      required
                    />
                    <small style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', display: 'block', fontWeight: 300 }}>
                      *รบกวนจองคิวก่อนล่วงหน้าอย่างน้อย 24 ชั่วโมง เพื่อให้ช่างสักจัดพิมพ์แบบและอบความร้อนฆ่าเชื้ออุปกรณ์นัดหมาย
                    </small>
                  </div>

                  <div className="form-group" style={{ marginTop: '2.5rem' }}>
                    <label className="form-label">รอบเวลาที่ต้องการนัดหมาย</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem' }}>
                      {TIME_SLOTS.map(slot => (
                        <button
                          key={slot.value}
                          type="button"
                          onClick={() => setBookingTime(slot.value)}
                          className={`btn ${bookingTime === slot.value ? 'btn-primary' : 'btn-outline'}`}
                          style={{ padding: '1rem 0.5rem', textTransform: 'none', borderRadius: '0' }}
                        >
                          {slot.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Tattoo details */}
              {step === 3 && (
                <div>
                  <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div>
                      <label className="form-label" htmlFor="placement">ตำแหน่งที่จัดวางลาย</label>
                      <input
                        id="placement"
                        type="text"
                        className="form-control"
                        placeholder="เช่น ลาดไหล่ซ้าย, ขาอ่อนด้านนอก"
                        value={placement}
                        onChange={(e) => setPlacement(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="form-label" htmlFor="size">ขนาดลายกว้าง x ยาว (ซม.)</label>
                      <input
                        id="size"
                        type="text"
                        className="form-control"
                        placeholder="เช่น 10x15 ซม., ขนาดเท่าไอโฟน"
                        value={size}
                        onChange={(e) => setSize(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="description">อธิบายไอเดียลายสักที่คุณต้องการ</label>
                    <textarea
                      id="description"
                      className="form-control"
                      rows={4}
                      placeholder="เช่น อยากได้ลายรูปอะไร มีส่วนประกอบอะไรบ้าง (เช่น หัวกะโหลก ดอกไม้ นาฬิกา) หรือระบุหากต้องการสักเพื่อทับแผลเป็น/แก้ลายเดิม..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="medicalInfo">โรคประจำตัว หรือประวัติการแพ้ (หากไม่มีกรุณากรอก "ไม่มี") *</label>
                    <input
                      id="medicalInfo"
                      type="text"
                      className="form-control"
                      placeholder="เช่น แพ้ง่าย, มีเบาหวาน, แพ้สีสักบางสี หรือเขียนว่า 'ไม่มี'..."
                      value={medicalInfo}
                      onChange={(e) => setMedicalInfo(e.target.value)}
                      required
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginTop: '2.5rem' }}>
                    
                    {/* Reference Image Upload */}
                    <div className="form-group">
                      <label className="form-label">รูปภาพแบบร่าง / ลายตัวอย่าง (Reference)</label>
                      <div style={{
                        border: '1px dashed var(--border-color)',
                        borderRadius: '8px',
                        padding: '1.25rem 1rem',
                        textAlign: 'center',
                        position: 'relative',
                        backgroundColor: 'var(--bg-primary)',
                        cursor: 'pointer',
                        minHeight: '150px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center'
                      }}>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            opacity: 0,
                            cursor: 'pointer',
                            zIndex: referencePreview ? 1 : 3
                          }}
                        />
                        
                        {referencePreview ? (
                          <div style={{ position: 'relative', zIndex: 5 }}>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setReferenceFile(null);
                                setReferencePreview(null);
                              }}
                              style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                width: '22px',
                                height: '22px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--text-primary)',
                                color: 'var(--bg-primary)',
                                border: 'none',
                                cursor: 'pointer',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                fontSize: '11px',
                                fontWeight: 'bold',
                                zIndex: 10,
                                boxShadow: '0 2px 5px rgba(0,0,0,0.3)'
                              }}
                              title="ลบรูปภาพ"
                            >
                              ✕
                            </button>
                            <img
                              src={referencePreview}
                              alt="Preview Reference"
                              style={{
                                maxWidth: '100%',
                                maxHeight: '120px',
                                borderRadius: '4px',
                                border: '1px solid var(--text-primary)'
                              }}
                            />
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>คลิกหรือลากเพื่อเปลี่ยนรูป</p>
                          </div>
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                            <Upload size={22} style={{ color: 'var(--text-secondary)' }} />
                            <p style={{ color: 'var(--text-primary)', fontSize: '0.85rem', fontWeight: 500 }}>อัปโหลดภาพแบบร่างอ้างอิง</p>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.7rem', fontWeight: 300 }}>รูปวาด/แบบที่อยากได้</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Placement Body Upload */}
                    <div className="form-group">
                      <label className="form-label">รูปถ่ายตำแหน่งสรีระ/รูปร่างที่จะสัก (ทางร้านจะเก็บเป็นความลับ)</label>
                      <div style={{
                        border: '1px dashed var(--border-color)',
                        borderRadius: '8px',
                        padding: '1.25rem 1rem',
                        textAlign: 'center',
                        position: 'relative',
                        backgroundColor: 'var(--bg-primary)',
                        cursor: 'pointer',
                        minHeight: '150px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center'
                      }}>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePlacementImageChange}
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            opacity: 0,
                            cursor: 'pointer',
                            zIndex: placementPreview ? 1 : 3
                          }}
                          required={!placementPreview}
                        />
                        
                        {placementPreview ? (
                          <div style={{ position: 'relative', zIndex: 5 }}>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPlacementFile(null);
                                setPlacementPreview(null);
                              }}
                              style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                width: '22px',
                                height: '22px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--text-primary)',
                                color: 'var(--bg-primary)',
                                border: 'none',
                                cursor: 'pointer',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                fontSize: '11px',
                                fontWeight: 'bold',
                                zIndex: 10,
                                boxShadow: '0 2px 5px rgba(0,0,0,0.3)'
                              }}
                              title="ลบรูปภาพ"
                            >
                              ✕
                            </button>
                            <img
                              src={placementPreview}
                              alt="Preview Placement"
                              style={{
                                maxWidth: '100%',
                                maxHeight: '120px',
                                borderRadius: '4px',
                                border: '1px solid var(--text-primary)'
                              }}
                            />
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>คลิกหรือลากเพื่อเปลี่ยนรูป</p>
                          </div>
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                            <Upload size={22} style={{ color: 'var(--text-secondary)' }} />
                            <p style={{ color: 'var(--text-primary)', fontSize: '0.85rem', fontWeight: 500 }}>อัปโหลดรูปบริเวณที่จะสัก *</p>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.7rem', fontWeight: 300 }}>ถ่ายต้นแขน ขา หรือแผ่นหลังของคุณ</p>
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* STEP 4: Summary */}
              {step === 4 && (
                <div>
                  <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div>
                      <label className="form-label" htmlFor="custName">ชื่อ-นามสกุลจริง</label>
                      <input
                        id="custName"
                        type="text"
                        className="form-control"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="form-label" htmlFor="phone">เบอร์โทรศัพท์ติดต่อ</label>
                      <input
                        id="phone"
                        type="tel"
                        className="form-control"
                        placeholder="09X-XXXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="customerEmail">อีเมลสำหรับส่งโน้ตใบเสร็จมัดจำ</label>
                    <input
                      id="customerEmail"
                      type="email"
                      className="form-control"
                      placeholder="เช่น client@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      required
                    />
                  </div>

                  {/* Summary (Minimal design) */}
                  <div className="glass-panel" style={{ padding: '2rem', marginTop: '2.5rem', border: '1px solid var(--border-color)', borderRadius: '12px', boxShadow: 'none' }}>
                    <h4 style={{ color: 'var(--text-primary)', marginBottom: '1.25rem', borderBottom: '1px solid var(--divider-color)', paddingBottom: '0.75rem', fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 500 }}>
                      รายการยื่นขอคิวจอง
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
                      <div className="detail-item">
                        <span className="detail-label">ช่างสักที่เลือกรองรับ:</span>
                        <span className="detail-value">{artistId ? artists.find(a => a.id === artistId)?.full_name : 'ช่างสักท่านใดก็ได้'}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">วันที่และเวลา:</span>
                        <span className="detail-value">{bookingDate} | {bookingTime} น.</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">ตำแหน่ง & ขนาดลาย:</span>
                        <span className="detail-value">{placement} ({size})</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">โรคประจำตัว/การแพ้:</span>
                        <span className="detail-value" style={{ color: medicalInfo.toLowerCase() !== 'ไม่มี' && medicalInfo.trim() !== '' ? '#ffb86c' : 'inherit', fontWeight: medicalInfo.toLowerCase() !== 'ไม่มี' && medicalInfo.trim() !== '' ? '500' : 'normal' }}>{medicalInfo || 'ไม่มี'}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">ผู้ส่งคำขอ:</span>
                        <span className="detail-value">{customerName} ({customerEmail})</span>
                      </div>
                      <div style={{ marginTop: '1rem', borderTop: '1px solid var(--divider-color)', paddingTop: '1rem' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>รูปแนบประเมิน:</span>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                          {referencePreview && (
                            <div>
                              <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>แบบร่างอ้างอิง:</span>
                              <img src={referencePreview} alt="Ref Summary" style={{ width: '70px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                            </div>
                          )}
                          {placementPreview && (
                            <div>
                              <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>รูปถ่ายสรีระ:</span>
                              <img src={placementPreview} alt="Placement Summary" style={{ width: '70px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                            </div>
                          )}
                        </div>
                      </div>
                      <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--divider-color)', paddingTop: '1rem' }}>
                        <Info size={15} style={{ flexShrink: 0, marginTop: '0.1rem' }} />
                        <span style={{ fontSize: '0.8rem', lineHeight: '1.5', fontWeight: 300 }}>
                          *ช่างสักจะวิเคราะห์สัดส่วนรูปร่าง ลายเส้น และสรุปราคาประเมินพร้อมยอดโอนมัดจำล็อคคิวกลับไปหาท่านโดยเร็วที่สุด
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons (Square/Monochrome) */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: '3rem',
                borderTop: '1px solid var(--divider-color)',
                paddingTop: '2rem'
              }}>
                {step > 1 ? (
                  <button type="button" onClick={prevStep} className="btn btn-outline" style={{ minWidth: '110px', borderRadius: '0' }}>
                    <ChevronLeft size={14} /> ย้อนกลับ
                  </button>
                ) : (
                  <div />
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="btn btn-primary"
                    style={{ minWidth: '110px', borderRadius: '0' }}
                    disabled={
                      (step === 1 && !selectedStyle) || 
                      (step === 2 && (!bookingDate || !bookingTime)) ||
                      (step === 3 && (!placement || !size || !description || !medicalInfo))
                    }
                  >
                    ถัดไป <ChevronRight size={14} />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting || !customerName || !phone || !customerEmail || !medicalInfo}
                    style={{ minWidth: '180px', borderRadius: '0' }}
                  >
                    {submitting ? 'กำลังยื่นจอง...' : <>ยื่นคิวตรวจร่างลาย <CheckCircle size={14} /></>}
                  </button>
                )}
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};
