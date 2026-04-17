# Vendor Dashboard Mobile App — V1 Full Spec

## Overview
Full-featured mobile vendor dashboard for barcode management, batch tracking, delivery monitoring, and reporting. Single HTML per page, Vue 3 + Tailwind CDN, mock JSON data.

## Tech Stack
- Vue 3 (CDN, Composition API)
- Tailwind CSS (CDN)
- Inter font (Google Fonts)
- Inline SVG icons
- LocalStorage for mock data persistence
- Single folder, multi-page HTML

## Design System
- **Primary gradient:** #B71C1C → #E91E63 (crimson to pink)
- **Accent colors:** Orange #F57C00, Green #2E7D32, Blue #1565C0, Pink #E91E63
- **Background:** #F5F5F5
- **Cards:** white, rounded-2xl, shadow-sm
- **Font:** Inter
- **Mobile:** max-width 430px, centered on desktop

## Mock Data (shared data.js file)

### User Profile
```json
{
  "id": "V-001",
  "name": "Riza Masykur",
  "email": "riza@vendor.com",
  "phone": "081234567890",
  "company": "PT Maju Bersama",
  "role": "Vendor Manager",
  "avatar": "https://ui-avatars.com/api/?name=Riza+Masykur&background=B71C1C&color=fff&size=128",
  "joinDate": "2024-01-15",
  "verified": true
}
```

### Notifications
```json
[
  {"id": 1, "type": "sync", "title": "Sinkronisasi selesai", "message": "Batch A-102 berhasil disinkronkan", "time": "2 menit lalu", "read": false},
  {"id": 2, "type": "delivery", "title": "Pengiriman dikonfirmasi", "message": "DO-99821 telah dikonfirmasi oleh gudang", "time": "15 menit lalu", "read": false},
  {"id": 3, "type": "alert", "title": "Barcode mismatch", "message": "3 barcode tidak cocok pada Batch B-205", "time": "1 jam lalu", "read": true},
  {"id": 4, "type": "system", "title": "Update sistem", "message": "Versi 1.2.0 tersedia untuk diperbarui", "time": "3 jam lalu", "read": true},
  {"id": 5, "type": "sync", "title": "Gagal sinkron", "message": "Batch C-310 gagal tersinkronisasi, coba lagi", "time": "5 jam lalu", "read": true}
]
```

### Batches
```json
[
  {"id": "A-102", "name": "Batch A-102", "status": "syncing", "barcodeCount": 320, "progress": 72, "lastSync": "2 menit lalu", "vendor": "PT Maju Bersama", "createdAt": "2024-03-15"},
  {"id": "B-205", "name": "Batch B-205", "status": "error", "barcodeCount": 150, "progress": 45, "lastSync": "1 jam lalu", "vendor": "PT Maju Bersama", "createdAt": "2024-03-14"},
  {"id": "C-310", "name": "Batch C-310", "status": "completed", "barcodeCount": 500, "progress": 100, "lastSync": "3 jam lalu", "vendor": "PT Maju Bersama", "createdAt": "2024-03-13"},
  {"id": "D-412", "name": "Batch D-412", "status": "pending", "barcodeCount": 200, "progress": 0, "lastSync": "Belum sinkron", "vendor": "PT Maju Bersama", "createdAt": "2024-03-12"},
  {"id": "E-518", "name": "Batch E-518", "status": "completed", "barcodeCount": 420, "progress": 100, "lastSync": "1 hari lalu", "vendor": "PT Maju Bersama", "createdAt": "2024-03-11"}
]
```

### Tasks/Jobs
```json
[
  {"id": "T-001", "title": "Sinkronisasi Batch A-102", "type": "sync", "status": "proses", "description": "320 barcode sedang diverifikasi ke server pusat.", "progress": 72, "estimasi": "14:30", "itemCount": 320},
  {"id": "T-002", "title": "Validasi SJ Vendor 08", "type": "validation", "status": "ready", "description": "Pengecekan dokumen dan barcode mismatch sebelum submit.", "progress": 100, "estimasi": "14:40", "itemCount": 12},
  {"id": "T-003", "title": "Pengiriman DO-99821", "type": "delivery", "status": "pending", "description": "Menunggu konfirmasi akhir sebelum barcode dinyatakan valid.", "progress": 0, "estimasi": "15:00", "itemCount": 85},
  {"id": "T-004", "title": "Scan Ulang Batch B-205", "type": "scan", "status": "proses", "description": "Re-scan 3 barcode yang mismatch.", "progress": 33, "estimasi": "14:50", "itemCount": 3},
  {"id": "T-005", "title": "Laporan Harian", "type": "report", "status": "ready", "description": "Generate laporan aktivitas barcode hari ini.", "progress": 100, "estimasi": "16:00", "itemCount": 1}
]
```

