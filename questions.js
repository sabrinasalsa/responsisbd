/**
 * Data soal asli dari PDF modul 2, 3, 4, dan 5.
 * Format tiap soal:
 * { id: 'unik', label: 'Soal 1', text: 'Isi pertanyaan lengkap...', duration: 120 }
 * (duration dalam detik sesuai keterangan di PDF)
 */
const DEFAULT_DURATIONS = {
  easy: 120,    // 2 menit
  medium: 180,  // 3 menit
  hard: 240     // 4 menit
};

const MODULE_INFO = {
  2: { name: 'Modul 2', subtitle: 'DDL & Constraint' },
  3: { name: 'Modul 3', subtitle: 'DML (Insert/Update/Delete)' },
  4: { name: 'Modul 4', subtitle: 'Select & Subquery' },
  5: { name: 'Modul 5', subtitle: 'Join & Set Operator' }
};

const DEFAULT_QUESTIONS = {
  2: {
    easy: [
      {
        id: 'm2e1',
        label: 'Soal 1',
        duration: 60,
        text: 'Tambahkan `FOREIGN KEY` pada kolom `Id_Fasilitas` di tabel `Detail_Fasilitas` yang mereferensikan kolom `Id_Fasilitas` pada tabel `Fasilitas`.'
      },
      {
        id: 'm2e2',
        label: 'Soal 2',
        duration: 60,
        text: 'Tambahkan kolom `Tanggal_Lahir` (`DATE`), dan `Jenis_Kelamin` (`VARCHAR(15)`) pada tabel `Tamu`.'
      },
      {
        id: 'm2e3',
        label: 'Soal 3',
        duration: 60,
        text: 'Ubah tipe data kolom `Harga_Malam` pada tabel `Kamar` menjadi `DECIMAL(12,2)`.'
      }
    ],
    medium: [
      {
        id: 'm2m1',
        label: 'Soal 1',
        duration: 60,
        text: 'Ubah tipe data kolom `Kondisi` pada tabel `Detail_Fasilitas` menjadi `ENUM` dengan pilihan (1) `Baik`, (2) `Rusak`, (3) `Perlu Perbaikan`.'
      },
      {
        id: 'm2m2',
        label: 'Soal 2',
        duration: 60,
        text: 'Perbaiki struktur tabel `Reservasi`, jadikan `Id_Reservasi` sebagai `PRIMARY KEY` dan `AUTO_INCREMENT`.'
      },
      {
        id: 'm2m3',
        label: 'Soal 3',
        duration: 90,
        text: 'Tambahkan constraint `DEFAULT` dengan nilai `\'Pagi\'` pada kolom `Shift` di tabel `Resepsionis`.'
      }
    ],
    hard: [
      {
        id: 'm2h1',
        label: 'Soal 1',
        duration: 120,
        text: 'Buatlah tabel `Pemeriksaan_Kamar` dengan kolom `Id_Kamar` (`INT`), `Id_Fasilitas` (`INT`), `Tanggal_Periksa` (`DATE`), `Kondisi` (`VARCHAR(25)`), dan `Id_Resepsionis` (`INT`). Setelah tabel dibuat, tambahkan `PRIMARY KEY` pada kolom `Id_Kamar`, `Id_Fasilitas`, dan `Tanggal_Periksa` sekaligus dalam satu perintah, lalu tampilkan struktur tabelnya.'
      },
      {
        id: 'm2h2',
        label: 'Soal 2',
        duration: 90,
        text: 'Tambah constraint `UNIQUE` `uq_kamar_fasilitas` pada tabel `Detail_Fasilitas` untuk kombinasi `Id_Kamar` dan `Id_Fasilitas`, sehingga satu fasilitas tidak dapat didaftarkan dua kali pada kamar yang sama.'
      },
      {
        id: 'm2h3',
        label: 'Soal 3',
        duration: 210,
        text: 'Buatlah tabel `Pembayaran` dengan kolom sesuai atribut pada ERD. Setelah itu, tambahkan `PRIMARY KEY` pada kolom `Id_Pembayaran` dan tambahkan `FOREIGN KEY` pada kolom `Id_Tamu` yang mengacu pada tabel `Tamu`.'
      }
    ]
  },
  3: {
    easy: [
      {
        id: 'm3e1',
        label: 'Soal 1',
        duration: 120,
        text: 'INSERT DATA INSTRUKTUR: Tambahkan 3 baris data ke tabel `Instruktur` menggunakan insert jamak:\n- Budi Santoso | 081234567806 | Cardio | 5 tahun\n- Rina Wijaya | 081234567807 | Yoga | 4 tahun\n- Dimas Pratama | 081234567808 | Boxing | 6 tahun'
      },
      {
        id: 'm3e2',
        label: 'Soal 2',
        duration: 120,
        text: 'INSERT DATA MEMBER: Tambahkan 3 baris data ke tabel `Member` menggunakan insert jamak:\n- Andi Saputra | Jl. Gajah Mada, Mataram | 082111000009 | 23 | NULL\n- Sari Melati | Jl. Panca Usaha, Mataram | 082111000010 | 26 | NULL\n- Raka Putra | Jl. Pemuda, Mataram | 082111000011 | 28 | NULL'
      },
      {
        id: 'm3e3',
        label: 'Soal 3',
        duration: 180,
        text: 'INSERT DATA KELAS: Tambahkan 3 baris data ke tabel `Kelas` menggunakan insert jamak:\n- Cardio Pagi | 24 Des 2026 | 07:30 | 18 orang | Id_Instruktur 1\n- Zumba Malam | 24 Des 2026 | 19:00 | 22 orang | Id_Instruktur 2\n- Pilates Sore | 25 Des 2026 | 16:15 | 14 orang | Id_Instruktur 5'
      },
      {
        id: 'm3e4',
        label: 'Soal 4',
        duration: 120,
        text: 'UPDATE DATA INSTRUKTUR: Ubah pengalaman menjadi 7 tahun pada tabel `Instruktur` untuk instruktur dengan keahlian Yoga dan memiliki pengalaman minimal 5 tahun.'
      },
      {
        id: 'm3e5',
        label: 'Soal 5',
        duration: 120,
        text: 'UPDATE DATA KELAS: Ubah kapasitas menjadi 30 orang pada tabel `Kelas` untuk kelas pada tanggal 21 Desember 2026 atau kelas yang memiliki kapasitas minimal 25 orang.'
      },
      {
        id: 'm3e6',
        label: 'Soal 6',
        duration: 120,
        text: 'UPDATE DATA MEMBER: Ubah alamat menjadi Jl. Pejanggik, Mataram pada tabel `Member` untuk member yang berumur minimal 30 tahun dan memiliki ID member 5 ke atas.'
      },
      {
        id: 'm3e7',
        label: 'Soal 7',
        duration: 120,
        text: 'DELETE DATA PENDAFTARAN (A): Hapus data pendaftaran pada tabel `Pendaftaran` untuk member dengan ID 1 yang mendaftar pada kelas dengan ID 2.'
      },
      {
        id: 'm3e8',
        label: 'Soal 8',
        duration: 120,
        text: 'DELETE DATA PENDAFTARAN (B): Hapus data pendaftaran pada tabel `Pendaftaran` yang tercatat pada tanggal 18 Desember 2026 atau data pendaftaran dengan ID 1.'
      },
      {
        id: 'm3e9',
        label: 'Soal 9',
        duration: 120,
        text: 'DELETE DATA PENDAFTARAN (C): Hapus data pendaftaran pada tabel `Pendaftaran` untuk kelas dengan ID 1 yang tercatat pada tanggal 16 Desember 2026.'
      }
    ],
    medium: [
      {
        id: 'm3m1',
        label: 'Soal 1',
        duration: 300,
        text: 'INSERT DATA PAKET (5 Baris): Tambahkan 5 baris data ke tabel `Paket` menggunakan insert jamak:\n- Akses Gym Harian | 35000 | 1 | Harian | 1 Des 2026 08:00\n- Akses Gym Weekend | 50000 | 3 | Harian | 2 Des 2026 09:00\n- Paket Bulanan Reguler | 250000 | 127 | Bulanan | 3 Des 2026 10:00\n- Paket Bulanan VIP | 400000 | 127 | Bulanan | 8 Des 2026 11:15\n- Paket Tahunan Hemat | 2200000 | 127 | Tahunan | 10 Des 2026 14:00'
      },
      {
        id: 'm3m2',
        label: 'Soal 2',
        duration: 360,
        text: 'INSERT DATA PEMERIKSAAN (5 Baris): Tambahkan 5 baris data ke tabel `Pemeriksaan` menggunakan insert jamak:\n- 68.50 | 0 | 15 Des 2026 08:00 | 22.4 | Otot,Stamina | 1\n- 55.20 | 1 | 15 Des 2026 09:30 | 20.1 | Diet,Kelenturan | 2\n- 82.00 | 2 | 16 Des 2026 10:15 | 26.8 | Diet,Stamina | 3\n- 60.00 | 0 | 17 Des 2026 11:00 | 21.5 | Kelenturan | 4\n- 90.50 | 4 | 18 Des 2026 14:00 | 29.5 | Diet,Otot | 5'
      },
      {
        id: 'm3m3',
        label: 'Soal 3',
        duration: 240,
        text: 'INSERT DATA PENDAFTARAN: Tambahkan 5 baris data ke tabel `Pendaftaran` menggunakan insert jamak:\n- Id_Member 3 | Id_Kelas 1 | 19 Des 2026\n- Id_Member 4 | Id_Kelas 5 | 19 Des 2026\n- Id_Member 5 | Id_Kelas 2 | 20 Des 2026\n- Id_Member 6 | Id_Kelas 4 | 20 Des 2026\n- Id_Member 7 | Id_Kelas 3 | 21 Des 2026'
      },
      {
        id: 'm3m4',
        label: 'Soal 4',
        duration: 180,
        text: 'UPDATE DATA KELAS: Ubah kapasitas menjadi 25 orang pada tabel `Kelas` untuk kelas pada tanggal 21 Desember 2026 yang memiliki kapasitas maksimal 20 orang, atau kelas yang diajar oleh instruktur dengan ID 5.'
      },
      {
        id: 'm3m5',
        label: 'Soal 5',
        duration: 180,
        text: 'UPDATE DATA MEMBER: Ubah alamat menjadi Jl. Pejanggik, Mataram pada tabel `Member` untuk member yang berumur minimal 30 tahun dengan ID member 5 ke atas, atau member dengan nama Caca Genduy.'
      },
      {
        id: 'm3m6',
        label: 'Soal 6',
        duration: 180,
        text: 'UPDATE DATA INSTRUKTUR: Ubah pengalaman menjadi 9 tahun pada tabel `Instruktur` untuk instruktur dengan pengalaman minimal 6 tahun dan keahlian Bela Diri, atau instruktur dengan ID 2.'
      },
      {
        id: 'm3m7',
        label: 'Soal 7',
        duration: 180,
        text: 'DELETE DATA PENDAFTARAN: Hapus data pendaftaran pada tabel `Pendaftaran` yang tercatat pada tanggal 15 Desember 2026 untuk kelas dengan ID 2, atau data pendaftaran dengan ID 10.'
      },
      {
        id: 'm3m8',
        label: 'Soal 8',
        duration: 180,
        text: 'DELETE DATA PENDAFTARAN: Hapus data pendaftaran pada tabel `Pendaftaran` untuk member dengan ID 2 yang mendaftar pada kelas dengan ID 6, atau seluruh pendaftaran pada tanggal 18 Desember 2026.'
      },
      {
        id: 'm3m9',
        label: 'Soal 9',
        duration: 180,
        text: 'DELETE DATA PENDAFTARAN: Hapus data pendaftaran pada tabel `Pendaftaran` yang tercatat pada tanggal 17 Desember 2026 oleh member dengan ID 5 ke atas, atau seluruh pendaftaran pada kelas dengan ID 3.'
      }
    ],
    hard: [
      {
        id: 'm3h1',
        label: 'Soal 1',
        duration: 480,
        text: 'INSERT DATA PAKET (7 Baris): Tambahkan 7 baris data ke tabel `Paket` menggunakan insert jamak:\n- Akses Gym Harian | 35000 | 1 | Harian | 1 Des 2026 08:00\n- Akses Gym Weekend | 50000 | 3 | Harian | 2 Des 2026 09:30\n- Paket Bulanan Reguler | 250000 | 127 | Bulanan | 3 Des 2026 10:00\n- Paket Bulanan Pagi | 180000 | 62 | Bulanan | 5 Des 2026 07:30\n- Paket Bulanan VIP | 400000 | 127 | Bulanan | 8 Des 2026 11:15\n- Paket Tahunan Hemat | 2200000 | 127 | Tahunan | 10 Des 2026 14:00\n- Paket Tahunan VIP | 3500000 | 127 | Tahunan | 12 Des 2026 16:45'
      },
      {
        id: 'm3h2',
        label: 'Soal 2',
        duration: 540,
        text: 'INSERT DATA PEMERIKSAAN (7 Baris): Tambahkan 7 baris data ke tabel `Pemeriksaan` menggunakan insert jamak:\n- 68.50 | 0 | 15 Des 2026 08:00 | 22.4 | Otot,Stamina | 1\n- 55.20 | 1 | 15 Des 2026 09:30 | 20.1 | Diet,Kelenturan | 2\n- 82.00 | 2 | 16 Des 2026 10:15 | 26.8 | Diet,Stamina | 3\n- 60.00 | 0 | 17 Des 2026 11:00 | 21.5 | Kelenturan | 4\n- 90.50 | 4 | 18 Des 2026 14:00 | 29.5 | Diet,Otot | 5\n- 70.00 | 0 | 19 Des 2026 15:30 | 23.0 | Otot,Stamina | 6\n- 78.25 | 3 | 20 Des 2026 08:45 | 25.1 | Stamina,Kelenturan | 7'
      },
      {
        id: 'm3h3',
        label: 'Soal 3',
        duration: 480,
        text: 'INSERT DATA PAKET (B) (7 Baris): Tambahkan 7 baris data ke tabel `Paket` menggunakan insert jamak:\n- Harian Promo | 25000 | 1 | Harian | 1 Jan 2026 08:10\n- Harian Reguler | 45000 | 7 | Harian | 4 Jan 2026 09:20\n- Bulanan Student | 150000 | 31 | Bulanan | 7 Jan 2026 10:05\n- Bulanan Reguler | 275000 | 63 | Bulanan | 12 Jan 2026 13:15\n- Bulanan Eksklusif | 450000 | 127 | Bulanan | 16 Jan 2026 14:40\n- Tahunan Silver | 2000000 | 127 | Tahunan | 20 Jan 2026 15:00\n- Tahunan Gold | 3200000 | 127 | Tahunan | 25 Jan 2026 16:30'
      },
      {
        id: 'm3h4',
        label: 'Soal 4',
        duration: 240,
        text: 'UPDATE DATA KELAS: Ubah kapasitas menjadi 30 orang pada tabel `Kelas` untuk kelas pada tanggal 21 Desember 2026 yang memiliki kapasitas minimal 20 orang, atau kelas pada tanggal 23 Desember 2026 yang diajar oleh instruktur dengan ID 1.'
      },
      {
        id: 'm3h5',
        label: 'Soal 5',
        duration: 240,
        text: 'UPDATE DATA MEMBER: Ubah alamat menjadi Jl. Udayana, Mataram pada tabel `Member` untuk member yang berumur minimal 28 tahun dengan ID member maksimal 5, atau member yang berumur maksimal 24 tahun dengan ID member 6 ke atas.'
      },
      {
        id: 'm3h6',
        label: 'Soal 6',
        duration: 240,
        text: 'UPDATE DATA INSTRUKTUR: Ubah pengalaman menjadi 10 tahun pada tabel `Instruktur` untuk instruktur dengan pengalaman minimal 5 tahun dan keahlian Yoga, atau instruktur dengan pengalaman maksimal 4 tahun dan ID instruktur 2 ke atas.'
      },
      {
        id: 'm3h7',
        label: 'Soal 7',
        duration: 240,
        text: 'DELETE DATA PENDAFTARAN (A): Hapus data pendaftaran pada tabel `Pendaftaran` untuk member dengan ID 1 yang mendaftar pada kelas dengan ID 2, atau data pendaftaran pada tanggal 18 Desember 2026 untuk kelas dengan ID 3.'
      },
      {
        id: 'm3h8',
        label: 'Soal 8',
        duration: 240,
        text: 'DELETE DATA PENDAFTARAN (B): Hapus data pendaftaran pada tabel `Pendaftaran` yang tercatat pada tanggal 16 Desember 2026 oleh member dengan ID 2, atau data pendaftaran pada tanggal 17 Desember 2026 untuk kelas dengan ID 4.'
      },
      {
        id: 'm3h9',
        label: 'Soal 9',
        duration: 240,
        text: 'DELETE DATA PENDAFTARAN (C): Hapus data pendaftaran pada tabel `Pendaftaran` untuk member dengan ID 6 ke atas yang tercatat pada tanggal 17 Desember 2026, atau data pendaftaran pada kelas dengan ID 6 yang tercatat pada tanggal 18 Desember 2026.'
      }
    ]
  },
  4: {
    easy: [
      {
        id: 'm4e1',
        label: 'Soal 1',
        duration: 180,
        text: 'Tampilkan `Nama_Produk` dan `Harga` dari tabel `Produk` yang memiliki harga antara 15000 sampai 25000 menggunakan keyword `BETWEEN`, lalu urutkan dari harga yang paling tinggi.'
      },
      {
        id: 'm4e2',
        label: 'Soal 2',
        duration: 180,
        text: 'Tampilkan `Id_Pelanggan` beserta jumlah transaksinya dari tabel `Membeli`, buat agar hanya pelanggan dengan transaksi lebih dari 1 yang muncul menggunakan `GROUP BY` dan `HAVING`.'
      },
      {
        id: 'm4e3',
        label: 'Soal 3',
        duration: 180,
        text: 'Tampilkan `Id_Bahan`, `Nama`, dan `Stok` dari tabel `Bahan` yang memiliki stok kurang dari 3000 menggunakan operator perbandingan `WHERE`, lalu urutkan berdasarkan `Stok` dari yang paling rendah.'
      },
      {
        id: 'm4e4',
        label: 'Soal 4',
        duration: 180,
        text: 'Tampilkan `Nama_Produk`, `Harga`, dan `Stok` dari tabel `Produk` yang memiliki harga kurang dari 20.000 atau stok lebih dari 50 menggunakan operator logika `OR`.'
      },
      {
        id: 'm4e5',
        label: 'Soal 5',
        duration: 180,
        text: 'Tampilkan `Id_Aktor`, `Nama`, dan `Alamat` dari tabel `Aktor` yang alamatnya diawali dengan `\'Jl. K\'` menggunakan keyword `LIKE`, lalu urutkan berdasarkan `Nama` secara menaik (A–Z).'
      }
    ],
    medium: [
      {
        id: 'm4m1',
        label: 'Soal 1',
        duration: 300,
        text: 'Tampilkan `Id_Pelanggan`, `Tanggal_Daftar`, dan `Poin_Member` dari tabel `Pelanggan` yang pernah membeli produk Brownies (`Id_Produk = 8`) menggunakan subquery setelah kondisi (`WHERE`).'
      },
      {
        id: 'm4m2',
        label: 'Soal 2',
        duration: 300,
        text: 'Tampilkan `Id_Karyawan`, `Shift`, dan `Tanggal_Masuk` dari tabel `Karyawan` yang pernah melayani transaksi dengan `Total_Harga` lebih dari 50000 menggunakan subquery setelah kondisi (`WHERE`).'
      },
      {
        id: 'm4m3',
        label: 'Soal 3',
        duration: 300,
        text: 'Tampilkan `Id_Bahan`, `Nama`, dan `Harga` dari tabel `Bahan` yang memiliki harga lebih tinggi dari rata-rata harga seluruh bahan menggunakan subquery setelah kondisi (`WHERE`).'
      },
      {
        id: 'm4m4',
        label: 'Soal 4',
        duration: 300,
        text: 'Tampilkan `Nama_Produk`, `Harga`, dan jumlah bahan yang digunakan untuk setiap produk dari tabel `Produk`. Gunakan subquery setelah perintah `SELECT` dengan tabel `Menggunakan` untuk menghitung jumlah bahan yang digunakan oleh masing-masing produk.'
      },
      {
        id: 'm4m5',
        label: 'Soal 5',
        duration: 300,
        text: 'Tampilkan `Id_Produk`, `Nama_Produk`, dan `Harga` dari tabel `Produk` yang memiliki takaran bahan minimal 100 pada tabel `Menggunakan`, menggunakan subquery setelah kondisi (`WHERE`).'
      }
    ],
    hard: [
      {
        id: 'm4h1',
        label: 'Soal 1',
        duration: 480,
        text: 'Tampilkan `Id_Aktor`, `Nama`, dan `Email` dari tabel `Aktor` yang berstatus pelanggan dan pernah membeli produk dengan `Jumlah` minimal 3 dalam satu transaksi, menggunakan subquery bertingkat pada tabel `Aktor`, `Pelanggan`, dan `Membeli`.'
      },
      {
        id: 'm4h2',
        label: 'Soal 2',
        duration: 480,
        text: 'Tampilkan `Id_Produk`, `Nama_Produk`, dan `Harga` dari tabel `Produk` yang menggunakan bahan dengan harga bahan minimal 120, menggunakan subquery bertingkat pada tabel `Produk`, `Menggunakan`, dan `Bahan`.'
      },
      {
        id: 'm4h3',
        label: 'Soal 3',
        duration: 480,
        text: 'Tampilkan `Id_Bahan`, `Nama`, dan `Harga` dari tabel `Bahan`, serta tampilkan jumlah produk dari tabel `Produk`, jumlah penggunaan bahan dari tabel `Menggunakan`, dan rata-rata harga bahan dari tabel `Bahan` menggunakan tiga subquery setelah `SELECT` dalam satu query utama.'
      },
      {
        id: 'm4h4',
        label: 'Soal 4',
        duration: 480,
        text: 'Tampilkan `Id_Aktor`, `Nama`, dan `No_Hp` dari tabel `Aktor` yang berstatus karyawan dengan shift `\'Pagi\'` dan pernah melayani transaksi dengan `Total_Harga` minimal 50000, menggunakan subquery bertingkat pada tabel `Aktor`, `Karyawan`, dan `Membeli`.'
      },
      {
        id: 'm4h5',
        label: 'Soal 5',
        duration: 480,
        text: 'Tampilkan `Id_Aktor`, `Nama`, dan `Email` dari tabel `Aktor` yang berstatus karyawan dan pernah melayani transaksi dengan jumlah pembelian minimal 3 serta `Total_Harga` lebih besar dari rata-rata seluruh transaksi. Gunakan subquery bertingkat pada tabel `Aktor`, `Karyawan`, `Membeli`, serta fungsi agregat `AVG()` dalam subquery.'
      }
    ]
  },
  5: {
    easy: [
      {
        id: 'm5e1',
        label: 'Soal 1',
        duration: 60,
        text: 'Tampilkan nama dan poin member dari pelanggan yang poinnya di atas 100.'
      },
      {
        id: 'm5e2',
        label: 'Soal 2',
        duration: 120,
        text: 'Tampilkan nama dan harga produk yang belum memiliki resep di tabel `Menggunakan` dengan menggunakan `LEFT JOIN`.'
      },
      {
        id: 'm5e3',
        label: 'Soal 3',
        duration: 120,
        text: 'Tampilkan pasangan nama produk dan harga yang harga produk pertamanya lebih besar dari harga produk kedua.'
      },
      {
        id: 'm5e4',
        label: 'Soal 4',
        duration: 60,
        text: 'Kombinasikan nama produk dengan nama bahan, khusus untuk produk berharga minimal 20000. Gunakan `CROSS JOIN`.'
      },
      {
        id: 'm5e5',
        label: 'Soal 5',
        duration: 120,
        text: 'Tampilkan irisan ID pelanggan dari tabel `Pelanggan` dengan poin member minimal 80 dan dari tabel `Membeli` dengan tanggal beli mulai `2026-12-10`.'
      },
      {
        id: 'm5e6',
        label: 'Soal 6',
        duration: 120,
        text: 'Admin toko ingin memisahkan data staf dari data pelanggan. Tampilkan seluruh `Nama` dan `No_Hp` dari tabel `Aktor` berdasarkan data dari tabel `Pelanggan`, termasuk aktor yang tidak memiliki pasangan di tabel `Pelanggan`. Namun, tampilkan khusus aktor yang tidak memiliki pasangan tersebut (`Id_Pelanggan`-nya kosong/`NULL`).'
      },
      {
        id: 'm5e7',
        label: 'Soal 7',
        duration: 60,
        text: 'Bagian penjualan ingin melihat transaksi borongan. Hubungkan tabel `Membeli` dan tabel `Produk` secara otomatis berdasarkan kolom yang namanya sama, tanpa menuliskan kondisi penghubung (`ON`/`USING`). Tampilkan `Nama_Produk`, `Jumlah`, dan `Total_Harga` untuk transaksi dengan `Jumlah` minimal 4.'
      }
    ],
    medium: [
      {
        id: 'm5m1',
        label: 'Soal 1',
        duration: 120,
        text: 'Tampilkan nama produk, nama bahan, dan takaran untuk produk kategori 2 yang takarannya minimal 80 dan bahannya berharga minimal 20.'
      },
      {
        id: 'm5m2',
        label: 'Soal 2',
        duration: 180,
        text: 'Tampilkan nama pelanggan, nama produk, dan jumlah dari transaksi tanggal 10 sampai 14 Desember 2026 yang jumlahnya minimal 3 atau total harganya minimal 45.000.'
      },
      {
        id: 'm5m3',
        label: 'Soal 3',
        duration: 180,
        text: 'Tampilkan kombinasi nama produk dan shift karyawan untuk produk berharga minimal 20000 dan karyawan shift Pagi. Tampilkan dengan urutan nama dari A–Z. Gunakan `CROSS JOIN`.'
      },
      {
        id: 'm5m4',
        label: 'Soal 4',
        duration: 180,
        text: 'Tampilkan nama produk dan nama bahan yang harga produknya lebih besar dari harga bahan, dengan harga produk minimal 10000 dan harga bahan minimal 150. Tampilkan dengan urutan nama bahan dari Z–A.'
      },
      {
        id: 'm5m5',
        label: 'Soal 5',
        duration: 240,
        text: 'Tim marketing ingin menawarkan promo ke pelanggan yang belum pernah bertransaksi besar. Tampilkan seluruh pelanggan dari tabel `Pelanggan` beserta data dari tabel `Membeli`, termasuk pelanggan yang tidak memiliki pasangan transaksi. Transaksi dianggap cocok jika `Total_Harga`-nya minimal 50.000 (bagian dari kondisi penghubung). Tampilkan `Id_Pelanggan` dan `Poin_Member` yang tidak memiliki pasangan transaksi tersebut (`NULL`) DAN `Poin_Member` minimal 80.'
      },
      {
        id: 'm5m6',
        label: 'Soal 6',
        duration: 180,
        text: 'Bagian CRM ingin melihat transaksi bernilai besar dari member loyal. Hubungkan tabel `Pelanggan` dan `Membeli` secara otomatis tanpa `ON`/`USING`. Tampilkan `Id_Pelanggan`, `Poin_Member`, `Total_Harga`, dan `Tanggal_Beli` dengan `Poin_Member` minimal 100 DAN `Total_Harga` minimal 30.000 DAN `Tanggal_Beli` mulai 11 Desember 2026.'
      },
      {
        id: 'm5m7',
        label: 'Soal 7',
        duration: 180,
        text: 'Manajer ingin mengevaluasi kinerja karyawan shift Pagi dan Siang. Hubungkan tiga tabel berantai (`Aktor`, `Karyawan`, `Membeli`) secara otomatis tanpa `ON`/`USING`. Tampilkan `Nama`, `Shift`, dan `Total_Harga` untuk karyawan Shift Pagi atau Siang DAN `Total_Harga` minimal 45.000 DAN `Jumlah` maksimal 4.'
      }
    ],
    hard: [
      {
        id: 'm5h1',
        label: 'Soal 1',
        duration: 180,
        text: 'Tampilkan nama produk dan nama bahan yang digunakan oleh produk dengan stok minimal 40, tetapi tidak termasuk bahan Tepung Terigu.'
      },
      {
        id: 'm5h2',
        label: 'Soal 2',
        duration: 240,
        text: 'Tampilkan nama pelanggan beserta nama produk yang dibelinya, untuk pelanggan yang pernah membeli produk kategori 1, digabung dengan pelanggan yang pernah membeli minimal 5 buah dalam satu transaksi.'
      },
      {
        id: 'm5h3',
        label: 'Soal 3',
        duration: 240,
        text: 'Tampilkan nama produk dan nama bahan yang takarannya minimal 50 dan sekaligus bahan tersebut berharga minimal 100 per satuan.'
      },
      {
        id: 'm5h4',
        label: 'Soal 4',
        duration: 300,
        text: 'Tampilkan nama aktor dari karyawan shift Pagi yang masuk sejak `2024-01-01` (dimulai dari tabel `Karyawan` `INNER JOIN` `Aktor`), tetapi tidak termasuk pelanggan berpoin minimal 100 yang mendaftar mulai `2026-02-01` (dimulai dari tabel `Pelanggan` `INNER JOIN` `Aktor`).'
      },
      {
        id: 'm5h5',
        label: 'Soal 5',
        duration: 300,
        text: 'Tampilkan ID pelanggan dari transaksi berjumlah minimal 2 dengan total harga minimal 35000 (dimulai dari `Membeli`), sekaligus pelanggan berpoin maksimal 70 yang mendaftar mulai `2026-01-01` (dimulai dari `Pelanggan`). Gunakan `INNER JOIN` pada `Membeli`–`Produk` dan `INNER JOIN` pada `Pelanggan`–`Aktor`.'
      },
      {
        id: 'm5h6',
        label: 'Soal 6',
        duration: 420,
        text: 'Tampilkan `Nama_Produk` (alias `Nama`), `Stok`, dan label `\'Produk\'` sebagai `Jenis` dari seluruh produk di tabel `Produk` beserta `Membeli`, termasuk yang tidak memiliki pasangan transaksi dengan `Tanggal_Beli` mulai 14 Desember 2026 (khusus yang tidak memiliki pasangan DAN `Stok` minimal 30), lalu gabungkan tanpa duplikat dengan `Nama`, `Stok`, dan label `\'Bahan\'` sebagai `Jenis` dari seluruh bahan di tabel `Bahan` beserta `Menggunakan` (khusus yang tidak memiliki pasangan).'
      },
      {
        id: 'm5h7',
        label: 'Soal 7',
        duration: 420,
        text: 'Manajemen ingin memilih pelanggan untuk program VIP. Hubungkan semua tabel otomatis tanpa kondisi penghubung, tampilkan `Id_Pelanggan` dan `Nama` pelanggan yang pernah membeli produk berharga minimal 18.000 (`Aktor`, `Pelanggan`, `Membeli`, `Produk`) dan harus muncul di kedua hasil sekaligus dengan pelanggan bertransaksi `Total_Harga` minimal 30.000 (`Aktor`, `Pelanggan`, `Membeli`), tetapi tidak ada di hasil pelanggan ber-`Poin_Member` di bawah 50 (`Aktor`, `Pelanggan`).'
      }
    ]
  }
};
