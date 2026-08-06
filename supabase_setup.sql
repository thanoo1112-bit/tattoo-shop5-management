-- ==========================================
-- 157 TATTOO - DATABASE SETUP SCRIPT
-- Copy and run this script in the Supabase SQL Editor
-- ==========================================

-- 1. CLEANUP (Optional - only if starting over)
-- drop trigger if exists on_auth_user_created on auth.users;
-- drop function if exists public.handle_new_user();
-- drop table if exists public.bookings;
-- drop table if exists public.portfolio;
-- drop table if exists public.profiles;

-- 2. CREATE PROFILES TABLE (Common for Artists & Customers)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null,
  role text not null default 'customer'::text, -- 'customer' or 'artist'
  bio text, -- (Artist only)
  specialties text[], -- (Artist only) e.g., ['Chicano Black & Grey', 'Lettering']
  avatar_url text,
  instagram_username text, -- (Artist only)
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  
  constraint chk_role check (role in ('customer', 'artist'))
);

-- Enable RLS for profiles
alter table public.profiles enable row level security;

-- 3. CREATE PORTFOLIO TABLE
create table public.portfolio (
  id uuid default gen_random_uuid() primary key,
  artist_id uuid references public.profiles(id) on delete cascade not null,
  image_url text not null,
  title text not null,
  style text not null,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for portfolio
alter table public.portfolio enable row level security;

-- 4. CREATE BOOKINGS TABLE
create table public.bookings (
  id uuid default gen_random_uuid() primary key,
  customer_id uuid references public.profiles(id) on delete cascade not null,
  artist_id uuid references public.profiles(id) on delete set null,
  customer_name text not null,
  customer_phone text not null,
  customer_line_id text,
  customer_email text,
  medical_info text,
  tattoo_description text not null,
  tattoo_placement text not null,
  tattoo_size text not null,
  reference_image_url text,
  placement_image_url text,
  booking_date date not null,
  booking_time text not null,
  status text default 'pending'::text not null, -- 'pending', 'approved', 'rejected', 'completed', 'cancelled'
  deposit_amount numeric default 0 not null,
  artist_notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  
  constraint unique_artist_booking_slot unique (artist_id, booking_date, booking_time),
  constraint chk_status check (status in ('pending', 'approved', 'rejected', 'completed', 'cancelled'))
);

-- Enable RLS for bookings
alter table public.bookings enable row level security;

-- 5. PROFILE AUTOMATION TRIGGER ON USER SIGNUP
-- Automatically creates a profile when a new user signs up via Supabase Auth
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, role, avatar_url, bio, specialties, instagram_username)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', 'ลูกค้าทั่วไป'),
    coalesce(new.raw_user_meta_data->>'role', 'customer'),
    new.raw_user_meta_data->>'avatar_url',
    new.raw_user_meta_data->>'bio',
    array_to_json(coalesce(new.raw_user_meta_data->'specialties', '[]'::json))::text[],
    new.raw_user_meta_data->>'instagram_username'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 6. ROW LEVEL SECURITY (RLS) POLICIES

-- Profiles Policies
create policy "Anyone can view profiles" on public.profiles
  for select using (true);

create policy "Users can update their own profile" on public.profiles
  for update using (auth.uid() = id);

-- Portfolio Policies
create policy "Anyone can view portfolio" on public.portfolio
  for select using (true);

create policy "Artists can manage portfolio" on public.portfolio
  for all using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'artist'
    )
  );

-- Bookings Policies
create policy "Customers can view their own bookings" on public.bookings
  for select using (auth.uid() = customer_id);

create policy "Customers can create bookings" on public.bookings
  for insert with check (auth.uid() = customer_id);

create policy "Customers can update their own pending bookings to cancel" on public.bookings
  for update using (auth.uid() = customer_id)
  with check (
    status = 'cancelled' and (select status from public.bookings where id = bookings.id) = 'pending'
  );

create policy "Artists can view all bookings assigned to them" on public.bookings
  for select using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'artist'
    )
  );

create policy "Artists can update bookings assigned to them" on public.bookings
  for update using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'artist'
    )
  );
