/**
 * PANDUAN PENGGUNAAN LOGO KLIEN (KLIEN KAMI):
 * -----------------------------------------------------------------------------
 * 1. Letakkan file gambar logo klien Anda di folder: public/clients/
 * 2. Daftarkan path root-relative (/clients/<nama-file>) pada array CLIENT_LOGOS di bawah ini.
 * 3. Semua logo akan dirender murni sebagai gambar (object-contain) di menu
 *    "Tentang -> Klien Kami" tanpa teks label apapun.
 * -----------------------------------------------------------------------------
 */

export interface ClientLogoSlot {
  id: string;
  src: string;
  alt: string;
}

export const CLIENT_LOGOS: ClientLogoSlot[] = [
  { id: 'client-1', src: '/clients/hk-logo.DECszdau.png', alt: 'Logo Klien 1' },
  { id: 'client-2', src: '/clients/Logo-SAJ1-e1739431756285.png', alt: 'Logo Klien 2' },
  { id: 'client-3', src: '/clients/borland.png', alt: 'Logo Klien 3' },
  { id: 'client-4', src: '/clients/INDOPORA-Bawah-copy.png', alt: 'Logo Klien 4' },
  { id: 'client-5', src: '/clients/rajalistrik.jpg', alt: 'Logo Klien 5' },
  { id: 'client-6', src: '/clients/1719734700507.jpg', alt: 'Logo Klien 6' },
  { id: 'client-7', src: '/clients/mitra_jaya_rezeki_logo.jpg', alt: 'Logo Klien 7' },
  { id: 'client-8', src: '/clients/sumarecon.png', alt: 'Logo Klien 8' },
  { id: 'client-9', src: '/clients/javanice_indonesia_perkasa_logo.jpg', alt: 'Logo Klien 9' },
  { id: 'client-10', src: '/clients/nvp.jpg', alt: 'Logo Klien 10' },
  { id: 'client-11', src: '/clients/teatree.png', alt: 'Logo Klien 11' },
  { id: 'client-12', src: '/clients/trusindo.jpg', alt: 'Logo Klien 12' },
  { id: 'client-13', src: '/clients/sensiory.png', alt: 'Logo Klien 13' },
  { id: 'client-14', src: '/clients/jinggo.jpeg', alt: 'Logo Klien 14' },
  { id: 'client-15', src: '/clients/cipto.jpeg', alt: 'Logo Klien 15' },
  { id: 'client-16', src: '/clients/transindo.jpeg', alt: 'Logo Klien 16' },
];
