# รายการภารกิจปรับปรุงดีไซน์ (Luxury Monochrome Editorial UI/UX)

- [ ] **Step 1: ปรับปรุงโครงสร้างสไตล์ชีทส่วนกลาง (CSS Refactoring)**
  - [ ] อัปเดต `index.css` นำเข้าฟอนต์ Cormorant Garamond, Inter, Noto Sans Thai
  - [ ] กำหนดตัวแปร CSS สำหรับธีมสว่าง/มืด (Light/Dark Mode Monochrome Colors)
  - [ ] ออกแบบมุมโค้ง 16px, เส้นขอบบาง 1px, และปุ่มสไตล์นิตยสารขาวดำ (Black Background, White Border)

- [ ] **Step 2: ระบบจัดการธีมสี (Theme Management Implementation)**
  - [ ] ปรับปรุง `AuthContext.tsx` ให้มีฟังก์ชัน `theme` และ `toggleTheme` และบันทึกใน `localStorage`
  - [ ] อัปเดตจุดเปลี่ยนสไตล์ตามการปรับของระบบหรือบราว์เซอร์

- [ ] **Step 3: ปรับปรุงโครงสร้างแถบนำทางและเลย์เอาต์ระบบ (Layout Refactoring)**
  - [ ] ปรับดีไซน์ `Navbar.tsx` เป็นแบบ Minimalist พร้อมปุ่มสลับธีมสี
  - [ ] ติดตั้งฟอนต์และช่องว่างขนาดใหญ่ (Premium White Space)

- [ ] **Step 4: ปรับโฉมหน้าฝั่งลูกค้า (Customer Pages Redesign)**
  - [ ] ปรับโฉมหน้าแรก `Home.tsx` เป็นสไตล์นิตยสารแฟชั่นหรูหรา และรูปช่างแบบขาวดำคอนทราสต์จัดจ้าน
  - [ ] ปรับโฉมหน้าคลังรูปภาพ `Portfolio.tsx` เป็นสไตล์แกลเลอรีวิจิตรศิลป์ (Fine Art Gallery)
  - [ ] ปรับหน้าฟอร์มจองคิว `Booking.tsx` และแดชบอร์ดประวัติการจอง `CustomerDashboard.tsx` ให้ใช้มุมโค้ง 16px และเส้นสายที่บางเรียบหรู

- [ ] **Step 5: ปรับโฉมหน้าหลังบ้านช่างสัก (Artist Backoffice Redesign)**
  - [ ] ปรับปรุงเลย์เอาต์ `ArtistDashboard.tsx` ให้ใช้ Fixed Sidebar ทางฝั่งซ้ายมือสำหรับจอคอมพิวเตอร์ และ Drawer สำหรับจอมือถือ
  - [ ] จัดระเบียบตารางและแบบฟอร์มให้ใช้คลาส Monochrome และมุมโค้ง 16px

- [ ] **Step 6: การตรวจสอบความสมบูรณ์และทดสอบการรันระบบ (Build & RWD Verification)**
  - [ ] ทดสอบการสลับธีมสีและ RWD บนโทรศัพท์มือถือ
  - [ ] รันคำสั่ง `npm run build` เพื่อตรวจสอบความถูกต้องของระบบ
