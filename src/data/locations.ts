import type { EduLocation } from "@/types";

/**
 * Titik-tidik di bawah adalah SIMULASI PENDIDIKAN FIKTIF.
 * Bukan apotek, puskesmas, sekolah, rumah, atau fasilitas kesehatan nyata.
 * Koordinat dibuat perkiraan di sekitar kota Jember, Jawa Timur, untuk keperluan demo GIS.
 */
export const LOCATIONS: EduLocation[] = [
  {
    id: "rumah-simulasi",
    code: "SIM-01",
    name: "Rumah Simulasi Kaliwates",
    category: "rumah",
    categoryLabel: "Rumah — Penyimpanan Obat",
    coordinates: [-8.1652, 113.7021],
    description:
      "Rumah contoh tempat mahasiswa menemukan obat-obatan tersimpan di berbagai tempat: di dekat jendela, di dapur lembap, dan di dalam kotak P3K.",
    educationalNote:
      "Penyimpanan obat yang salah (terpapar cahaya, kelembapan, dan panas) dapat menurunkan kualitas obat sebelum tanggal kedaluwarsa. Simpan pada suhu ruang, kering, tertutup, dan jauh dari jangkauan anak-anak.",
    missionId: "misi-rumah",
    isSimulation: true,
  },
  {
    id: "apotek-simulasi",
    code: "SIM-02",
    name: "Apotek Simulasi Wijaya",
    category: "apotek",
    categoryLabel: "Apotek — Penggunaan Obat yang Benar",
    coordinates: [-8.1734, 113.6912],
    description:
      "Counter apotek simulasi di mana pasien membeli obat bebas tetapi tidak memahami aturan pakai dan peringatan pada kemasan.",
    educationalNote:
      "Baca label obat secara utuh: dosis, frekuensi, durasi, dan bahan aktif. Duplikasi bahan aktif yang sama (misalnya parasetamol) dari dua produk dapat menyebabkan kelebihan dosis.",
    missionId: "misi-apotek",
    isSimulation: true,
  },
  {
    id: "puskesmas-simulasi",
    code: "SIM-03",
    name: "Puskesmas Simulasi Patrang",
    category: "puskesmas",
    categoryLabel: "Puskesmas — Penggunaan Antibiotik",
    coordinates: [-8.1471, 113.7143],
    description:
      "Unit layanan simulasi tempat warga ingin menggunakan sisa antibiotik dari sakit sebelumnya untuk keluhan mirip flu.",
    educationalNote:
      "Antibiotik bekerja terhadap bakteri, bukan virus. Penggunaan antibiotik yang tidak tepat mempercepat terjadinya resistensi antimikroba — ancaman kesehatan global yang serius.",
    missionId: "misi-puskesmas",
    isSimulation: true,
  },
  {
    id: "sekolah-simulasi",
    code: "SIM-04",
    name: "SMA Simulasi Jember Barat",
    category: "sekolah",
    categoryLabel: "Sekolah — Swamedikasi",
    coordinates: [-8.1812, 113.6804],
    description:
      "Lingkungan sekolah simulasi tempat siswa mengalami sakit kepala ringan dan ingin memilih obat bebas sendiri.",
    educationalNote:
      "Swamedikasi yang bertanggung jawab berarti membaca label, mematuhi aturan pakai, mengenali tanda bahaya yang perlu penilaian tenaga kesehatan, dan bertanya kepada apoteker bila ragu.",
    missionId: "misi-sekolah",
    isSimulation: true,
  },
  {
    id: "lingkungan-simulasi",
    code: "SIM-05",
    name: "Balai Warga Simulasi Sumbersari",
    category: "lingkungan",
    categoryLabel: "Lingkungan Masyarakat — Literasi Obat",
    coordinates: [-8.1903, 113.7186],
    description:
      "Balai warga simulasi tempat informasi kesehatan tentang obat beredar cepat melalui media sosial dan pesan berantai.",
    educationalNote:
      "Literasi obat berarti menilai sumber informasi secara kritis: cek identitas penulis, bukti ilmiah, dan kejelasan afiliasi. Untuk keputusan pengobatan, konfirmasikan ke apoteker atau tenaga kesehatan.",
    missionId: "misi-lingkungan",
    isSimulation: true,
  },
];

export const MAP_CENTER: [number, number] = [-8.172, 113.697];
export const MAP_ZOOM = 13;

export function getLocationById(id: string): EduLocation | undefined {
  return LOCATIONS.find((l) => l.id === id);
}
