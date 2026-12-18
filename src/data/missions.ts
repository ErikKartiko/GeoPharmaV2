import type { Mission } from "@/types";

export const MISSIONS: Mission[] = [
  {
    id: "misi-rumah",
    locationId: "rumah-simulasi",
    code: "MISI 01",
    title: "Penyimpanan Obat yang Aman di Rumah",
    category: "rumah",
    categoryLabel: "Home Medication Safety",
    scenario:
      "Di rumah simulasi Kaliwates, seorang mahasiswa menemukan beberapa obat tersimpan di tempat berbeda: satu botol sirup di tepi jendela yang terkena sinar matahari langsung, sebungkus tablet di dalam kamar mandi yang lembap, dan beberapa strip tablet di dalam kotak P3K bersama obat kedaluwarsa. Ia tidak yakin obat mana yang masih aman digunakan.",
    objective:
      "Identifikasi praktik penyimpanan obat yang aman dan tindakan pemeriksaan yang harus dilakukan sebelum obat digunakan.",
    instructions: [
      "Periksa kondisi penyimpanan tiap obat pada skenario (cahaya, kelembapan, suhu).",
      "Tentukan kemasan dan sifat obat yang memerlukan penyimpanan khusus.",
      "Cermati tanggal kedaluwarsa serta integritas kemasan sebelum obat digunakan.",
      "Jawab tiga pertanyaan latihan, lalu baca umpan balik edukatifnya.",
    ],
    objectives: [
      "Menjelaskan prinsip penyimpanan obat pada suhu ruang, tempat kering, dan terlindung cahaya.",
      "Mengenali kelompok obat yang memerlukan penyimpanan khusus.",
      "Menilai peran tanggal kedaluwarsa dan kondisi kemasan terhadap keamanan obat.",
    ],
    questions: [
      {
        id: "q1-rumah",
        prompt:
          "Manakah tempat penyimpanan yang paling tepat untuk sebagian besar obat rumah tangga?",
        options: [
          "Di tepi jendela agar mudah dilihat saat membutuhkan",
          "Di kamar mandi yang sering terkena uap air",
          "Di dalam lemari tertutup pada suhu ruang dan tempat kering",
          "Di dalam mobil karena suhu stabil sepanjang hari",
        ],
        correctIndex: 2,
        explanation:
          "Sebagian besar obat paling stabil pada suhu ruang, tempat kering, dan terhindar dari cahaya langsung. Paparan cahaya dan kelembapan mempercepat degradasi zat aktif, sedangkan panas di dalam mobil dapat melebihi batas suhu yang aman untuk penyimpanan obat.",
      },
      {
        id: "q2-rumah",
        prompt:
          "Obat mana yang secara spesifik memerlukan instruksi penyimpanan khusus seperti pendinginan?",
        options: [
          "Tablet parasetamol berbentuk strip",
          "Sirup batuk dalam botol tertutup",
          "Obat insulin atau suspensi tertentu yang tertulis \"simpan di dalam kulkas\"",
          "Vitamin C tablet dalam botol",
        ],
        correctIndex: 2,
        explanation:
          "Beberapa produk seperti insulin dan sebagian suspensi atau supositoria harus didinginkan pada 2–8 °C sesuai label. Produk lain umumnya cukup pada suhu ruang. Selalu ikuti instruksi penyimpanan yang tertera pada kemasan atau lembar informasi obat, bukan kebiasaan umum.",
      },
      {
        id: "q3-rumah",
        prompt:
          "Apa yang harus dilakukan sebelum obat dikonsumsi, terutama bila kemasan sudah tidak utuh?",
        options: [
          "Mengandalkan ingatan bahwa obat tersebut masih baru dibeli",
          "Memeriksa tanggal kedaluwarsa, integritas kemasan, dan kondisi fisik obat",
          "Menambah dosis agar efeknya lebih cepat terasa",
          "Mencampur beberapa obat sekaligus agar lebih praktis",
        ],
        correctIndex: 1,
        explanation:
          "Tanggal kedaluwarsa menjamin potensi dan keamanan obat sampai waktu tertentu, tetapi kemasan yang rusak, lembap, atau berubah warna menandakan kerusakan lebih awal. Pemeriksaan kemasan dan kondisi fisik obat adalah langkah wajib sebelum obat digunakan.",
      },
    ],
    takeaway:
      "Simpan obat pada lemari tertutup dengan suhu ruang dan tempat kering, jauhkan dari sinar matahari langsung, selalu periksa tanggal kedaluwarsa dan kondisi kemasan, serta pisahkan obat kedaluwarsa dari obat yang masih layak.",
    reflectionPrompt: "Apa hal penting yang Anda pelajari dari misi ini?",
    xpMax: 50,
  },
  {
    id: "misi-apotek",
    locationId: "apotek-simulasi",
    code: "MISI 02",
    title: "Penggunaan Obat yang Benar di Apotek",
    category: "apotek",
    categoryLabel: "Rational Medication Use",
    scenario:
      "Di counter apotek simulasi, seorang pasien membeli obat bebat (OTC) untuk keluhan pegal linu. Ia tidak membaca label, tidak memahami arti frekuensi pemberian, dan pernah mengonsumsi dua produk sekaligus karena merasa satu produk belum cukup. Petugas apotek menyadari adanya risiko duplikasi bahan aktif.",
    objective:
      "Pahami cara membaca label obat, menghindari duplikasi bahan aktif, dan mengetahui kapan harus bertanya kepada apoteker.",
    instructions: [
      "Baca label obat secara utuh: nama obat, bahan aktif, dosis, dan frekuensi.",
      "Cocokkan bahan aktif pada dua produk sebelum dikonsumsi bersamaan.",
      "Catati kapan instruksi tidak jelas sehingga perlu ditanyakan kepada apoteker.",
      "Jawab tiga pertanyaan, lalu cermati penjelasannya.",
    ],
    objectives: [
      "Menafsirkan informasi dosis dan frekuensi pemberian pada label obat.",
      "Mendeteksi duplikasi bahan aktif antarproduk.",
      "Menyadari batas swamedikasi dan peran konsultasi apoteker.",
    ],
    questions: [
      {
        id: "q1-apotek",
        prompt:
          "Label tertulis: \"3 kali sehari sesudah makan\". Pernyataan mana yang benar?",
        options: [
          "Obat diminum tiga tablet sekaligus sekali dalam sehari",
          "Obat diminum sekitar tiga kali dalam satu hari, sesuai jadwal makan",
          "Obat diminum setiap tiga jam tanpa memperhatikan makan",
          "Obat diminum hanya saat keluhan muncul",
        ],
        correctIndex: 1,
        explanation:
          "\"3 kali sehari\" berarti obat diberikan tiga kali dalam sehari dengan jarak yang teratur, bukan tiga tablet sekaligus. Kata \"sesudah makan\" memberi instruksi waktu pemberian agar iritasi lambung berkurang. Dosis dan frekuensi harus dibaca sebagai satu kesatuan.",
      },
      {
        id: "q2-apotek",
        prompt:
          "Pasien ingin mengonsumsi dua produk untuk flu yang sama. Mengapa perlu diperiksa dulu bahan aktifnya?",
        options: [
          "Karena kedua produk pasti selalu aman dikombinasikan",
          "Karena warna kemasan keduanya berbeda",
          "Karena bahan aktif yang sama dapat terduplikasi sehingga terjadi kelebihan dosis",
          "Karena merek yang berbeda selalu memiliki dosis lebih tinggi",
        ],
        correctIndex: 2,
        explanation:
          "Banyak produk kombinasi mengandung bahan aktif yang sama, misalnya parasetamol. Mengonsumsi dua produk sekaligus tanpa memeriksa komposisi dapat menyebabkan penggunaan bahan aktif melebihi dosis harian maksimal dan menambah beban pada organ tubuh.",
      },
      {
        id: "q3-apotek",
        prompt:
          "Kapan sebaiknya Anda bertanya kepada apoteker sebelum mengonsumsi obat?",
        options: [
          "Hanya jika obat tersebut sangat mahal",
          "Ketika aturan pakai tidak jelas, Anda sedang memakai obat lain, atau ada kondisi khusus",
          "Hanya jika Anda sudah pernah mengonsumsi obat tersebut",
          "Tidak perlu, karena label sudah cukup lengkap",
        ],
        correctIndex: 1,
        explanation:
          "Apoteker adalah sumber informasi obat yang dapat membantu memeriksa interaksi, duplikasi bahan aktif, dan kesesuaian dosis. Konsultasi menjadi penting ketika instruksi tidak jelas, ada obat lain yang sedang digunakan, atau terdapat kondisi khusus seperti kehamilan dan penyakit penyerta.",
      },
    ],
    takeaway:
      "Baca label obat secara utuh sebelum mengonsumsi, cocokkan bahan aktif untuk menghindari duplikasi dosis, dan tanyakan kepada apoteker ketika aturan pakai tidak jelas.",
    reflectionPrompt: "Apa hal penting yang Anda pelajari dari misi ini?",
    xpMax: 50,
  },
  {
    id: "misi-puskesmas",
    locationId: "puskesmas-simulasi",
    code: "MISI 03",
    title: "Penggunaan Antibiotik yang Bertanggung Jawab",
    category: "puskesmas",
    categoryLabel: "Antibiotic Awareness",
    scenario:
      "Di puskesmas simulasi Patrang, seorang warga datang dengan keluhan pilek, batuk, dan demam selama dua hari. Ia membawa sisa antibiotik dari sakit sebelumnya dan ingin langsung mengonsumsinya agar cepat sembuh, tanpa pemeriksaan dari tenaga kesehatan.",
    objective:
      "Pahami indikasi antibiotik yang tepat dan konsekuensi penggunaan antibiotik yang tidak rasional terhadap resistensi antimikroba.",
    instructions: [
      "Bedakan penyebab infeksi virus dan bakteri pada keluhan yang dialami.",
      "Tentukan siapa yang berwenang menentukan kebutuhan antibiotik.",
      "Nilai dampak penggunaan antibiotik yang tidak tepat terhadap resistensi.",
      "Jawab tiga pertanyaan, lalu pelajari penjelasannya.",
    ],
    objectives: [
      "Menjelaskan bahwa antibiotik tidak efektif untuk infeksi virus.",
      "Memahami peran penilaian tenaga kesehatan dan resep dalam terapi antibiotik.",
      "Menghubungkan penggunaan antibiotik yang tidak tepat dengan resistensi antimikroba.",
    ],
    questions: [
      {
        id: "q1-puskesmas",
        prompt:
          "Seseorang mengalami pilek dan batuk yang umumnya disebabkan virus. Bagaimana sikap yang tepat terhadap antibiotik?",
        options: [
          "Antibiotik tetap diberikan agar infeksi tidak menyebar",
          "Antibiotik tidak diperlukan karena bekerja terhadap bakteri, bukan virus",
          "Antibiotik diminum setengah dosis saja untuk berjaga-jaga",
          "Antibiotik digunakan sampai gejala hilang sepenuhnya",
        ],
        correctIndex: 1,
        explanation:
          "Antibiotik hanya aktif melawan bakteri dan tidak memiliki efek pada virus penyebab flu. Penggunaannya pada infeksi virus tidak mempercepat pemulihan, justru memperkenalkan risiko efek samping dan memperbesar tekanan seleksi terhadap bakteri resisten.",
      },
      {
        id: "q2-puskesmas",
        prompt:
          "Siapa yang seharusnya menentukan apakah seseorang memerlukan antibiotik?",
        options: [
          "Petugas apotek tanpa pemeriksaan apa pun",
          "Pasien sendiri berdasarkan pengalaman sebelumnya",
          "Tenaga kesehatan berdasarkan penilaian klinis dan, bila perlu, resep",
          "Iklan obat yang beredar di media sosial",
        ],
        correctIndex: 2,
        explanation:
          "Penentuan kebutuhan antibiotik memerlukan penilaian gejala, riwayat, dan bila diperlukan pemeriksaan penunjang oleh tenaga kesehatan. Obat antibiotik di banyak negara termasuk obat yang hanya boleh digunakan dengan resep untuk memastikan indikasinya benar.",
      },
      {
        id: "q3-puskesmas",
        prompt:
          "Mengapa penggunaan antibiotik yang tidak tepat berbahaya bagi masyarakat?",
        options: [
          "Karena antibiotik menyebabkan alergi pada semua orang",
          "Karena dapat mempercepat terjadinya resistensi antimikroba sehingga obat menjadi tidak efektif",
          "Karena antibiotik selalu merusak lambung secara permanen",
          "Karena antibiotik menurunkan imunitas tubuh selamanya",
        ],
        correctIndex: 1,
        explanation:
          "Penggunaan antibiotik tanpa indikasi yang benar, dosis yang tidak tepat, atau durasi yang tidak tuntas memberi tekanan seleksi pada bakteri. Bakteri yang bertahan menjadi resisten dan menyebar, sehingga pengobatan infeksi bakteri di masa depan menjadi lebih sulit. Resistensi antimikroba adalah ancaman kesehatan global.",
      },
    ],
    takeaway:
      "Antibiotik tidak untuk infeksi virus, penggunaannya harus berdasarkan penilaian tenaga kesehatan, dan penggunaan yang tidak rasional mempercepat resistensi antimikroba.",
    reflectionPrompt: "Apa hal penting yang Anda pelajari dari misi ini?",
    xpMax: 50,
  },
  {
    id: "misi-sekolah",
    locationId: "sekolah-simulasi",
    code: "MISI 04",
    title: "Swamedikasi yang Bertanggung Jawab",
    category: "sekolah",
    categoryLabel: "Responsible Self-Medication",
    scenario:
      "Di SMA simulasi Jember Barat, seorang siswa mengalami sakit kepala ringan sebelum ujian. Ia ingin membeli obat bebas tanpa membaca label dan belum mengetahui tanda-tanda yang seharusnya membuatnya memeriksakan diri ke tenaga kesehatan.",
    objective:
      "Pahami batas swamedikasi yang aman, cara membaca label obat bebas, dan situasi yang memerlukan konsultasi profesional.",
    instructions: [
      "Kenali tanda bahaya yang memerlukan penilaian tenaga kesehatan.",
      "Baca label obat bebas: bahan aktif, dosis, dan peringatan.",
      "Tentukan kapan konsultasi apoteker diperlukan.",
      "Jawab tiga pertanyaan, lalu baca umpan baliknya.",
    ],
    objectives: [
      "Mengenali red flag yang mengharuskan pemeriksaan medis.",
      "Menerapkan pembacaan label sebelum mengonsumsi obat bebas.",
      "Menentukan situasi yang memerlukan konsultasi apoteker.",
    ],
    questions: [
      {
        id: "q1-sekolah",
        prompt:
          "Sakit kepala disertai kekakuan leher, kebingungan, penglihatan ganda, atau nyeri hebat mendadak. Apa yang sebaiknya dilakukan?",
        options: [
          "Menambah dosis obat bebas agar nyeri cepat hilang",
          "Menunda dan menunggu sampai sembuh sendiri",
          "Segera memeriksakan diri ke tenaga kesehatan karena itu tanda bahaya",
          "Mengonsumsi antibiotik sisa dari teman",
        ],
        correctIndex: 2,
        explanation:
          "Gejala tersebut merupakan tanda bahaya (red flag) yang memerlukan penilaian tenaga kesehatan segera. Swamedikasi hanya tepat untuk keluhan ringan dengan penyebab yang jelas; pada gejala berat atau tidak biasa, penundaan dapat menunda penanganan yang sebenarnya diperlukan.",
      },
      {
        id: "q2-sekolah",
        prompt:
          "Apa langkah pertama sebelum mengonsumsi obat bebas untuk sakit kepala?",
        options: [
          "Membaca label: bahan aktif, dosis, frekuensi, dan peringatan",
          "Memilih kemasan dengan warna paling mencolok",
          "Membagi tablet menjadi dua agar dosis lebih ringan",
          "Mengonsumsi dua produk sekaligus agar lebih cepat",
        ],
        correctIndex: 0,
        explanation:
          "Label memberi informasi bahan aktif, dosis maksimal dalam sehari, frekuensi, dan peringatan seperti pantangan tertentu. Membaca label mencegah kelebihan dosis dan duplikasi bahan aktif, serta membantu Anda memilih produk yang sesuai dengan keluhan.",
      },
      {
        id: "q3-sekolah",
        prompt:
          "Dalam situasi mana konsultasi kepada apoteker sangat diperlukan?",
        options: [
          "Ketika Anda sudah yakin dengan pilihan sendiri",
          "Ketika keluhan berlangsung lama, obat diminum bersama obat lain, atau Anda ragu membaca label",
          "Ketika harga obat sedang promo",
          "Ketika kemasan obat sudah pernah Anda beli sebelumnya",
        ],
        correctIndex: 1,
        explanation:
          "Apoteker membantu menilai kesesuaian obat dengan keluhan, mendeteksi interaksi dengan obat lain, dan memastikan dosis aman. Konsultasi menjadi penting bila keluhan tidak membaik, ada obat lain yang digunakan, atau informasi label tidak Anda pahami.",
      },
    ],
    takeaway:
      "Swamedikasi hanya untuk keluhan ringan: baca label, ikuti dosis dan peringatan, kenali tanda bahaya yang perlu pemeriksaan, dan tanyakan kepada apoteker bila ragu.",
    reflectionPrompt: "Apa hal penting yang Anda pelajari dari misi ini?",
    xpMax: 50,
  },
  {
    id: "misi-lingkungan",
    locationId: "lingkungan-simulasi",
    code: "MISI 05",
    title: "Literasi Informasi Obat di Masyarakat",
    category: "lingkungan",
    categoryLabel: "Medication Information Literacy",
    scenario:
      "Di balai warga simulasi Sumbersari, beredar pesan yang menyebut sebuah suplemen dapat \"menyembuhkan semua penyakit\" dan \"tanpa efek samping sama sekali\". Informasi tersebut disebarluaskan tanpa menyebut sumber, penulis, atau bukti ilmiah, dan warga mulai ragu mana yang perlu dipercaya.",
    objective:
      "Nilai informasi obat secara kritis dengan mengenali sumber yang kredibel dan klaim yang menyesatkan.",
    instructions: [
      "Periksa identitas penulis, afiliasi, dan bukti ilmiah yang dilampirkan.",
      "Kenali pola klaim yang berlebihan dan tidak ilmiah.",
      "Tentukan sumber rujukan yang dapat dipercaya untuk keputusan pengobatan.",
      "Jawab tiga pertanyaan, lalu renungkan penjelasannya.",
    ],
    objectives: [
      "Mengidentifikasi ciri informasi kesehatan yang kredibel.",
      "Mengenali klaim obat yang menyesatkan.",
      "Memahami peran apoteker dan tenaga kesehatan sebagai sumber informasi.",
    ],
    questions: [
      {
        id: "q1-lingkungan",
        prompt:
          "Mana yang paling dapat dipercaya sebagai sumber informasi obat?",
        options: [
          "Postingan tanpa sumber yang menyebut obat \"pasti ampuh\"",
          "Pesan berantai dari grup tanpa menyebut penulis",
          "Informasi dari lembaga kesehatan resmi atau literatur ilmiah dengan penulis dan bukti yang jelas",
          "Testimoni tanpa data dari satu orang saja",
        ],
        correctIndex: 2,
        explanation:
          "Informasi kredibel menyebut identitas penulis atau lembaga, memuat bukti ilmiah, dan dapat diverifikasi. Lembaga kesehatan resmi serta literatur ilmiah memenuhi kriteria tersebut, sedangkan testimoni individu dan pesan tanpa sumber tidak dapat dijadikan dasar keputusan pengobatan.",
      },
      {
        id: "q2-lingkungan",
        prompt:
          "Pernyataan \"obat ini menyembuhkan semua penyakit dan tanpa efek samping\" termasuk contoh…",
        options: [
          "Klaim yang menyesatkan karena menjamin efek mutlak tanpa bukti",
          "Informasi yang wajar karena disebutkan tanpa efek samping",
          "Saran dokter yang telah teruji",
          "Rekomendasi apoteker yang sah",
        ],
        correctIndex: 0,
        explanation:
          "Tidak ada obat yang bekerja untuk semua penyakit dan tanpa efek samping. Klaim mutlak semacam ini merupakan pola penyesatan yang umum: ia menjanjikan hasil pasti, menghindari penyebutan dosis dan risiko, serta tidak didukung bukti yang dapat diverifikasi.",
      },
      {
        id: "q3-lingkungan",
        prompt:
          "Setelah menemukan informasi obat yang membingungkan, langkah terbaik adalah…",
        options: [
          "Langsung membeli dan mengonsumsinya agar tidak ketinggalan",
          "Meneruskan informasi tersebut ke grup lain",
          "Mengonfirmasikan kepada apoteker atau tenaga kesehatan sebelum mengambil keputusan",
          "Menggandakan dosis agar hasilnya lebih terlihat",
        ],
        correctIndex: 2,
        explanation:
          "Apoteker dan tenaga kesehatan dapat menilai informasi berdasarkan bukti, riwayat pengobatan, dan kondisi Anda. Konfirmasi profesional mencegah penggunaan obat yang tidak tepat dan membantu Anda membedakan informasi yang dapat dipercaya dari klaim yang menyesatkan.",
      },
    ],
    takeaway:
      "Periksa sumber, penulis, dan bukti ilmiah sebelum mempercayai informasi obat; waspadai klaim mutlak; dan konfirmasikan keputusan pengobatan kepada apoteker atau tenaga kesehatan.",
    reflectionPrompt: "Apa hal penting yang Anda pelajari dari misi ini?",
    xpMax: 50,
  },
];

export function getMissionById(id: string): Mission | undefined {
  return MISSIONS.find((m) => m.id === id);
}
