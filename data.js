// Shared Mock Data for Vendor Dashboard

const mockData = {
  user: {
    id: "V-001",
    name: "Riza Masykur",
    email: "riza@vendor.com",
    phone: "081234567890",
    company: "PT Maju Bersama",
    role: "Vendor Manager",
    avatar: "https://i.pravatar.cc/128?img=12",
    joinDate: "2024-01-15",
    verified: true
  },

  notifications: [
    {id: 1, type: "sync", title: "Sinkronisasi selesai", message: "Batch A-102 berhasil disinkronkan", time: "2 menit lalu", read: false},
    {id: 2, type: "delivery", title: "Pengiriman dikonfirmasi", message: "DO-99821 telah dikonfirmasi oleh gudang", time: "15 menit lalu", read: false},
    {id: 3, type: "alert", title: "Barcode mismatch", message: "3 barcode tidak cocok pada Batch B-205", time: "1 jam lalu", read: true},
    {id: 4, type: "system", title: "Update sistem", message: "Versi 1.2.0 tersedia untuk diperbarui", time: "3 jam lalu", read: true},
    {id: 5, type: "sync", title: "Gagal sinkron", message: "Batch C-310 gagal tersinkronisasi, coba lagi", time: "5 jam lalu", read: true}
  ],

  batches: [
    {id: "A-102", name: "Batch A-102", status: "syncing", barcodeCount: 320, progress: 72, lastSync: "2 menit lalu", vendor: "PT Maju Bersama", createdAt: "2024-03-15"},
    {id: "B-205", name: "Batch B-205", status: "error", barcodeCount: 150, progress: 45, lastSync: "1 jam lalu", vendor: "PT Maju Bersama", createdAt: "2024-03-14"},
    {id: "C-310", name: "Batch C-310", status: "completed", barcodeCount: 500, progress: 100, lastSync: "3 jam lalu", vendor: "PT Maju Bersama", createdAt: "2024-03-13"},
    {id: "D-412", name: "Batch D-412", status: "pending", barcodeCount: 200, progress: 0, lastSync: "Belum sinkron", vendor: "PT Maju Bersama", createdAt: "2024-03-12"},
    {id: "E-518", name: "Batch E-518", status: "completed", barcodeCount: 420, progress: 100, lastSync: "1 hari lalu", vendor: "PT Maju Bersama", createdAt: "2024-03-11"}
  ],

  tasks: [
    {id: "T-001", title: "Sinkronisasi Batch A-102", type: "sync", status: "proses", description: "320 barcode sedang diverifikasi ke server pusat.", progress: 72, estimasi: "14:30", itemCount: 320},
    {id: "T-002", title: "Validasi SJ Vendor 08", type: "validation", status: "ready", description: "Pengecekan dokumen dan barcode mismatch sebelum submit.", progress: 100, estimasi: "14:40", itemCount: 12},
    {id: "T-003", title: "Pengiriman DO-99821", type: "delivery", status: "pending", description: "Menunggu konfirmasi akhir sebelum barcode dinyatakan valid.", progress: 0, estimasi: "15:00", itemCount: 85},
    {id: "T-004", title: "Scan Ulang Batch B-205", type: "scan", status: "proses", description: "Re-scan 3 barcode yang mismatch.", progress: 33, estimasi: "14:50", itemCount: 3},
    {id: "T-005", title: "Laporan Harian", type: "report", status: "ready", description: "Generate laporan aktivitas barcode hari ini.", progress: 100, estimasi: "16:00", itemCount: 1}
  ],

  scanHistory: [
    {id: "S-001", barcode: "BC-20240315-001", batch: "A-102", status: "valid", scannedAt: "14:25", product: "Produk Alpha 500ml"},
    {id: "S-002", barcode: "BC-20240315-002", batch: "A-102", status: "valid", scannedAt: "14:23", product: "Produk Beta 1L"},
    {id: "S-003", barcode: "BC-20240315-003", batch: "B-205", status: "mismatch", scannedAt: "14:20", product: "Produk Gamma 250ml"},
    {id: "S-004", barcode: "BC-20240315-004", batch: "A-102", status: "valid", scannedAt: "14:18", product: "Produk Delta 750ml"},
    {id: "S-005", barcode: "BC-20240315-005", batch: "B-205", status: "duplicate", scannedAt: "14:15", product: "Produk Epsilon 500ml"},
    {id: "S-006", barcode: "BC-20240315-006", batch: "C-310", status: "valid", scannedAt: "14:10", product: "Produk Zeta 1L"},
    {id: "S-007", barcode: "BC-20240315-007", batch: "A-102", status: "valid", scannedAt: "14:05", product: "Produk Eta 250ml"},
    {id: "S-008", barcode: "BC-20240315-008", batch: "D-412", status: "pending", scannedAt: "14:00", product: "Produk Theta 500ml"}
  ],

  reports: [
    {id: "R-001", title: "Laporan Harian - 15 Mar 2024", type: "daily", date: "2024-03-15", totalScans: 245, validScans: 230, errorScans: 15, status: "generated"},
    {id: "R-002", title: "Laporan Mingguan - W11 2024", type: "weekly", date: "2024-03-11", totalScans: 1520, validScans: 1480, errorScans: 40, status: "generated"},
    {id: "R-003", title: "Laporan Bulanan - Feb 2024", type: "monthly", date: "2024-02-01", totalScans: 6200, validScans: 6050, errorScans: 150, status: "generated"},
    {id: "R-004", title: "Laporan Harian - 14 Mar 2024", type: "daily", date: "2024-03-14", totalScans: 198, validScans: 190, errorScans: 8, status: "generated"}
  ],

  deliveryOrders: [
    {id: "DO-99821", destination: "Gudang Jakarta Utara", status: "pending", itemCount: 85, driver: "Ahmad Supardi", vehicle: "B 1234 XYZ", estimatedArrival: "15:00", barcodeVerified: false},
    {id: "DO-99820", destination: "Gudang Tangerang", status: "delivered", itemCount: 120, driver: "Budi Santoso", vehicle: "B 5678 ABC", estimatedArrival: "12:00", barcodeVerified: true},
    {id: "DO-99819", destination: "Gudang Bekasi", status: "in_transit", itemCount: 95, driver: "Candra Wijaya", vehicle: "B 9012 DEF", estimatedArrival: "16:30", barcodeVerified: true}
  ]
};
