export type PageRoute =
  | 'home'
  | 'rooms'
  | 'restaurant'
  | 'banquet'
  | 'gallery'
  | 'about'
  | 'contact';

export const BUSINESS_INFO = {
  name: 'HONEST HOTEL N RESORT',
  shortName: 'Honest Hotel N Resort',
  tagline: 'Where Comfort Meets Exceptional Hospitality.',
  phoneDisplay: '+91 99541 48409',
  phoneHref: 'tel:+919954148409',
  whatsappNumber: '919954148409',
  email: 'honesthotelresort@gmail.com',
  emailHref: 'mailto:honesthotelresort@gmail.com',
  checkInTime: '2:00 PM',
  operationsNote: '24-hour assistance, subject to confirmation.',
  address: '642P+CQ, Langhin, Assam 782441, India',
  locationReference:
    'Near Goraimari Stadium, along the Langhin–Dokmoka–Dimapur–Guwahati highway corridor, Karbi Anglong region, Assam.',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=642P%2BCQ%2C+Langhin%2C+Assam+782441%2C+India',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=642P%2BCQ%2C+Langhin%2C+Assam+782441%2C+India',
};

export const RESORT_IMAGES = {
  heroExterior: '/src/assets/images/hero_resort_exterior_1796655636735.jpg',
  executiveSuite: '/src/assets/images/room_executive_suite_1796655635261.jpg',
  familySuite: '/src/assets/images/room_family_suite_1796655635726.jpg',
  assameseThali: '/src/assets/images/dining_assamese_thali_1796655636950.jpg',
  restaurantInterior: '/src/assets/images/restaurant_interior_1796655637001.jpg',
  banquetHall: '/src/assets/images/banquet_grand_hall_1796655637595.jpg',
};

export interface RoomCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  amenities: string[];
  defaultAdults: number;
  defaultChildren: number;
  defaultOccupancyNote: string;
  images: { src: string; alt: string; caption: string }[];
}

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'ac-rooms',
    title: 'AC Rooms',
    subtitle: 'Climate-Controlled Comfort',
    description:
      'Designed for serene overnight rest and dependable comfort, our AC Rooms provide a quiet, climate-controlled retreat for solo travellers and couples travelling through the Karbi Anglong highway corridor.',
    amenities: [
      'Air Conditioning',
      'Standard Check-in: 2:00 PM',
      '24-Hour Assistance (Subject to Confirmation)',
      'On-Site Dining Access',
    ],
    defaultAdults: 2,
    defaultChildren: 0,
    defaultOccupancyNote: 'Suitable for individual or couple stays (customizable upon enquiry)',
    images: [
      {
        src: RESORT_IMAGES.executiveSuite,
        alt: 'Climate-controlled AC Room interior with crisp ivory bedding',
        caption: 'Restful climate-controlled interior',
      },
      {
        src: RESORT_IMAGES.heroExterior,
        alt: 'Honest Hotel N Resort exterior view in Langhin, Assam',
        caption: 'Evening exterior view of the resort',
      },
    ],
  },
  {
    id: 'family-rooms',
    title: 'Family Rooms',
    subtitle: 'Spacious Shared Quarters',
    description:
      'Thoughtfully arranged for families travelling together, our Family Rooms offer generous accommodation space, restful bedding, and convenient access to the resort dining room and courtyard.',
    amenities: [
      'Air Conditioning',
      'Family Accommodation Configuration',
      'Standard Check-in: 2:00 PM',
      '24-Hour Assistance (Subject to Confirmation)',
    ],
    defaultAdults: 2,
    defaultChildren: 2,
    defaultOccupancyNote: 'Configurable for families travelling with children',
    images: [
      {
        src: RESORT_IMAGES.familySuite,
        alt: 'Family Room featuring twin beds and warm lounge seating',
        caption: 'Family accommodation with lounge area',
      },
      {
        src: RESORT_IMAGES.heroExterior,
        alt: 'Resort courtyard and building facade at dusk',
        caption: 'Peaceful grounds in Langhin',
      },
    ],
  },
  {
    id: 'interconnected-family-suites',
    title: 'Interconnected Family Suites',
    subtitle: 'Adjoining Privacy & Togetherness',
    description:
      'Ideal for extended families and multi-generational stays, our Interconnected Family Suites unite adjoining sleeping quarters so guests remain close while enjoying individual privacy.',
    amenities: [
      'Interconnected Suite Layout',
      'Air Conditioning',
      'Standard Check-in: 2:00 PM',
      '24-Hour Assistance (Subject to Confirmation)',
    ],
    defaultAdults: 4,
    defaultChildren: 2,
    defaultOccupancyNote: 'Adjoining suite arrangement tailored to family group size',
    images: [
      {
        src: RESORT_IMAGES.familySuite,
        alt: 'Interconnected Family Suite with dual sleeping zones and walnut millwork',
        caption: 'Adjoining family suite living and sleeping quarters',
      },
      {
        src: RESORT_IMAGES.executiveSuite,
        alt: 'Connecting suite bedroom with warm bedside lighting',
        caption: 'Private adjoining suite wing',
      },
    ],
  },
  {
    id: 'executive-suites',
    title: 'Executive Suites with Work Areas',
    subtitle: 'Rest & Dedicated Workspace',
    description:
      'Tailored for business travellers, officials, and guests seeking extra room to focus, our Executive Suites pair serene sleeping quarters with a dedicated work area for uninterrupted productivity.',
    amenities: [
      'Dedicated Work Area',
      'Air Conditioning',
      'Standard Check-in: 2:00 PM',
      '24-Hour Assistance (Subject to Confirmation)',
    ],
    defaultAdults: 2,
    defaultChildren: 0,
    defaultOccupancyNote: 'Executive single or double occupancy with workspace',
    images: [
      {
        src: RESORT_IMAGES.executiveSuite,
        alt: 'Executive Suite featuring king bed and dedicated teak work desk',
        caption: 'Executive bedroom and dedicated work desk',
      },
      {
        src: RESORT_IMAGES.restaurantInterior,
        alt: 'Evening lounge and dining access for executive guests',
        caption: 'Evening dining and lounge ambiance',
      },
    ],
  },
];