### Scan History
```json
[
  {"id": "S-001", "barcode": "BC-20240315-001", "batch": "A-102", "status": "valid", "scannedAt": "14:25", "product": "Produk Alpha 500ml"},
  {"id": "S-002", "barcode": "BC-20240315-002", "batch": "A-102", "status": "valid", "scannedAt": "14:23", "product": "Produk Beta 1L"},
  {"id": "S-003", "barcode": "BC-20240315-003", "batch": "B-205", "status": "mismatch", "scannedAt": "14:20", "product": "Produk Gamma 250ml"},
  {"id": "S-004", "barcode": "BC-20240315-004", "batch": "A-102", "status": "valid", "scannedAt": "14:18", "product": "Produk Delta 750ml"},
  {"id": "S-005", "barcode": "BC-20240315-005", "batch": "B-205", "status": "duplicate", "scannedAt": "14:15", "product": "Produk Epsilon 500ml"},
  {"id": "S-006", "barcode": "BC-20240315-006", "batch": "C-310", "status": "valid", "scannedAt": "14:10", "product": "Produk Zeta 1L"},
  {"id": "S-007", "barcode": "BC-20240315-007", "batch": "A-102", "status": "valid", "scannedAt": "14:05", "product": "Produk Eta 250ml"},
  {"id": "S-008", "barcode": "BC-20240315-008", "batch": "D-412", "status": "pending", "scannedAt": "14:00", "product": "Produk Theta 500ml"}
]
```

### Reports
```json
[
  {"id": "R-001", "title": "Laporan Harian - 15 Mar 2024", "type": "daily", "date": "2024-03-15", "totalScans": 245, "validScans": 230, "errorScans": 15, "status": "generated"},
  {"id": "R-002", "title": "Laporan Mingguan - W11 2024", "type": "weekly", "date": "2024-03-11", "totalScans": 1520, "validScans": 1480, "errorScans": 40, "status": "generated"},
  {"id": "R-003", "title": "Laporan Bulanan - Feb 2024", "type": "monthly", "date": "2024-02-01", "totalScans": 6200, "validScans": 6050, "errorScans": 150, "status": "generated"},
  {"id": "R-004", "title": "Laporan Harian - 14 Mar 2024", "type": "daily", "date": "2024-03-14", "totalScans": 198, "validScans": 190, "errorScans": 8, "status": "generated"}
]
```

### Delivery Orders
```json
[
  {"id": "DO-99821", "destination": "Gudang Jakarta Utara", "status": "pending", "itemCount": 85, "driver": "Ahmad Supardi", "vehicle": "B 1234 XYZ", "estimatedArrival": "15:00", "barcodeVerified": false},
  {"id": "DO-99820", "destination": "Gudang Tangerang", "status": "delivered", "itemCount": 120, "driver": "Budi Santoso", "vehicle": "B 5678 ABC", "estimatedArrival": "12:00", "barcodeVerified": true},
  {"id": "DO-99819", "destination": "Gudang Bekasi", "status": "in_transit", "itemCount": 95, "driver": "Candra Wijaya", "vehicle": "B 9012 DEF", "estimatedArrival": "16:30", "barcodeVerified": true}
]
```

## Pages

### 1. index.html — Dashboard (Home) ✅ EXISTS
- Header with avatar, greeting, notification bell (links to notifications.html)
- Sync card
- Menu grid (4 buttons → link to respective pages)
- Active tasks list → links to tasks.html
- Bottom nav (Home active)

### 2. notifications.html — Notifications
- Header: back arrow + "Notifikasi" + mark all read button
- Filter tabs: Semua | Belum dibaca | Sinkron | Pengiriman | Sistem
- Notification cards with:
  - Icon (colored circle based on type)
  - Title, message, time
  - Unread indicator (blue dot)
  - Swipe to delete (or delete button)
- Empty state if no notifications
- Bottom nav (none active or Home)

### 3. scan.html — Barcode Scanner
- Header: back arrow + "Scan Barcode"
- Camera viewport area (mock: dark rectangle with scan line animation)
- "Arahkan kamera ke barcode" instruction text
- Manual input button (opens text field to type barcode)
- Flash toggle button, gallery button
- Recent scans list below camera area
- Each scan result card: barcode number, product name, status badge (valid/mismatch/duplicate)
- Bottom nav (Scan active)

### 4. scan-result.html — Scan Result Detail
- Header: back arrow + "Hasil Scan"
- Large status indicator (checkmark green for valid, X red for error)
- Barcode number (large, bold)
- Product info card: name, batch, category
- Status details card
- Action buttons: "Scan Lagi", "Lihat Batch", "Laporkan Masalah"

### 5. batches.html — Batch Management
- Header: back arrow + "Kelola Batch"
- Search bar with filter dropdown (All, Syncing, Completed, Error, Pending)
- Stats row: Total Batch, Tersinkron, Error (3 mini cards)
- Batch list cards:
  - Batch ID, barcode count
  - Status badge (syncing/completed/error/pending)
  - Progress bar (if syncing)
  - Last sync time
  - Tap → batch-detail.html
- FAB button: "+ Batch Baru"
- Bottom nav

