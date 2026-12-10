export type ServiceCategoryId =
  | 'sertifikasi'
  | 'inspeksi'
  | 'welding-ndt'
  | 'servis-installer'
  | 'manpower'
  | 'konsultasi';

export interface ServiceSubGroup {
  groupTitle: string;
  items: string[];
}

export interface ServiceItem {
  id: ServiceCategoryId;
  index: string;
  menuLabel: string;
  title: string;
  shortSummary: string;
  highlights: string[];
  description: string;
  subGroups?: ServiceSubGroup[];
  standards: string[];
  showStandards?: boolean;
  deliverablesTitle?: string;
  deliverables: string[];
  methodology: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'sertifikasi',
    index: '01',
    menuLabel: 'Sertifikasi dan re-sertifikasi',
    title: 'Sertifikasi & Re-Sertifikasi',
    shortSummary: 'Pengurusan perizinan berbagai bidang.',
    highlights: ['K3', 'SIA / SILO', 'SIO', 'SLO', 'SLF', 'RKK / SKK'],
    description:
      'Pendampingan end-to-end mulai dari audit kesiapan dokumen, pemeriksaan teknis lapangan, pengujian riksa uji bersama instansi berwenang, hingga penerbitan sertifikat baru maupun re-sertifikasi berkala untuk memastikan kepatuhan penuh terhadap regulasi nasional.',
    subGroups: [
      {
        groupTitle: 'Ruang Lingkup',
        items: [
          'K3 (Keselamatan dan Kesehatan Kerja)',
          'SIA / SILO (Surat Izin Alat / Surat Izin Laik Operasi)',
          'SIO / Lisensi Operator (Surat Izin Operator)',
          'SLO (Sertifikat Laik Operasi)',
          'SLF (Sertifikat Laik Fungsi)',
          'RKK / SKK (Rekomendasi Keselamatan Kebakaran / Sertifikat Keselamatan Kebakaran)',
        ],
      },
    ],
    standards: [
      'UU No. 1 Tahun 1970 tentang Keselamatan Kerja',
      'Permenaker RI & Regulasi Kemnaker',
      'UU Ketenagalistrikan & Standar ESDM / DJK',
      'PP No. 16 Tahun 2021 tentang Bangunan Gedung (SLF)',
    ],
    deliverables: [
      'Laporan Hasil Riksa Uji & Evaluasi Teknis Terverifikasi',
      'Sertifikat Resmi / Surat Keterangan Layak Operasi (SILO/SIA/SLO/SLF)',
      'Matriks Jadwal Re-Sertifikasi & Pengingat Kepatuhan Tahunan',
      'Berita Acara Pemeriksaan Lapangan & Rekomendasi Perbaikan',
    ],
    methodology: [
      'Audit dokumen teknis dan gambar instalasi (As-Built Drawing)',
      'Pengujian lapangan non-destruktif, kelistrikan, dan uji beban',
      'Koordinasi verifikasi dengan lembaga inspeksi dan instansi terkait',
      'Penerbitan sertifikat serta arsip digital kepatuhan perusahaan',
    ],
  },
  {
    id: 'inspeksi',
    index: '02',
    menuLabel: 'Inspeksi dan asessment',
    title: 'Inspeksi dan Asessment',
    shortSummary:
      'Pemeriksaan, penilaian, uji fungsi kondisi fisik, performa termal, integritas struktur, uji fungsi dan keandalan proteksi sistem mekanikal maupun elektrikal.',
    highlights: ['Visual Check', 'Alat Ukur Valid', 'Uji Fungsi', 'Uji Pembebanan'],
    description:
      'Layanan inspeksi teknis komprehensif untuk mendeteksi anomali dini sebelum terjadi kegagalan peralatan, mengoptimalkan umur aset produksi, serta menjamin keamanan operasional seluruh infrastruktur mekanikal dan kelistrikan bertegangan menengah hingga rendah.',
    subGroups: [
      {
        groupTitle: 'Inspeksi & Asessment Mekanikal - Elektrikal',
        items: [
          'Pemeriksaan secara visual',
          'Penilaian secara aktual dengan menggunakan alat ukur untuk mengetahui hasil yang valid',
          'Uji Fungsi dan Uji pembebanan untuk mengetahui kualitas alat',
        ],
      },
    ],
    standards: [
      'PUIL 2011 / SNI 0225',
      'IEC 60364 & IEEE Electrical Maintenance Standards',
      'ASME Boiler & Pressure Vessel Code',
      'NFPA 25 (Inspection & Testing of Water-Based Fire Protection)',
    ],
    deliverables: [
      'Engineering Inspection Report lengkap dengan dokumentasi visual & termografi',
      'Profil Pengukuran Grounding, Tahanan Isolasi & Beban Fasa',
      'Daftar Prioritas Mitigasi Risiko (Critical, Major, Minor)',
      'Rekomendasi Perawatan Preventif Berbasis Kondisi Aset',
    ],
    methodology: [
      'Visual & dimensional check sesuai spesifikasi pabrikan',
      'Pengukuran presisi menggunakan instrumen terkalibrasi',
      'Analisis tren degradasi komponen dan evaluasi risiko keselamatan',
      'Pembuatan Laporan Hasil Pemeriksaan dan Pengujian (LHPP)',
    ],
  },
  {
    id: 'welding-ndt',
    index: '03',
    menuLabel: 'Welding inspektor dan ndt',
    title: 'Welding Inspector dan NDT',
    shortSummary:
      'Pengawasan dan pemeriksaan serta pengujian hasil dari pengelasan dengan metode tidak merusak (Non Destructive Testing) oleh inspector ASNT level II',
    highlights: ['VT', 'MT', 'PT', 'UT', 'RT / RI'],
    description:
      'Mengawasi dan menjamin hasil dari proses pengelasan sesuai dengan standar melalui pengawasan Welding Inspector yang bersertifikasi. Serta melakukan asessment dan pengujian hasil pengelasan dengan metode tidak merusak (Non Destructive Testing) oleh ASNT Level II untuk sektor manufaktur, fabrikasi, konstruksi, maupun jaringan pipa industri.',
    subGroups: [
      {
        groupTitle: 'Metode Pengujian Non-Destructive Testing (NDT)',
        items: [
          'VT (Visual Testing) — Pemeriksaan profil las, dimensi, dan diskontinuitas permukaan',
          'MT (Magnetic Particle Testing) — Deteksi retak permukaan & sub-permukaan pada material feromagnetik',
          'PT (Liquid Penetrant Testing) — Deteksi cacat terbuka permukaan pada material non-porous',
          'UT (Ultrasonic Testing) — Pengukuran ketebalan dinding & deteksi cacat internal dengan gelombang ultrasonik',
          'RT / RI (Radiographic Testing & Radiographic Interpretation) — Inspeksi radiografi internal & pembacaan film las',
        ],
      },
    ],
    standards: [
      'AWS D1.1 Structural Welding Code',
      'ASME Section V (Nondestructive Examination) & Section IX',
      'API 1104 & API 650 / 653',
      'ISO 9712 & ASNT SNT-TC-1A Qualification',
    ],
    deliverables: [
      'NDT Examination Report resmi per sambungan (Weld Map & Joint Traceability)',
      'Verifikasi WPS (Welding Procedure Specification) & PQR',
      'Evaluasi Kualifikasi Juru Las (Welder Qualification Record)',
      'Radiographic Film Interpretation Sheet & Ultrasonic Thickness Mapping',
    ],
    methodology: [
      'Review WPS, PQR, dan sertifikat material (Mill Certificate)',
      'Inspeksi fit-up sebelum pengelasan dan monitoring parameter selama pengelasan',
      'Pelaksanaan uji NDT (VT, MT, PT, UT, RT) sesuai acceptance criteria standar',
      'Final release & dokumentasi kualitas untuk serah terima proyek',
    ],
  },
  {
    id: 'servis-installer',
    index: '04',
    menuLabel: 'Servis & installer',
    title: 'Servis & Installer Mekanikal - Elektrikal',
    shortSummary:
      'Pekerjaan instalasi baru, retrofit, commissioning, dan perawatan berkala sistem energi, proteksi petir, serta panel distribusi.',
    highlights: ['Genset & Hydrant', 'PLTS', 'Trafo & Cubical', 'Panel Listrik & MCFA'],
    description:
      'Eksekusi instalasi dan pemeliharaan terpadu yang presisi serta menerapkan sistem kerja 3S (sebelum, sesaat dan sesudah) untuk keandalan sistem energi cadangan, energi surya, proteksi kebakaran di dalam infrastruktur untuk mendapatkan hasil yang sesuai dengan standar.',
    subGroups: [
      {
        groupTitle: 'Divisi Mekanikal',
        items: [
          'Genset — Instalasi unit, sinkronisasi panel ATS/AMF, overhaul, dan servis berkala',
          'Hydrant System — Pemasangan jaringan pipa hydrant, pilar, box, dan pompa pemadam',
          'PLTS (Pembangkit Listrik Tenaga Surya) — Desain struktur, pemasangan modul surya, inverter, dan integrasi jaringan',
        ],
      },
      {
        groupTitle: 'Divisi Elektrikal',
        items: [
          'Trafo — Instalasi transformator distribusi, oil purification, dan pengujian rasio/isolasi',
          'Cubical — Pemasangan & maintenance switchgear tegangan menengah (20 kV)',
          'Panel Listrik — Fabrikasi, instalasi, & perawatan LVMDP, SDP, dan Capacitor Bank',
          'Penyalur Petir — Instalasi sistem proteksi eksternal konvensional/elektrostatis & grounding',
          'Panel MCFA System — Instalasi & integrasi Master Control Fire Alarm beserta detektor',
        ],
      },
    ],
    standards: [
      'PUIL & Standar SPLN PLN',
      'SNI 03-7015 (Sistem Proteksi Petir pada Bangunan Gedung)',
      'NFPA 20 & NFPA 72 (Fire Pump & Fire Alarm System)',
      'IEC 62446 (Grid Connected Photovoltaic Systems — PLTS)',
    ],
    deliverables: [
      'Shop Drawing, As-Built Drawing & Wiring Diagram Terkini',
      'Laporan Testing & Commissioning (FAT / SAT) Lengkap',
      'Garansi Pekerjaan Instalasi & Logbook Pemeliharaan Berkala',
      'Training Operasional Dasar untuk Operator Fasilitas Klien',
    ],
    methodology: [
      'Survei lokasi detail dan verifikasi kapasitas beban aktual',
      'Penerapan prosedur keselamatan 3S (Sebelum, Sesaat, Sesudah) di area kerja',
      'Instalasi mekanikal & elektrikal oleh teknisi spesialis bersertifikat',
      'Pre-commissioning, uji beban penuh, dan serah terima resmi',
    ],
  },
  {
    id: 'manpower',
    index: '05',
    menuLabel: 'Teknikal & manpower',
    title: 'Teknikal & Manpower',
    shortSummary:
      'Penyediaan dan pengurusan lisensi operator serta tenaga ahli teknik industri bersertifikat resmi Kemnaker RI.',
    highlights: ['SIO Operator', 'Lisensi K3', 'Teknisi Bersertifikat', 'Site Support'],
    description:
      'Penyediaan dan pengurusan SIO atau Lisensi Operator serta Teknisi Ahli yang bersertifikat resmi.',
    subGroups: [
      {
        groupTitle: 'Layanan Tenaga Teknis & Lisensi Operator',
        items: [
          'Pengurusan baru dan perpanjangan SIO / Lisensi Operator maupun Teknisi',
          'Penempatan teknisi mekanikal, elektrikal, dan pengawas K3 lapangan untuk proyek maupun operasional pabrik',
          'Verifikasi kompetensi personel teknik serta pembekalan prosedur kerja aman (JSA & Permit to Work)',
        ],
      },
    ],
    showStandards: true,
    standards: [
      'Undang Undang No. 1 Tahun 1970 (tentang Keselamatan Kerja)',
      'Permenaker disesuaikan dengan klasifikasi bidang yang akan diambil',
      'Standar Kompetensi Kerja Nasional Indonesia (SKKNI)',
    ],
    deliverables: [
      'Kartu Lisensi Resmi SIO / Sertifikat Kompetensi Operator',
      'Profil Kompetensi & Rekam Jejak Keselamatan Tenaga Teknis',
      'Dokumentasi Kepatuhan SDM untuk Audit K3 & ISO 45001',
    ],
    methodology: [
      'Identifikasi kebutuhan klasifikasi kelas operator sesuai kapasitas alat',
      'Koordinasi asesmen teori dan praktik bersama lembaga pembinaan resmi',
      'Penerbitan lisensi aktif dan monitoring masa berlaku berkala',
    ],
  },
  {
    id: 'konsultasi',
    index: '06',
    menuLabel: 'Konsultasi teknis',
    title: 'Konsultasi Teknis',
    shortSummary:
      'Sesi konsultasi gratis perencanaan, troubleshooting, efisiensi energi, dan kepatuhan regulasi sistem mekanikal & elektrikal.',
    highlights: ['Free Konsul', 'Mekanikal', 'Elektrikal', 'Audit Kepatuhan'],
    description:
      'Kami PT. ENERGI LINTANG KALIMA menyediakan sesi konsultasi gratis untuk membantu perusahaan anda mencari solusi yang paling efisien, aman dan tepat anggaran.',
    subGroups: [
      {
        groupTitle: 'Fokus Konsultasi Gratis Mekanikal & Elektrikal',
        items: [
          'Free Konsul Mekanikal & Elektrikal',
          'Free Konsul NDT',
          'Pemetaan kebutuhan perizinan K3, SIA/SILO, SIO / Lisensi Operator, SLO, SLF, RKK / SKK Damkar',
        ],
      },
    ],
    standards: [
      'Best Practice Engineering & Audit Energi Industri',
      'Kepatuhan Regulasi Kemnaker, ESDM & PUPR Indonesia',
    ],
    deliverablesTitle: 'Free konsultasi gratis untuk kebutuhan :',
    deliverables: [
      '01. Sertifikasi & Re-Sertifikasi',
      '02. Inspeksi & Asessment',
      '03. Welding Inspector & NDT',
      '04. Servis & Installer',
      '05. Teknikal & Manpower',
    ],
    methodology: [
      'Diskusi awal kebutuhan dan kendala teknis via WhatsApp atau pertemuan langsung',
      'Penelaahan data spesifikasi peralatan serta kondisi lapangan',
      'Penyusunan rencana tindak lanjut teknis yang terukur dan transparan',
    ],
  },
];
