import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { supabase } from '../supabase';
import { Eye, User, Brush } from 'lucide-react';

interface PortfolioItem {
  id: string;
  title: string;
  style: string;
  description: string;
  image_url: string;
  profiles?: {
    full_name: string;
  } | null;
  artist_id?: string;
}

// High-quality mock portfolios styled as black & grey art
const MOCK_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'mock-1',
    title: 'Chicano Clown Girl Portrait',
    style: 'Chicano',
    description: 'งานสักพอร์ตเทรตสไตล์ Chicano ดั้งเดิม โดดเด่นด้วยรายละเอียดการสบตาเงาเข้มและการไล่น้ำหนักหมึกเงาเทาที่นุ่มนวล',
    image_url: 'https://images.unsplash.com/photo-1590246814883-57c511e76523?q=80&w=500',
    profiles: { full_name: 'ช่างบอม (Oat)' }
  },
  {
    id: 'mock-2',
    title: 'Gothic 157 Script Custom Lettering',
    style: 'Dark World',
    description: 'งานตัวอักษรโกธิคประดิษฐ์เส้นคมชัด ออกแบบโค้งรับกับช่วงไหปลาร้าและอกซ้ายของลูกค้าโดยเฉพาะ',
    image_url: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=500',
    profiles: { full_name: 'ช่างบอม (Oat)' }
  },
  {
    id: 'mock-3',
    title: 'Dark Realism Rose Shading',
    style: 'Blackwork',
    description: 'ดอกกุหลาบและหนามแรเงาเข้มสามมิติ งานแรเงาขาวดำแบบเหมือนจริงบนต้นแขนซ้าย',
    image_url: 'https://images.unsplash.com/photo-1550537687-c91072c4792d?q=80&w=500',
    profiles: { full_name: 'ช่างบอม (Oat)' }
  },
  {
    id: 'mock-4',
    title: 'Fine Line Sacred Geometry',
    style: 'Japanese',
    description: 'งานสักลายเส้นบางพิเศษ (Fine Line) สะท้อนสัญลักษณ์ความสมมาตรทางคณิตศาสตร์สไตล์มินิมอลอุตสาหกรรม',
    image_url: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=500',
    profiles: { full_name: 'ช่างบาส (Bas)' }
  },
  {
    id: 'mock-5',
    title: 'Chicano Lowrider Low-Key Shading',
    style: 'Chicano',
    description: 'งานสักรูปรถยนต์ Lowrider คลาสสิก ไล่ระนาบแสงสะท้อนบนฝากระโปรงรถยนต์สไตล์เรียลลิสม์ขาวดำ',
    image_url: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=500',
    profiles: { full_name: 'ช่างบอม (Oat)' }
  },
  {
    id: 'mock-6',
    title: 'Botanical Fern Fine-line',
    style: 'Japanese',
    description: 'ลายเส้นใบไม้จิ๋วแสนเรียบง่าย ไล่น้ำหนักความหนาบางของใบให้ดูพริ้วไหวอย่างธรรมชาติสำหรับต้นคอด้านหลัง',
    image_url: 'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?q=80&w=500',
    profiles: { full_name: 'ช่างบาส (Bas)' }
  }
];

const CATEGORIES = ['All', 'Chicano', 'Dark World', 'Blackwork', 'Darkwork Demon Alien', 'Font', 'Japanese'];

