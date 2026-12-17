export interface FestivityEvent {
  id: string;
  title: string;
  dateTime: string;
  venue: string;
  dressCode: string;
  swatchColor: string;
  headerGradient: string;
  motif: 'kalash' | 'haldi' | 'mehendi' | 'sangeet' | 'diya' | 'mandap';
}

export interface StoryMoment {
  id: string;
  caption: string;
  subtitle: string;
  scene: 'sea' | 'lantern' | 'promise' | 'stars' | 'arch';
  imageUrl?: string;
}

export interface WeddingConfig {
  bookTitle: string;
  bookSubtitle: string;
  groomName: string;
  groomParents: string;
  brideName: string;
  brideParents: string;
  weddingDayOfWeek: string;
  weddingDayNum: string;
  weddingMonth: string;
  weddingYear: string;
  weddingIsoDate: string;
  ceremonySummary: string;
  receptionDate: string;
  receptionTime: string;
  receptionVenue: string;
  receptionDressCode: string;
  venueName: string;
  venueAddress: string;
  venueMapQuery: string;
}

export const DEFAULT_WEDDING_CONFIG: WeddingConfig = {
  bookTitle: 'SHUBH VIVAAH',
  bookSubtitle: 'A WEDDING INVITATION',
  groomName: 'Rizwan',
  groomParents: 'Mr. Muhammad Nadeem',
  brideName: 'Alina',
  brideParents: 'Alina Ivanova',
  weddingDayOfWeek: 'THURSDAY',
  weddingDayNum: '12',
  weddingMonth: 'February',
  weddingYear: '2032',
  weddingIsoDate: '2032-02-12T22:30:00+04:00',
  ceremonySummary: 'Pheras at 10:30 pm · Palm Jumeirah, Dubai',
  receptionDate: 'Friday, 13 February 2032',
  receptionTime: '8:00 pm onwards · Dinner & dance',
  receptionVenue: 'Grand Ballroom, Palm Jumeirah, Dubai',
  receptionDressCode: 'DRESS CODE: BLACK TIE & SAREES',
  venueName: 'Palm Jumeirah',
  venueAddress: 'Crescent Road, Palm Jumeirah, Dubai, UAE',
  venueMapQuery: 'Palm Jumeirah, Dubai, United Arab Emirates',
};

export const FESTIVITIES: FestivityEvent[] = [
  {
    id: 'mata-pujan',
    title: 'Mata Pujan',
    dateTime: 'TUE 10 FEB · 10:00 AM',
    venue: 'Jumeirah Residence, Dubai',
    dressCode: 'Traditional wear',
    swatchColor: '#C87941',
    headerGradient: 'from-[#FCE7D2] via-[#F7C59F] to-[#E59866]',
    motif: 'kalash',
  },
  {
    id: 'haldi',
    title: 'Haldi',
    dateTime: 'TUE 10 FEB · 3:00 PM',
    venue: 'Garden Lawns, Palm Jumeirah',
    dressCode: 'Wear yellow',
    swatchColor: '#F4C430',
    headerGradient: 'from-[#FFF6CC] via-[#FDE68A] to-[#F59E0B]',
    motif: 'haldi',
  },
  {
    id: 'mehendi',
    title: 'Mehendi',
    dateTime: 'WED 11 FEB · 12:00 NOON',
    venue: 'Beach Courtyard, Palm Jumeirah',
    dressCode: 'Wear green',
    swatchColor: '#6B8E23',
    headerGradient: 'from-[#ECFDF5] via-[#BBF7D0] to-[#4ADE80]',
    motif: 'mehendi',
  },
  {
    id: 'sangeet',
    title: 'Sangeet',
    dateTime: 'WED 11 FEB · 7:30 PM',
    venue: 'Royal Ballroom, Palm Jumeirah',
    dressCode: 'Indo-western, purple & pink',
    swatchColor: '#9D4EDD',
    headerGradient: 'from-[#FCE7F3] via-[#E9D5FF] to-[#A855F7]',
    motif: 'sangeet',
  },
  {
    id: 'ghat-sthapana',
    title: 'Ghat Sthapana',
    dateTime: 'THU 12 FEB · 9:00 AM',
    venue: 'Terrace Pavilion, Palm Jumeirah',
    dressCode: 'Orange & saffron',
    swatchColor: '#EA580C',
    headerGradient: 'from-[#FFEDD5] via-[#FDBA74] to-[#EA580C]',
    motif: 'diya',
  },
  {
    id: 'baraat-pheras',
    title: 'Baraat & Pheras',
    dateTime: 'THU 12 FEB · 7:00 PM',
    venue: 'The Royal Mandap, Palm Jumeirah',
    dressCode: 'Festive red & gold',
    swatchColor: '#991B1B',
    headerGradient: 'from-[#FFE4E6] via-[#FDA4AF] to-[#9F1239]',
    motif: 'mandap',
  },
];

export const STORY_MOMENTS: StoryMoment[] = [
  {
    id: 'sea',
    caption: 'By the sea',
    subtitle: 'Goa · December 2024',
    scene: 'sea',
    imageUrl: '/assets/aistudio/image_c2026465.png',
  },
  {
    id: 'lantern',
    caption: 'Wrapped in your warmth',
    subtitle: 'Evening Lights · March 2025',
    scene: 'lantern',
    imageUrl: '/assets/aistudio/image_b1a956b3.png',
  },
  {
    id: 'promise',
    caption: 'Side by side',
    subtitle: 'Garden Walk · November 2025',
    scene: 'promise',
    imageUrl: '/assets/aistudio/image_84e1545a.png',
  },
  {
    id: 'stars',
    caption: 'Among the blooms',
    subtitle: 'Bougainvillea Garden · February 2026',
    scene: 'stars',
    imageUrl: '/assets/aistudio/image_5428f32a.png',
  },
  {
    id: 'arch',
    caption: 'Forever begins',
    subtitle: 'Under Golden Lights · 2032',
    scene: 'arch',
    imageUrl: '/assets/aistudio/image_09b63c87.png',
  },
];
