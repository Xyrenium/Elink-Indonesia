import type { Language } from '../context/LanguageContext';

export interface LegalRecord {
  label: string;
  value: string;
  authority: string;
}

export const COMPANY_INFO = {
  name: 'PT. ENERGI LINTANG KALIMA',
  shortName: 'ELINK',
  tagline: 'Industrial & Energy Engineering Partner',
  address: 'VMG 3 Blok SO5 No. 6 Bekasi - Jawa Barat 17610',
  addressEn: 'VMG 3 Blok SO5 No. 6 Bekasi - West Java 17610, Indonesia',
  phoneDisplay: '0852 1188 3818',
  phoneHref: 'tel:+6285211883818',
  whatsappUrl: 'https://wa.me/6285211883818',
  email: 'services@elinkindonesia.com',
  emailHref: 'mailto:services@elinkindonesia.com',
  whatsappDefaultMessage:
    'Halo tim PT. ENERGI LINTANG KALIMA (ELINK), saya ingin berkonsultasi mengenai layanan sertifikasi, inspeksi, atau rekayasa teknik industri.',
  whatsappDefaultMessageEn:
    'Hello PT. ENERGI LINTANG KALIMA (ELINK) team, I would like to consult regarding certification, inspection, or industrial engineering services.',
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

export const LEGAL_RECORDS_EN: LegalRecord[] = [
  {
    label: 'Ministry of Law & Human Rights Decree',
    value: 'AHU-0007890.AH.01.01.TAHUN 2024',
    authority: 'Ministry of Law and Human Rights RI',
  },
  {
    label: 'Business Identification Number (NIB)',
    value: '2901240072263',
    authority: 'OSS Risk-Based Approach Republic of Indonesia',
  },
  {
    label: 'Corporate Tax ID (NPWP)',
    value: '04.604.721.3-435.000',
    authority: 'Directorate General of Taxes RI',
  },
  {
    label: 'VAT Taxable Entrepreneur Decree (SPPKP)',
    value: 'S-167/PKΡ/ΚΡΡ.221303/2024',
    authority: 'Taxable Entrepreneur Confirmation',
  },
];

export const COMPANY_DISCIPLINES = [
  'Consultant',
  'Certification',
  'Inspection & Assessment',
  'Service & Installer',
  'Welding Inspector & NDT',
  'Technical & Manpower',
];

export const COMPANY_DISCIPLINES_EN = [
  'Consultant',
  'Certification',
  'Inspection & Assessment',
  'Service & Installer',
  'Welding Inspector & NDT',
  'Technical & Manpower',
];

export const VISION_POINTS = [
  'Memberikan pelayanan terbaik, tepat waktu bagi kebutuhan pelanggan perusahaan.',
  'Menyediakan lingkungan kerja yang aman dan produktif.',
  'Menerapkan 3S (sebelum, sesaat, dan sesudah) melakukan pekerjaan.',
];

export const VISION_POINTS_EN = [
  'Delivering the highest quality, on-time service tailored to corporate client requirements.',
  'Providing a safe, compliant, and productive working environment.',
  'Applying the 3S safety principle (Before, During, and After) every job execution.',
];

export const MISSION_POINTS = [
  'Memenuhi harapan pelanggan dengan pelayanan yang berkualitas dan tepat waktu.',
  'Meningkatkan efisiensi operasional dan produktivitas.',
  'Mengembangkan layanan yang inovatif dan memperluas jangkauan serta jaringan.',
];

export const MISSION_POINTS_EN = [
  'Fulfilling client expectations through dependable quality and punctual delivery.',
  'Enhancing operational efficiency and industrial asset productivity.',
  'Developing innovative engineering services while expanding client reach and partnerships.',
];

export function getCompanyContent(lang: Language) {
  return {
    address: lang === 'en' ? COMPANY_INFO.addressEn : COMPANY_INFO.address,
    whatsappDefaultMessage:
      lang === 'en' ? COMPANY_INFO.whatsappDefaultMessageEn : COMPANY_INFO.whatsappDefaultMessage,
    legalRecords: lang === 'en' ? LEGAL_RECORDS_EN : LEGAL_RECORDS,
    disciplines: lang === 'en' ? COMPANY_DISCIPLINES_EN : COMPANY_DISCIPLINES,
    visionPoints: lang === 'en' ? VISION_POINTS_EN : VISION_POINTS,
    missionPoints: lang === 'en' ? MISSION_POINTS_EN : MISSION_POINTS,
  };
}
