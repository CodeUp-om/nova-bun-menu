import { Cafe } from '../models/cafe';

export const cafeData: Cafe = {
  nameEn: 'NOVA BUN',
  nameAr: 'نوفا بن',
  logo: 'assets/branding/logo.png',
  description: 'SPECIALTY COFFEE',
  phone: '94019197',
  locationUrl: '',
  socialLinks: {
    instagram: 'https://www.instagram.com/nova_bun_cafe',
    whatsapp: 'https://wa.me/96894019197',
    tiktok: '',
    snapchat: '',
  },
  openingHours: [
    {
      day: 'Saturday',
      open: '08:00 AM',
      close: '11:00 PM',
    },
    {
      day: 'Sunday',
      open: '08:00 AM ',
      close: '11:00 PM',
    },
    {
      day: 'Monday',
      open: '08:00 AM',
      close: '11:00 PM',
    },
    {
      day: 'Tuesday',
      open: '08:00 AM',
      close: '11:00 PM',
    },
    {
      day: 'Wednesday',
      open: '08:00 AM',
      close: '11:00 PM',
    },
    {
      day: 'Thursday',
      open: '08:00 AM',
      close: '11:00 PM',
    },
    {
      day: 'Friday',
      open: '08:00 AM',
      close: '11:00 PM',
    },
  ],
  branches: [
    {
      nameEn: 'NIZWA BRANCH - HAYL FARQ',
      nameAr: 'فرع نزوى - حيل فرق',
      phone: '94019197',
    },
  ],
};