export const Portfolio: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialStyle = searchParams.get('style');
  
  const getInitialCategory = () => {
    if (!initialStyle) return 'All';
    const mapping: Record<string, string> = {
      'chicano': 'Chicano',
      'darkworld': 'Dark World',
      'blackwork': 'Blackwork',
      'darkwork': 'Darkwork Demon Alien',
      'font': 'Font',
      'japanese': 'Japanese',
      'japan': 'Japanese'
    };
    return mapping[initialStyle.toLowerCase()] || 'All';
  };

  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<PortfolioItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(getInitialCategory());
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('portfolio')
          .select(`
            id,
            title,
            style,
            description,
            image_url,
            artist_id,
            profiles(full_name)
          `);

        if (error) {
          console.warn('Error fetching portfolio, falling back to mock:', error);
          setItems(MOCK_PORTFOLIO);
        } else if (data && data.length > 0) {
          const formattedData = data.map((item: any) => ({
            ...item,
            profiles: item.profiles ? { full_name: item.profiles.full_name } : null
          })) as PortfolioItem[];
          setItems(formattedData);
        } else {
          setItems(MOCK_PORTFOLIO);
        }
      } catch (err) {
        console.error(err);
        setItems(MOCK_PORTFOLIO);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredItems(items);
    } else {
      setFilteredItems(items.filter(item => item.style.toLowerCase() === selectedCategory.toLowerCase()));
    }
  }, [selectedCategory, items]);

  return (
    <div style={{ padding: '6rem 0', minHeight: '85vh', backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        
        {/* Title (Editorial style) */}
        <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
          <span style={{ fontSize: '0.85rem', letterSpacing: '0.3em', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
            NARRATIVE IN INK
          </span>
          <h2 style={{ fontSize: '3rem', fontFamily: 'var(--font-serif)', marginTop: '0.5rem', fontWeight: 500 }}>
            ผลงานสัก <span className="editorial-header">157 TATTOO</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '1rem auto 0 auto', fontSize: '0.95rem', fontWeight: 300 }}>
            นำเสนอผลงานสักระดับพรีเมียม ถ่ายทอดตัวตนของคุณผ่านศิลปะบนเรือนร่าง
          </p>
        </div>

        {/* Filter Buttons (Minimal Pill style) */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
          marginBottom: '4rem'
        }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-outline'}`}
              style={{
                padding: '0.45rem 1.5rem',
                fontSize: '0.8rem',
                borderRadius: '0', // Square Editorial style
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              {cat === 'All' ? 'ทั้งหมด' : cat}
            </button>
          ))}
        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="spinner" />
        ) : (
          /* Portfolio Grid (High Contrast Fine Bas layout) */
          <div className="responsive-grid">
            {filteredItems.map(item => (
              <div
                key={item.id}
                className="glass-panel glass-panel-hover"
                style={{
                  overflow: 'hidden',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '16px',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-secondary)'
                }}
                onClick={() => setSelectedItem(item)}
              >
                {/* Image Wrapper */}
                <div style={{
                  position: 'relative',
                  width: '100%',
                  paddingTop: '100%', // 1:1 Aspect Ratio
                  overflow: 'hidden',
                  backgroundColor: '#000000'
                }}>
                  <img
                    src={item.image_url}
                    alt={item.title}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                                            transition: 'transform var(--transition-normal)'
                    }}
                    className="portfolio-img-hover"
                  />
                  {/* Hover Overlay */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0, 0, 0, 0.4)',
                    opacity: 0,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    transition: 'var(--transition-normal)'
                  }} className="portfolio-overlay">
                    <span className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.75rem', borderRadius: '0' }}>
                      <Eye size={14} /> ดูรายละเอียด
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                      <span className="badge badge-pending" style={{ fontSize: '0.7rem', borderRadius: '2px', backgroundColor: 'var(--divider-color)', color: 'var(--text-primary)' }}>
                        {item.style}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <User size={12} /> {item.profiles?.full_name.split(' ')[0] || 'ช่างสัก'}
                      </span>
                    </div>
                    <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>
                      {item.title}
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal Detail View (Bas Gallery style) */}
        {selectedItem && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 2000,
            padding: '1.5rem'
          }} onClick={() => setSelectedItem(null)}>
            <div className="glass-panel" style={{
              width: '100%',
              maxWidth: '850px',
              maxHeight: '90vh',
              overflowY: 'auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 0,
              borderRadius: '16px',
              border: '1px solid var(--border-color)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.8)'
            }} onClick={(e) => e.stopPropagation()}>
              
              {/* Image Column */}
              <div style={{ width: '100%', display: 'flex', alignItems: 'center', backgroundColor: '#000000', overflow: 'hidden' }}>
                <img
                  src={selectedItem.image_url}
                  alt={selectedItem.title}
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: '550px',
                    objectFit: 'contain',
                    }}
                />
              </div>

              {/* Text Column (Luxury Editorial) */}
              <div style={{ padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: 'var(--bg-secondary)' }}>
                <div>
                  <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                    <span className="badge badge-pending" style={{ borderRadius: '2px', backgroundColor: 'var(--divider-color)', color: 'var(--text-primary)' }}>
                      {selectedItem.style}
                    </span>
                    <span className="badge badge-approved" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', borderRadius: '2px', backgroundColor: 'var(--divider-color)', color: 'var(--text-primary)' }}>
                      <Brush size={12} /> {selectedItem.profiles?.full_name || 'ช่างสักประจำร้าน'}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '2rem', color: 'var(--text-primary)', fontFamily: 'var(--font-serif)', marginBottom: '1.25rem', fontWeight: 500 }}>
                    {selectedItem.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '0.95rem', fontWeight: 300 }}>
                    {selectedItem.description || 'คำอธิบายผลงานสักชิ้นประณีตโดยศิลปินประจำร้าน 157 TATTOO'}
                  </p>
                </div>

                <div style={{ marginTop: '3.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <button onClick={() => setSelectedItem(null)} className="btn btn-outline" style={{ width: '100%', borderRadius: '0' }}>
                    ปิดหน้าต่าง
                  </button>
                  <Link to="/booking" onClick={() => setSelectedItem(null)} className="btn btn-primary" style={{ width: '100%', borderRadius: '0' }}>
                    จองสักลายสไตล์นี้
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      <style>{`
        .glass-panel-hover:hover .portfolio-img-hover {
          transform: scale(1.05);
        }
        .glass-panel-hover:hover .portfolio-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </div>
  );
};
