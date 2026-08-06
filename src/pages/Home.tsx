import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle, ShieldAlert, Compass } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div style={{ backgroundColor: 'var(--bg-primary)', overflow: 'hidden' }}>
      
      {/* 1. HERO SECTION (Editorial Layout) */}
      <section style={{
        position: 'relative',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(var(--hero-overlay-start), var(--hero-overlay-end)), url("https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=1200&auto=format&fit=crop") no-repeat center center/cover',
        borderBottom: '1px solid var(--border-color)',
        padding: '6rem 0'
      }}>
        {/* Soft shadow/glow element */}
        <div style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '70%',
          height: '350px',
          background: 'radial-gradient(circle, var(--shadow-glow) 0%, rgba(0, 0, 0, 0) 70%)',
          pointerEvents: 'none'
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          <span style={{
            fontSize: '0.85rem',
            letterSpacing: '0.35em',
            display: 'block',
            marginBottom: '1.5rem',
            color: 'var(--text-secondary)',
            textTransform: 'uppercase',
            fontWeight: 500
          }}>
            Luxury Black & Grey Realism
          </span>
          <h1 style={{
            fontSize: '5rem',
            fontWeight: 500,
            lineHeight: '1.05',
            letterSpacing: '-0.02em',
            marginBottom: '2rem',
            fontFamily: 'var(--font-serif)',
            color: 'var(--text-primary)'
          }}>
            157 <span className="editorial-header">Tattoo</span>
          </h1>
          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            margin: '0 auto 3.5rem auto',
            lineHeight: '1.8',
            fontWeight: 300
          }}>
            สตูดิโอรอยสักขาวดำระดับพรีเมียม ณ เชียงราย รังสรรค์งานศิลปะบนผิวหนังอย่างประณีตผ่านการจัดวางแบบร่วมสมัยและความปลอดภัยขั้นสูงสุด
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <Link to="/booking" className="btn btn-primary" style={{ borderRadius: '0' }}>
              <Calendar size={15} /> จองคิวสักออนไลน์
            </Link>
            <Link to="/portfolio" className="btn btn-outline" style={{ borderRadius: '0' }}>
              ดูผลงานแกลเลอรี
            </Link>
          </div>
        </div>
      </section>

      {/* 2. STATS (Minimalist & Clean) */}
      <section style={{ padding: '4rem 0', backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2.5rem',
            textAlign: 'center'
          }}>
            <div style={{ padding: '1rem' }}>
              <h3 style={{ fontSize: '2.2rem', fontWeight: '400', fontFamily: 'var(--font-serif)', marginBottom: '0.25rem' }}>10:00-23:30</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>เปิดให้บริการทุกวัน</p>
            </div>
            <div style={{ padding: '1rem' }}>
              <h3 style={{ fontSize: '2.2rem', fontWeight: '400', fontFamily: 'var(--font-serif)', marginBottom: '0.25rem' }}>100%</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>มาตรฐานปลอดเชื้อ</p>
            </div>
            <div style={{ padding: '1rem' }}>
              <h3 style={{ fontSize: '2.2rem', fontWeight: '400', fontFamily: 'var(--font-serif)', marginBottom: '0.25rem' }}>3 Artists</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>ช่างสักผู้เชี่ยวชาญ</p>
            </div>
            <div style={{ padding: '1rem' }}>
              <h3 style={{ fontSize: '2.2rem', fontWeight: '400', fontFamily: 'var(--font-serif)', marginBottom: '0.25rem' }}>Custom</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>ออกแบบลายเฉพาะคุณ</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ARTISTS SECTION */}
      <section id="artists" style={{ padding: '8rem 0', backgroundColor: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span style={{ fontSize: '0.8rem', letterSpacing: '0.3em', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>THE ARTISTS</span>
            <h2 style={{ fontSize: '3rem', marginTop: '0.5rem', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>
              ศิลปินผู้รังสรรค์ <span className="editorial-header">รอยสัก</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '1rem auto 0 auto', fontSize: '0.95rem', fontWeight: 300 }}>
              ทำความรู้จักกับศิลปินผู้ออกแบบลายเส้นและทักษะการลงเงาน้ำหนักหมึกระดับมืออาชีพ
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2.5rem'
          }}>
            {/* Artist 1 */}
            <div className="glass-panel" style={{ padding: '2.5rem', border: '1px solid var(--border-color)', borderRadius: '16px' }}>
              <div style={{
                width: '100%',
                height: '300px',
                marginBottom: '2rem',
                borderRadius: '8px',
                backgroundImage: 'url("https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }} />
              <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>ช่างบอม (Oat)</h3>
              <div style={{ display: 'inline-block', padding: '0.25rem 0.75rem', backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
                Founder / Owner
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '2rem' }}>
                เจ้าของร้านผู้เชี่ยวชาญศิลปะแนว Chicano และงาน Dark World ขาวดำ (Black & Grey) ที่มีเอกลักษณ์เฉพาะตัว
              </p>
              <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>สไตล์:</span> <strong style={{ color: 'var(--text-primary)', letterSpacing: '0.05em' }}>CHICANO, DARK WORLD BLACK & GREY</strong>
              </div>
            </div>

            {/* Artist 2 */}
            <div className="glass-panel" style={{ padding: '2.5rem', border: '1px solid var(--border-color)', borderRadius: '16px' }}>
              <div style={{
                width: '100%',
                height: '300px',
                marginBottom: '2rem',
                borderRadius: '8px',
                backgroundImage: 'url("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }} />
              <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>ช่างบาส (Bas)</h3>
              <div style={{ display: 'inline-block', padding: '0.25rem 0.75rem', backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
                DARKWORK SPECIALIST
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '2rem' }}>
                ช่างสักแนว Blackwork และ Darkwork Demon Alien รวมถึงงานออกแบบ Font ตัวอักษรที่มีความดุดันและเป็นเอกลักษณ์
              </p>
              <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>สไตล์:</span> <strong style={{ color: 'var(--text-primary)', letterSpacing: '0.05em' }}>BLACKWORK, DARKWORK DEMON ALIEN, FONT</strong>
              </div>
            </div>

            {/* Artist 3 */}
            <div className="glass-panel" style={{ padding: '2.5rem', border: '1px solid var(--border-color)', borderRadius: '16px' }}>
              <div style={{
                width: '100%',
                height: '300px',
                marginBottom: '2rem',
                borderRadius: '8px',
                backgroundImage: 'url("https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }} />
              <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>ช่างหอย (Hoy)</h3>
              <div style={{ display: 'inline-block', padding: '0.25rem 0.75rem', backgroundColor: 'var(--bg-secondary)', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
                JAPANESE STYLE SPECIALIST
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '2rem' }}>
                ช่างสักผู้เชี่ยวชาญงานสักแนวญี่ปุ่น (Japan Style) เน้นการลงเส้นที่พลิ้วไหวและลวดลายที่เป็นเอกลักษณ์แบบฉบับญี่ปุ่นแท้
              </p>
              <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>สไตล์:</span> <strong style={{ color: 'var(--text-primary)', letterSpacing: '0.05em' }}>JAPANESE STYLE</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      {/* 4. SAFETY & HYGIENE (Editorial / Minimal industrial) */}
      <section style={{
        padding: '8rem 0',
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div className="container">
          <div className="grid-12">
            <div style={{ gridColumn: 'span 7' }}>
              <span style={{ fontSize: '0.8rem', letterSpacing: '0.3em', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>STUDIO SAFETY</span>
              <h2 style={{ fontSize: '3rem', marginTop: '0.5rem', fontFamily: 'var(--font-serif)', marginBottom: '2rem', fontWeight: 500 }}>
                สุขอนามัยมาตรฐาน <span className="editorial-header">การแพทย์</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', lineHeight: '1.7', fontWeight: 300 }}>
                157 TATTOO ควบคุมมาตรฐานความสะอาด 100% อุปกรณ์สักที่สัมผัสผิวหนัง (เข็ม ถ้วยหมึก แผ่นรอง) จะเป็นแบบใช้งานครั้งเดียวทิ้ง (Single-Use) ทั้งหมด และผ่านการแกะห่อฆ่าเชื้อโรคใหม่แกะกล่องต่อหน้าลูกค้าเท่านั้น
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <CheckCircle size={18} style={{ color: 'var(--text-primary)', marginTop: '0.2rem', flexShrink: 0 }} />
                  <div>
                    <h4 style={{ color: 'var(--text-primary)', fontWeight: 500, fontSize: '1rem' }}>สีสักมาตรฐานการนำเข้าจากต่างประเทศ</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 300 }}>ใช้สีสักยี่ห้อแท้ ปลอดสารพิษโลหะหนัก เพื่อสุขภาพผิวที่ดีและสีคมชัดถาวร</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <CheckCircle size={18} style={{ color: 'var(--text-primary)', marginTop: '0.2rem', flexShrink: 0 }} />
                  <div>
                    <h4 style={{ color: 'var(--text-primary)', fontWeight: 500, fontSize: '1rem' }}>ทำความสะอาดอบโอโซนทุกเซสชัน</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 300 }}>ทำความสะอาดพื้นผิวสัมผัส เตียง อุปกรณ์ด้วยน้ำยาฆ่าเชื้อเกรดโรงพยาบาลทุกครั้ง</p>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ gridColumn: 'span 5' }}>
              <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: '16px', borderLeft: '3px solid var(--text-primary)' }}>
                <h3 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>
                  <ShieldAlert size={20} />
                  กฎระเบียบผู้ใช้บริการ
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.9rem', fontWeight: 300, color: 'var(--text-secondary)' }}>
                  <li style={{ display: 'flex', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>01 /</span>
                    <span>ผู้ใช้บริการต้องมีอายุ 18 ปีบริบูรณ์ขึ้นไป</span>
                  </li>
                  <li style={{ display: 'flex', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>02 /</span>
                    <span>งดแอลกอฮอล์ ของมึนเมา หรือยาแก้ปวดกลุ่มแอสไพรินอย่างน้อย 24 ชม.</span>
                  </li>
                  <li style={{ display: 'flex', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>03 /</span>
                    <span>นอนหลับพักผ่อนให้เพียงพอ 8 ชม. ทานอาหารให้อิ่มก่อนเริ่มสัก</span>
                  </li>
                  <li style={{ display: 'flex', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>04 /</span>
                    <span>โปรดแจ้งโรคประจำตัว ภูมิแพ้ หรือภาวะตั้งครรภ์ให้ช่างสักทราบล่วงหน้า</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <section style={{ padding: '8rem 0', textAlign: 'center', position: 'relative' }}>
        <div className="container">
          <span style={{ fontSize: '0.85rem', letterSpacing: '0.35em', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>157 TATTOO</span>
          <h2 style={{ fontSize: '3rem', margin: '0.75rem 0 2rem 0', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>
            ร่วมรังสรรค์ <span className="editorial-header">เรื่องราวขาวดำ</span> บนผิวหนังคุณ
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '550px', margin: '0 auto 3rem auto', lineHeight: '1.8', fontWeight: 300 }}>
            ส่งรายละเอียดลาย ร่างแบบ ตำแหน่ง ขนาดความกว้างที่ต้องการ ช่างสักจะทำการประเมินรูปร่างทางกายภาพและแจ้งรายละเอียดเงินมัดจำเพื่อล็อคคิวทันที
          </p>
          <Link to="/booking" className="btn btn-primary" style={{ padding: '1rem 2.5rem', borderRadius: '0' }}>
            <Compass size={16} /> เริ่มจองคิวออนไลน์
          </Link>
        </div>
      </section>
    </div>
  );
};