export interface DiningCategory {
  id: string;
  title: string;
  description: string;
  highlight: string;
}

export const DINING_HIGHLIGHTS: DiningCategory[] = [
  {
    id: 'assamese-thali',
    title: 'Assamese Traditional Thalis',
    description:
      'Celebrating regional culinary heritage with traditional Assamese thali preparations served with attentive hospitality.',
    highlight: 'Regional Heritage',
  },
  {
    id: 'multi-cuisine',
    title: 'Multi-Cuisine Dishes',
    description:
      'A curated variety of multi-cuisine dishes crafted to welcome diverse palates for family dinners and business lunches.',
    highlight: 'All-Day Selection',
  },
  {
    id: 'tandoori-platters',
    title: 'Tandoori Platters',
    description:
      'Freshly prepared tandoori platters served warm from the kitchen, ideal for shared evening tables and gatherings.',
    highlight: 'Clay Oven Classics',
  },
  {
    id: 'snacks',
    title: 'Snacks',
    description:
      'Freshly prepared light snacks and accompaniments available for relaxed afternoon breaks and highway travellers.',
    highlight: 'Light Refreshments',
  },
  {
    id: 'breakfast-buffet',
    title: 'Breakfast Buffet',
    description:
      'A welcoming morning breakfast buffet offering a refreshing start to the day before onward travel or meetings.',
    highlight: 'Morning Service',
  },
];

export interface EventCategory {
  id: string;
  title: string;
  description: string;
}

export const BANQUET_EVENT_TYPES: EventCategory[] = [
  {
    id: 'weddings',
    title: 'Weddings',
    description:
      'Graceful indoor celebration settings with coordinated hospitality and custom event catering for wedding ceremonies and receptions.',
  },
  {
    id: 'birthdays',
    title: 'Birthday Celebrations',
    description:
      'Warm, welcoming spaces tailored for milestone birthday dinners, family gatherings, and curated celebration menus.',
  },
  {
    id: 'anniversaries',
    title: 'Anniversaries',
    description:
      'Refined evening ambience for anniversary banquets, intimate family toasts, and personalized dining arrangements.',
  },
  {
    id: 'corporate',
    title: 'Corporate Meetings',
    description:
      'Composed, distraction-free settings suited for regional conferences, leadership briefings, and formal business dining.',
  },
  {
    id: 'private',
    title: 'Private Gatherings',
    description:
      'Flexible banquet layouts adapted for community milestones, family reunions, and invitation-only receptions.',
  },
];

