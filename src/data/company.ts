export interface LegalRecord {
  label: string;
  value: string;
  authority: string;
}

export const COMPANY_INFO = {
  name: 'PT Energi Lintang Kalima',
  shortName: 'ELINK',
  tagline: 'Industrial & Energy Engineering Partner',
  address: 'VMG 3 Blok SO5 No. 6 Bekasi - Jawa Barat 17610',
  phoneDisplay: '0852 1188 3818',
  phoneHref: 'tel:+6285211883818',
  whatsappUrl: 'https://wa.me/6285211883818',
  email: 'services@elinkindonesia',
  emailHref: 'mailto:services@elinkindonesia',
  whatsappDefaultMessage:
    'Halo tim PT Energi Lintang Kalima (ELINK), saya ingin berkonsultasi mengenai layanan sertifikasi, inspeksi, atau rekayasa teknik industri.',
};

export const LEGAL_RECORDS: LegalRecord[] = [
  {
    label: 'SK Kemenkumham',
    value: 'AHU-0007890.AH.01.01.TAHUN 2024',
    authority: 'Kementerian Hukum dan HAM RI',
  },
  {
    label: 'Nomor Induk Berusaha (NIB)',
    value: '2901240072263',
    authority: 'OSS Risk-Based Approach Republik Indonesia',
  },
  {
    label: 'NPWP Perusahaan',
    value: '04.604.721.3-435.000',
    authority: 'Direktorat Jenderal Pajak RI',
  },
  {
    label: 'SPPKP',
    value: 'S-167/PKΡ/ΚΡΡ.221303/2024',
    authority: 'Pengukuhan Pengusaha Kena Pajak',
  },
];

export const COMPANY_DISCIPLINES = [
  'Consultant',
  'Certification',
  'Inspection',
  'Service',
  'Installer',
  'Welding Inspector & NDT',
  'Technical & Manpower',
];

export const VISION_POINTS = [
  'Memberikan pelayanan terbaik, tepat waktu bagi kebutuhan pelanggan perusahaan.',
  'Menyediakan lingkungan kerja yang aman dan produktif.',
  'Menerapkan 3S (sebelum, sesaat, dan sesudah) melakukan pekerjaan.',
];

export const MISSION_POINTS = [
  'Memenuhi harapan pelanggan dengan pelayanan yang berkualitas dan tepat waktu.',
  'Meningkatkan efisiensi operasional dan produktivitas.',
  'Mengembangkan layanan yang inovatif dan memperluas jangkauan serta jaringan.',
];