### 6. batch-detail.html — Batch Detail
- Header: back arrow + Batch ID
- Status card (large, colored based on status)
- Info grid: Barcode Count, Progress, Last Sync, Created Date
- Barcode list (scrollable): each barcode with status icon
- Action buttons: "Sinkronkan", "Export", "Hapus Batch"
- Activity log timeline

### 7. tasks.html — Task List
- Header: back arrow + "Tugas Aktif"
- Filter tabs: Semua | Proses | Ready | Pending
- Task cards (same design as dashboard but full list)
- Each card tappable → task-detail.html
- Bottom nav (Task active)

### 8. task-detail.html — Task Detail
- Header: back arrow + task title
- Large status badge
- Progress section (circular progress or bar)
- Detail info: type, estimasi, item count
- Description
- Action buttons based on status:
  - Proses: "Batalkan", "Lihat Detail"
  - Ready: "Submit", "Review"
  - Pending: "Mulai", "Batalkan"
- Activity timeline

### 9. reports.html — Laporan (Reports)
- Header: back arrow + "Laporan"
- Date range picker (from-to)
- Report type tabs: Harian | Mingguan | Bulanan
- Summary cards: Total Scan, Valid, Error, Akurasi %
- Chart area (mock: simple bar chart using CSS/divs)
- Report list: each with title, date, stats, download button
- "Generate Laporan Baru" button
- Bottom nav

### 10. report-detail.html — Report Detail
- Header: back arrow + report title
- Summary stats (4 cards)
- Bar chart (CSS mock)
- Breakdown table: per-batch stats
- Export buttons: PDF, Excel, Print

### 11. settings.html — Settings
- Header: back arrow + "Pengaturan"
- Profile section (avatar, name, role) → links to profile.html
- Settings groups:
  - **Akun**: Edit Profil, Ubah Password, Verifikasi 2 Langkah (toggle)
  - **Aplikasi**: Bahasa (dropdown: Indonesia/English), Tema (dropdown: Light/Dark/Auto), Notifikasi (toggle), Suara Scan (toggle)
  - **Sinkronisasi**: Auto-sync (toggle), Interval sync (dropdown: 5m/15m/30m/1h), WiFi only (toggle)
  - **Data**: Hapus Cache, Export Data, Ukuran Cache (display)
  - **Tentang**: Versi Aplikasi, Kebijakan Privasi, Syarat & Ketentuan
- Logout button (red, bottom)
- Bottom nav

### 12. profile.html — Profile / Edit Profile
- Header: back arrow + "Profil Saya"
- Large avatar (centered, with camera icon overlay to change)
- Verified badge
- Profile form (editable):
  - Nama Lengkap (text input)
  - Email (text input)
  - No. Telepon (text input)
  - Perusahaan (text input)
  - Jabatan (text input)
- "Simpan Perubahan" button (primary gradient)
- "Bergabung sejak: 15 Jan 2024" footer text
- Success toast on save
- Bottom nav

### 13. change-password.html — Change Password
- Header: back arrow + "Ubah Password"
- Form:
  - Password Lama (with show/hide toggle)
  - Password Baru (with strength indicator)
  - Konfirmasi Password Baru
- Password requirements checklist (min 8 char, uppercase, number, symbol)
- "Ubah Password" button
- Success/error feedback

### 14. delivery.html — Delivery Orders
- Header: back arrow + "Pengiriman"
- Filter: Semua | Pending | In Transit | Delivered
- Delivery cards:
  - DO number, destination
  - Status badge
  - Driver name, vehicle
  - Item count, ETA
  - Barcode verified indicator
- Tap → delivery-detail.html

### 15. delivery-detail.html — Delivery Detail
- Header: back arrow + DO number
- Status timeline (Dibuat → Diverifikasi → Dikirim → Diterima)
- Info cards: destination, driver, vehicle, item count
- Barcode verification status
- Item list
- Action: "Konfirmasi Pengiriman" / "Verifikasi Barcode"

## Shared Components (in each HTML file)
- Bottom navigation bar (consistent across all pages)
- Toast notifications (success/error/info)
- Loading spinner
- Empty state illustrations
- Back button behavior (history.back or link to parent)

## Interactions
- All dropdowns functional (v-model)
- All toggles functional (v-model)
- Filter tabs switch content
- Search filters list items
- Form inputs editable with validation
- Toast messages on actions (save, delete, sync)
- LocalStorage persistence for profile edits and settings
- Smooth page transitions (optional)
- Pull-to-refresh animation (optional)

## File Structure
```
vendor-dashboard/
├── index.html          (Dashboard)
├── notifications.html  (Notifications)
├── scan.html           (Scanner)
├── scan-result.html    (Scan Result)
├── batches.html        (Batch List)
├── batch-detail.html   (Batch Detail)
├── tasks.html          (Task List)
├── task-detail.html    (Task Detail)
├── reports.html        (Reports)
├── report-detail.html  (Report Detail)
├── settings.html       (Settings)
├── profile.html        (Profile/Edit)
├── change-password.html (Change Password)
├── delivery.html       (Delivery List)
├── delivery-detail.html (Delivery Detail)
├── data.js             (Shared mock data)
└── SPEC.md             (This file)
```
