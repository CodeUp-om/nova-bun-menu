import { SocialLinks } from './social-links';
import { OpeningHours } from './opening-hours';
import { Branch } from '../data/branch';

export interface Cafe {
  nameEn: string;
  nameAr: string;
  logo: string;
  description: string;
  phone: string;
  locationUrl: string;
  socialLinks: SocialLinks;
  openingHours: OpeningHours[];
  branches: Branch[];
}
