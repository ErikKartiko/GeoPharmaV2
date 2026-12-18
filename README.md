# GeoPharma Quest — Location-Based Pharmacy Education Game

Prototipe gim edukasi farmasi berbasis **Geographic Information System (GIS)** untuk mahasiswa
farmasi. Pemain menjelajahi peta interaktif Jember, membaca skenario farmasi kontekstual,
menjawab tiga soal pilihan ganda per misi, menerima umpan balik edukatif seketika, dan
mengumpulkan XP, level, serta lencana pencapaian.

> **Penafian:** seluruh lokasi pada peta adalah **titik simulasi pendidikan fiktif** di sekitar
> Jember, Jawa Timur — bukan apotek, puskesmas, sekolah, rumah, atau fasilitas kesehatan nyata.
> Aplikasi ini adalah simulasi pendidikan dan **tidak menggantikan konsultasi medis atau
> farmasis profesional**.

---

## 1. Fitur yang Diimplementasikan

| Kategori | Fitur |
| --- | --- |
| Halaman | Dashboard, Peta Eksplorasi, Daftar Misi, Detail Misi, Hasil Permainan, Pencapaian, Tentang |
| Peta (GIS) | Leaflet + React Leaflet + OpenStreetMap, 5 marker kategori berwarna, popup berisi status misi, legenda, tombol reset tampilan, pembacaan koordinat, pesan galat bila ubin tidak termuat |
| Misi | 5 misi × 3 soal pilihan ganda (4 opsi), jawaban terkunci setelah dipilih, koreksi seketika, penjelasan edukatif tiap soal, ringkasan & refleksi akhir |
| Gamifikasi | 10 XP/jawaban benar, +20 XP penyelesaian, maksimum 50 XP/misi, level 1–5, 5 lencana pencapaian (terbuka/terkunci) |
| Penyimpanan | LocalStorage dengan validasi data, progres bertahan setelah refresh, XP tidak ganda saat mengulang, tombol **Reset Progres** dengan dialog konfirmasi |
| UI | Sidebar desktop, menu mobile, header berisi nama/level/XP, komponen yang dapat digunakan ulang, responsif desktop–tablet–mobile |
| Bahasa | Seluruh antarmua dan konten dalam **Bahasa Indonesia** |

---

## 2. Menjalankan Secara Lokal

Prasyarat: **Node.js 20+** dan **npm 10+**.

```bash
# 1. Salin repositori
git clone https://github.com/<username>/geopharma-quest.git
cd geopharma-quest

# 2. Install dependensi
npm install

# 3. Jalankan mode pengembangan
npm run dev
# → http://localhost:3000

# 4. Build produksi (opsional, untuk verifikasi lokal)
npm run build
npm run start
```

Tidak ada variabel lingkungan, API key, atau database yang diperlukan. Semua permainan
berjalan di sisi peramban dan progres disimpan di `localStorage`.

### Script yang tersedia

| Script | Fungsi |
| --- | --- |
| `npm run dev` | server pengembangan Next.js |
| `npm run build` | build produksi |
| `npm run start` | menjalankan hasil build produksi |
| `npm run typecheck` | pemeriksaan TypeScript |
| `npm run lint` | ESLint |

---

## 3. Mendorong ke GitHub

```bash
git init
git add .
git commit -m "feat: GeoPharma Quest — location-based pharmacy education game"
git branch -M main
git remote add origin https://github.com/<username>/geopharma-quest.git
git push -u origin main
```

---

## 4. Deploy ke Vercel (langkah demi langkah)

