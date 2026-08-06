import { createClient } from '@supabase/supabase-js';

const realUrl = import.meta.env.VITE_SUPABASE_URL || '';
const realKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Detect if we should run in demo/mock mode
const isMockMode =
  !realUrl ||
  !realKey ||
  realUrl.includes('your-project-id') ||
  realUrl.includes('placeholder');

let supabaseInstance: any;

if (isMockMode) {
  console.warn(
    '157 TATTOO: Running in Local Demo Mode. Supabase environment variables are missing.'
  );

  // Mock authentication states
  let currentSessionUser: any = null;
  try {
    const saved = localStorage.getItem('157_mock_user');
    if (saved) {
      currentSessionUser = JSON.parse(saved);
    }
  } catch (e) {
    console.error('Error loading mock user:', e);
  }

  const authStateListeners: any[] = [];

  const setMockSessionUser = (user: any) => {
    currentSessionUser = user;
    if (user) {
      localStorage.setItem('157_mock_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('157_mock_user');
    }
  };

  const triggerAuthStateChange = (event: string, session: any) => {
    authStateListeners.forEach((listener) => listener(event, session));
  };

  const mockAuth = {
    getSession: async () => {
      return {
        data: {
          session: currentSessionUser
            ? { user: currentSessionUser, access_token: 'mock-token' }
            : null,
        },
        error: null,
      };
    },
    onAuthStateChange: (callback: any) => {
      authStateListeners.push(callback);
      // Immediately trigger initial state
      callback('SIGNED_IN', currentSessionUser ? { user: currentSessionUser } : null);
      return {
        data: {
          subscription: {
            unsubscribe: () => {
              const index = authStateListeners.indexOf(callback);
              if (index > -1) authStateListeners.splice(index, 1);
            },
          },
        },
      };
    },
    signInWithPassword: async ({ email }: { email: string }) => {
      // Mock login: Determine role from email
      const isAdmin = email.includes('oat');
      const isArtist = email.includes('artist') || email.includes('art') || email.includes('kao');
      
      const role = isAdmin ? 'admin' : isArtist ? 'artist' : 'customer';
      const fullName = isAdmin ? 'ช่างโอ๊ต (Oat/Owner)' : isArtist ? (email.includes('art') ? 'ช่างอาร์ต (Art)' : 'ช่างเก้า (Kao)') : 'สมชาย รักดี';
      const mockUser = {
        id: isAdmin ? 'artist-oat-uuid' : isArtist ? (email.includes('art') ? 'artist-art-uuid' : 'artist-kao-uuid') : 'cust-somchai-uuid',
        email,
        user_metadata: {
          full_name: fullName,
          role: role,
        },
      };
      setMockSessionUser(mockUser);
      const session = { user: mockUser, access_token: 'mock-token' };
      triggerAuthStateChange('SIGNED_IN', session);
      return { data: { user: mockUser, session }, error: null };
    },
    signUp: async ({ email, options }: any) => {
      const role = options?.data?.role || 'customer';
      const fullName = options?.data?.full_name || 'ลูกค้าทั่วไป';
      const mockUser = {
        id: role === 'artist' ? 'artist-oat-uuid' : 'cust-somchai-uuid',
        email,
        user_metadata: { full_name: fullName, role },
      };
      setMockSessionUser(mockUser);
      const session = { user: mockUser, access_token: 'mock-token' };
      triggerAuthStateChange('SIGNED_IN', session);
      return { data: { user: mockUser, session }, error: null };
    },
    signOut: async () => {
      setMockSessionUser(null);
      triggerAuthStateChange('SIGNED_OUT', null);
      return { error: null };
    },
  };

  const mockStorage = {
    from: () => ({
      upload: async () => ({ data: {}, error: null }),
      getPublicUrl: () => ({
        data: {
          publicUrl:
            'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=300',
        },
      }),
    }),
  };

  // Mock table queries
  supabaseInstance = {
    auth: mockAuth,
    storage: mockStorage,
    from: (table: string) => {
      return {
        select: () => ({
          eq: (_field: string, value: string) => ({
            single: async () => {
              if (table === 'profiles') {
                const isAdmin = value.includes('oat') || value === 'artist-oat-uuid';
                const isArtist = value.includes('artist') || value.includes('art') || value.includes('kao') || value === 'artist-art-uuid' || value === 'artist-kao-uuid';
                const isStaff = isAdmin || isArtist;
                return {
                  data: {
                    id: value,
                    full_name: isAdmin ? 'ช่างโอ๊ต (Oat/Owner)' : isArtist ? (value.includes('art') ? 'ช่างอาร์ต (Art)' : 'ช่างเก้า (Kao)') : 'สมชาย รักดี',
                    role: isAdmin ? 'admin' : isArtist ? 'artist' : 'customer',
                    bio: isAdmin
                      ? 'เจ้าของร้านและช่างสักหลัก ถนัดแนว Chicano & Realism'
                      : isArtist
                      ? 'ช่างสักประจำร้าน 157 TATTOO'
                      : null,
                    specialties: isStaff ? ['Chicano', 'Black & Grey'] : null,
                  },
                  error: null,
                };
              }
              return { data: null, error: null };
            },
          }),
          order: () => Promise.resolve({ data: [], error: null }),
        }),
        insert: async () => ({ error: null }),
        update: () => ({
          eq: async () => ({ error: null }),
        }),
      };
    },
  };
} else {
  supabaseInstance = createClient(realUrl, realKey);
}

export const supabase = supabaseInstance;
