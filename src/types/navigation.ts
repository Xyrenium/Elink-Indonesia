import { ServiceCategoryId } from '../data/services';

export type MainPage = 'beranda' | 'tentang' | 'layanan' | 'kontak';
export type AboutSection = 'profil' | 'visi-misi' | 'klien';

export interface AppRouteState {
  page: MainPage;
  aboutSection: AboutSection;
  focusedService: ServiceCategoryId | null;
}