1. Masuk ke [vercel.com](https://vercel.com) dengan akun GitHub Anda.
2. Klik **Add New → Project**, lalu pilih repositori `geopharma-quest`.
3. Vercel otomatis mendeteksi framework **Next.js**. Konfigurasi yang direkomendasikan:
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
   - **Install Command:** `npm install`
4. **Environment Variables:** tidak perlu ditambahkan apa pun.
5. Klik **Deploy**. Setelah selesai, aplikasi dapat diakses pada URL
   `https://<nama-proyek>.vercel.app`.
6. Untuk pembaruan berikutnya: cukup `git push` ke branch `main` — Vercel membangun ulang
   secara otomatis.

Alternatif menggunakan Vercel CLI:

```bash
npm i -g vercel
vercel        # proyek baru
vercel --prod # deploy produksi
```

---

## 5. Struktur Proyek

```
src/
├── app/
│   ├── layout.tsx              # font, metadata, provider, shell aplikasi
│   ├── page.tsx                # halaman pembuka + input nama tampilan
│   ├── globals.css             # tema Tailwind (kertas peta, tinta navy, aksen stempel)
│   ├── dashboard/page.tsx      # dashboard pemain
│   ├── map/page.tsx            # peta eksplorasi (dynamic import, SSR dimatikan)
│   ├── missions/
│   │   ├── page.tsx            # daftar misi
│   │   └── [id]/page.tsx       # detail misi (skenario → kuis → hasil)
│   ├── results/page.tsx        # hasil permainan (tabel rekap)
│   ├── achievements/page.tsx   # lencana pencapaian
│   └── about/page.tsx          # tentang aplikasi + penafian
├── components/
│   ├── layout/                 # AppFrame, AppSidebar, AppHeader
│   ├── dashboard/              # DashboardOverview, PlayerProfile, XPProgress
│   ├── map/                    # InteractiveMap, MapMarker, LocationPopup, MapLegend, MapSkeleton
│   ├── missions/               # MissionCard, MissionDetail, ScenarioPanel, QuizQuestion,
│   │                           # AnswerFeedback, MissionResultView
│   ├── gamification/           # AchievementCard, AchievementList, AchievementToast
│   └── ui/                     # Logo, ResetProgressDialog
├── data/
│   ├── locations.ts            # 5 titik simulasi + koordinat
│   ├── missions.ts             # skenario, tujuan, 3 soal + penjelasan tiap misi
│   ├── achievements.ts         # definisi lencana
│   └── locations.geojson       # data GeoJSON untuk keperluan GIS
├── lib/
│   ├── storage.ts              # baca/tulis/validasi LocalStorage
│   ├── scoring.ts              # XP, level, persentase skor
│   ├── achievements.ts         # evaluasi syarat lencana
│   ├── game-engine.ts          # penilaian kuis & perhitungan hasil
│   └── game-context.tsx        # state global (React Context) + hook useGame
└── types/index.ts              # tipe bersama
public/
├── images/                     # tekstur kertas peta, meja kerja, peta garis tinta
└── ...
```

---

## 6. Sistem Skor

| Aksi | XP |
| --- | --- |
| Jawaban benar | +10 |
| Menyelesaikan misi | +20 |
| Maksimum per misi | 50 |
| Total maksimum (5 misi) | 250 |

| Level | Rentang XP |
| --- | --- |
| 1 | 0–49 |
| 2 | 50–99 |
| 3 | 100–149 |
| 4 | 150–199 |
| 5 | ≥ 200 |

XP hanya diberikan **satu kali** per misi; pengulangan menghasilkan status ulangan dengan
`0 XP`.

### Lencana

`Penjelajah Pemula` · `Penjaga Obat` · `Sahabat Antibiotik` · `Pembelajar Aktif` ·
`GeoPharma Master`

---

## 7. Batasan yang Diketahui

- **Situs statis sepenuhnya.** Tidak ada backend, akun pengguna, atau sinkronisasi antar
  perangkat — progres hidup di `localStorage` peramban masing-masing.
- **Koordinat adalah simulasi.** Kelima titik dibuat di sekitar Jember untuk demonstrasi GIS,
  bukan lokasi fasilitas nyata.
- **Materi bersifat edukatif umum.** Tidak ada diagnosis, dosis personal, atau rekomendasi
  terapi untuk individu tertentu.
- **Bergantung pada ubin OpenStreetMap.** Bila jaringan diblokir, peta menampilkan pesan galat
  yang jelas dan seluruh alur permainan tetap dapat digunakan melalui **Daftar Misi**.
- **Belum ada mode luring penuh** untuk peta (ubin tidak di-cache antar sesi).
- **Belum ada uji coba pengguna** dengan populasi sasaran; umpan balik pedagogis perlu
  divalidasi melalui studi lebih lanjut.

---

## 8. Lisensi & Atribusi

- Basemap: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- Ikon: [Lucide](https://lucide.dev) (ISC).
- Peta: Leaflet (BSD-2-Clause).