export interface GalleryItem {
  id: string;
  category:
    | 'Resort Exterior'
    | 'Guest Rooms'
    | 'Restaurant'
    | 'Banquet Hall'
    | 'Food Photography'
    | 'Video Gallery';
  title: string;
  subtitle: string;
  src: string;
  alt: string;
  isVideoShowcase?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-exterior-1',
    category: 'Resort Exterior',
    title: 'Twilight Architectural Facade',
    subtitle: 'Honest Hotel N Resort, Langhin',
    src: RESORT_IMAGES.heroExterior,
    alt: 'Honest Hotel N Resort twilight exterior in Langhin, Assam',
  },
  {
    id: 'gal-rooms-1',
    category: 'Guest Rooms',
    title: 'Executive Suite & Work Area',
    subtitle: 'Private workspace and king suite',
    src: RESORT_IMAGES.executiveSuite,
    alt: 'Executive Suite with dedicated work desk at Honest Hotel N Resort',
  },
  {
    id: 'gal-rooms-2',
    category: 'Guest Rooms',
    title: 'Interconnected Family Suite',
    subtitle: 'Spacious family quarters',
    src: RESORT_IMAGES.familySuite,
    alt: 'Interconnected Family Suite with dual beds and lounge seating',
  },
  {
    id: 'gal-restaurant-1',
    category: 'Restaurant',
    title: 'Main Dining Room & Bar Counter',
    subtitle: 'Evening hospitality ambiance',
    src: RESORT_IMAGES.restaurantInterior,
    alt: 'Restaurant dining room and bar service area at Honest Hotel N Resort',
  },
  {
    id: 'gal-food-1',
    category: 'Food Photography',
    title: 'Assamese Traditional Thali',
    subtitle: 'Served on traditional tableware',
    src: RESORT_IMAGES.assameseThali,
    alt: 'Assamese traditional thali presentation at Honest Hotel N Resort',
  },
  {
    id: 'gal-banquet-1',
    category: 'Banquet Hall',
    title: 'Grand Celebration Hall',
    subtitle: 'Weddings, receptions & corporate gatherings',
    src: RESORT_IMAGES.banquetHall,
    alt: 'Grand banquet hall prepared for celebration at Honest Hotel N Resort',
  },
  {
    id: 'gal-video-1',
    category: 'Video Gallery',
    title: 'Resort Courtyard & Arrival Reel',
    subtitle: 'Architectural walkthrough preview',
    src: RESORT_IMAGES.heroExterior,
    alt: 'Animated resort exterior arrival showcase',
    isVideoShowcase: true,
  },
  {
    id: 'gal-video-2',
    category: 'Video Gallery',
    title: 'Banquet & Dining Atmosphere Reel',
    subtitle: 'Celebration and evening lounge showcase',
    src: RESORT_IMAGES.banquetHall,
    alt: 'Animated banquet hall and dining showcase',
    isVideoShowcase: true,
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  guestName: string;
  context: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'We booked an Interconnected Family Suite while travelling along the Dimapur–Guwahati route. The check-in coordination was smooth, the rooms were spotless, and having traditional Assamese thalis right downstairs made our family stop effortless.',
    guestName: 'Aniruddha Baruah',
    context: 'Family Stay · Interconnected Family Suite',
  },
  {
    id: 't2',
    quote:
      'The Executive Suite gave me a quiet space to prepare for regional meetings in Karbi Anglong, and the 24-hour staff assistance helped adjust our late dinner schedule without any fuss.',
    guestName: 'Pranabesh Goswami',
    context: 'Business Traveller · Executive Suite',
  },
  {
    id: 't3',
    quote:
      'Hosting our family anniversary gathering in the banquet hall felt seamless from the initial WhatsApp quotation to the catering service on the evening of the celebration.',
    guestName: 'Mitali Teron',
    context: 'Celebration Host · Banquet & Catering',
  },
];

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function openExternalLink(url: string): void {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
