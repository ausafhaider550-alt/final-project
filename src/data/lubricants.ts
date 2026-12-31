export type ProductCategory =
  | 'Car Engine Oils'
  | 'Motorcycle Engine Oils'
  | 'Tractor Engine Oils'
  | 'Diesel Engine Oils'
  | 'Gear Oils'
  | 'Transmission Fluids'
  | 'Hydraulic Oils'
  | 'Brake Fluids'
  | 'Coolants'
  | 'Greases';

export interface ProductVariant {
  code: string;
  spec: string;
  grade: string;
}

export interface LubricantProduct {
  id: string;
  name: string;
  category: ProductCategory;
  subLabel: string;
  baseType: 'Fully Synthetic' | 'Semi-Synthetic' | 'Mineral' | 'Specialty Fluid' | 'Lithium EP Grease';
  viscosityGrades: string[];
  primaryGrade: string;
  apiOrStandard: string;
  packSizes: string;
  packNote?: string;
  image: string;
  alt: string;
  sourceUrl: string;
  description: string;
  applications: string[];
  variants: ProductVariant[];
  featured?: boolean;
}

export type GalleryCategory =
  | 'Car Engine Oils'
  | 'Motorcycle Engine Oils'
  | 'Tractor Engine Oils'
  | 'Diesel Engine Oils'
  | 'Gear Oils'
  | 'Hydraulic Oils'
  | 'Other Verified Products'
  | 'Official Events & Banners';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  gradeNote: string;
  image: string;
  alt: string;
  sourceUrl: string;
}

export interface ViscositySpotlight {
  grade: string;
  label: string;
  summary: string;
  bestFor: string;
  featuredProduct: string;
  filterKey: string;
}

export interface OrderItem {
  key: string;
  productId: string;
  name: string;
  category: ProductCategory;
  image: string;
  grade: string;
  packSize: string;
  quantity: number;
}

export interface PlacedOrder {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: 'Cash on Delivery' | 'Pickup at Basirpur Shop' | 'Confirm on Call';
  notes: string;
  items: OrderItem[];
}

export const BUSINESS_INFO = {
  name: 'Bukhari Tractors Official',
  shortName: 'Bukhari Tractors',
  brandPartner: 'Goodyear Lubricants',
  distributorName: 'Syed Muhammad Yousaf Bukhari',
  developerName: 'Syed Muhammad Ausaf Haider',
  location: 'Basirpur, District Okara, Pakistan',
  cityRegion: 'Punjab, Pakistan',
  displayPhone: '0345-4478072',
  intlPhone: '+92 345 4478072',
  telHref: 'tel:+923454478072',
  whatsappNumber: '923454478072',
  verifiedSourceName: 'Goodyear Lubricants Middle East (Alonsa Electric Gulf FZCO)',
  verifiedSourceUrl: 'https://www.goodyearlubricants.me/',
  pakistanDomainChecked: 'https://goodyearlubricants.pk/',
};

export function getPackSizeOptions(product: LubricantProduct): string[] {
  const sizes: string[] = [];
  const text = product.packSizes;
  if (/\b0\.8L\b/i.test(text)) sizes.push('0.8 Liter');
  if (/\b1L\b/i.test(text)) sizes.push('1 Liter');
  if (/\b3L\b/i.test(text)) sizes.push('3 Liter');
  if (/\b4L\b/i.test(text)) sizes.push('4 Liter');
  if (/\b5L\b/i.test(text)) sizes.push('5 Liter');
  if (/\b20L\b/i.test(text)) sizes.push('20 Liter Pail');
  if (/\b25L\b/i.test(text)) sizes.push('25 Liter Pail');
  if (/\b208L\b/i.test(text)) sizes.push('208 Liter Drum');
  if (sizes.length === 0) {
    return ['Standard Pack (Confirm)', '4 Liter', '5 Liter', '20 Liter Pail'];
  }
  return sizes;
}

export function buildWhatsAppUrl(message: string): string {
  const cleaned = String(message ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, '')
    .trim()
    .slice(0, 1800);
  const encoded = encodeURIComponent(cleaned);
  const digits = BUSINESS_INFO.whatsappNumber.replace(/\D/g, '');
  if (digits.length >= 7 && digits.length <= 15) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export const PRODUCT_CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Car Engine Oils',
  'Motorcycle Engine Oils',
  'Tractor Engine Oils',
  'Diesel Engine Oils',
  'Gear Oils',
  'Transmission Fluids',
  'Hydraulic Oils',
  'Brake Fluids',
  'Coolants',
  'Greases',
];

export const GALLERY_CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Car Engine Oils',
  'Motorcycle Engine Oils',
  'Tractor Engine Oils',
  'Diesel Engine Oils',
  'Gear Oils',
  'Hydraulic Oils',
  'Other Verified Products',
  'Official Events & Banners',
];

export const VISCOSITY_FILTERS: string[] = [
  'All Grades',
  '20W-50',
  '10W-40',
  '15W-40',
  '5W-30',
  '5W-40',
  '10W-30',
  '0W-20',
  '80W-90',
  '85W-140',
  '75W-90',
  'ISO VG 32/46/68',
  'DOT 4',
  'NLGI EP 2/3',
];

export const VISCOSITY_SPOTLIGHTS: ViscositySpotlight[] = [
  {
    grade: '20W-50',
    label: 'High-Temperature Multigrade',
    summary: 'Thick protective oil film engineered for harsh summer climates, older cars, motorcycles, and heavy-duty diesel engines.',
    bestFor: 'Car · Motorcycle · Diesel',
    featuredProduct: 'Splendour SL · Fuerza 4T · Vigor CI-4 · Dominor CF-4',
    filterKey: '20W-50',
  },
  {
    grade: '10W-40',
    label: 'Balanced Multigrade & STOU',
    summary: 'Smooth cold starts with dependable hot-weather film strength across petrol cars, 4T motorcycles, tractors, and commercial fleets.',
    bestFor: 'Car · 4T Bike · Tractor STOU',
    featuredProduct: 'Cruizer SN · Splendour SL · Traction STOU · Sierra CH-4',
    filterKey: '10W-40',
  },
  {
    grade: '15W-40',
    label: 'Heavy-Duty Diesel & Agri',
    summary: 'Soot-control commercial diesel protection built for long-haul trucks, buses, agricultural tractors, and generators.',
    bestFor: 'Diesel Fleet · Tractor · Generator',
    featuredProduct: 'Acer CK-4 · Vigor CI-4 · Sierra CH-4 · Traction STOU',
    filterKey: '15W-40',
  },
  {
    grade: '5W-30',
    label: 'Modern Synthetic Protection',
    summary: 'Low-friction fully synthetic engine oil formulated for modern turbocharged, multi-valve, and GDI passenger cars.',
    bestFor: 'Modern Petrol · Hybrid · SUV',
    featuredProduct: 'Groove SP · Cruizer Plus SN',
    filterKey: '5W-30',
  },
  {
    grade: '10W-30',
    label: 'Tractor UTTO & FD-1',
    summary: 'Dedicated multi-functional tractor transmission, wet-brake, and hydraulic fluid plus smooth light-duty multigrade options.',
    bestFor: 'Tractor Transmission · Wet Brakes',
    featuredProduct: 'Traction UTTO · Traction FD-1 · Cruizer SN',
    filterKey: '10W-30',
  },
  {
    grade: '85W-140',
    label: 'Extreme-Pressure Gear Oil',
    summary: 'Sulphur-phosphorus EP gear lubricants safeguarding hypoid axles, manual gearboxes, and heavy differentials under shock loads.',
    bestFor: 'Axles · Differentials · Gearbox',
    featuredProduct: 'Shift Ultra GL-5 · Shift Premium GL-4',
    filterKey: '85W-140',
  },
];

export const LUBRICANT_PRODUCTS: LubricantProduct[] = [
  // CAR ENGINE OILS
  {
    id: 'goodyear-splendour',
    name: 'Goodyear Splendour',
    category: 'Car Engine Oils',
    subLabel: 'Gasoline Engine Oil · API SL',
    baseType: 'Mineral',
    viscosityGrades: ['10W-30', '10W-40', '15W-40', '20W-50'],
    primaryGrade: '20W-50 / 10W-40',
    apiOrStandard: 'API SL · CRC L38 · CCMC G4',
    packSizes: '1L, 4L, 5L, 20L, 25L, 208L',
    packNote: 'Verified official regional container shown: 5 Liter (20W50).',
    image: '/images/products/splendour.jpg',
    alt: 'Goodyear Splendour SL 20W50 5 Liter blue container — official regional packaging',
    sourceUrl: 'https://www.goodyearlubricants.me/car-engine-oil/gasoline-engine-oils/goodyear-splendour',
    description:
      'Superior quality multigrade mineral engine oil formulated with highly refined base stocks and advanced additive technology. The 20W-50 grade is specifically suited for harsh, high-temperature summer conditions and meets CRC L38 and CCMC G4 shear stability requirements.',
    applications: [
      'Passenger cars, sedans, and light commercial vans',
      'High-mileage engines operating in hot Pakistani summers (20W-50)',
      'Daily petrol commuting requiring dependable thermal stability',
    ],
    variants: [
      { code: 'GYG-1145/SL1030', spec: 'API SL', grade: '10W-30' },
      { code: 'GYG-1150/SL1040', spec: 'API SL', grade: '10W-40' },
      { code: 'GYG-1155/SL1540', spec: 'API SL', grade: '15W-40' },
      { code: 'GYG-1160/SL2050', spec: 'API SL', grade: '20W-50' },
    ],
    featured: true,
  },
  {
    id: 'goodyear-cruizer',
    name: 'Goodyear Cruizer',
    category: 'Car Engine Oils',
    subLabel: 'Gasoline Engine Oil · API SN',
    baseType: 'Semi-Synthetic',
    viscosityGrades: ['10W-30', '10W-40', '15W-40', '20W-50'],
    primaryGrade: '10W-40 / 20W-50',
    apiOrStandard: 'API SN / SM / SL',
    packSizes: '4L (pack availability confirmed on inquiry)',
    packNote: 'Verified official regional container shown: 4 Liter (10W-30).',
    image: '/images/products/cruizer.png',
    alt: 'Goodyear Cruizer 10W-30 4 Liter blue container — official regional packaging',
    sourceUrl: 'https://www.goodyearlubricants.me/car-engine-oil/gasoline-engine-oils/goodyear-cruizer',
    description:
      'High-performance synthetic-blend passenger car motor oil crafted from quality base stocks and an exclusive additive package to reduce wear, extend engine and oil life, and deliver easy cold-weather starting. Suitable for direct-injection, multi-valve, and turbocharged petrol engines.',
    applications: [
      'Direct-injection, multi-valve, and turbocharged petrol cars',
      'Balanced cold-start flow with hot-weather viscosity retention (10W-40)',
      'Gasoline and non-DPF diesel passenger cars (15W-40 variant)',
    ],
    variants: [
      { code: 'GYG-1135/SN1030', spec: 'API SN', grade: '10W-30' },
      { code: 'GYG-1140/SN1040', spec: 'API SN', grade: '10W-40' },
      { code: 'GYG-1142/SN2050', spec: 'API SN', grade: '20W-50' },
    ],
    featured: true,
  },
  {
    id: 'goodyear-cruizer-plus',
    name: 'Goodyear Cruizer Plus',
    category: 'Car Engine Oils',
    subLabel: 'Fully Synthetic Gasoline · API SN',
    baseType: 'Fully Synthetic',
    viscosityGrades: ['0W-20', '0W-30', '0W-40', '5W-20', '5W-30', '5W-40'],
    primaryGrade: '5W-30 / 5W-40',
    apiOrStandard: 'API SN · Multi-Fuel',
    packSizes: 'Confirm retail pack size via inquiry',
    packNote: 'Official product visual displays Cruizer Plus 5W30 regional blue bottle.',
    image: '/images/products/cruizer-plus.jpg',
    alt: 'Goodyear Cruizer Plus 5W30 fully synthetic blue container — official regional packaging',
    sourceUrl: 'https://www.goodyearlubricants.me/car-engine-oil/gasoline-engine-oils/goodyear-cruizer-plus',
    description:
      'Fully synthetic engine oil developed to meet the demands of passenger car engines operating on multiple fuels including gasoline, diesel, bio-diesel, gasoline-ethanol blends, LPG, and natural gas. Particularly well-suited for turbocharged, multi-valve, and direct-injection engines.',
    applications: [
      'Modern passenger cars, crossovers, and SUVs',
      'Multi-fuel engines running petrol, CNG/LPG, or diesel',
      'Turbocharged and direct-injection powertrains',
    ],
    variants: [
      { code: 'GYG-1105/SN020', spec: 'API SN', grade: '0W-20' },
      { code: 'GYG-1110/SN030', spec: 'API SN', grade: '0W-30' },
      { code: 'GYG-1115/SN040', spec: 'API SN', grade: '0W-40' },
      { code: 'GYG-1120/SN520', spec: 'API SN', grade: '5W-20' },
      { code: 'GYG-1125/SN530', spec: 'API SN', grade: '5W-30' },
      { code: 'GYG-1130/SN540', spec: 'API SN', grade: '5W-40' },
    ],
  },
  {
    id: 'goodyear-groove',
    name: 'Goodyear Groove',
    category: 'Car Engine Oils',
    subLabel: 'Fully Synthetic Gasoline · API SP',
    baseType: 'Fully Synthetic',
    viscosityGrades: ['0W-16', '0W-20', '5W-20', '5W-30', '5W-40'],
    primaryGrade: '5W-30 / 0W-20',
    apiOrStandard: 'API SP · SN Plus · LSPI Protection',
    packSizes: '5L (other sizes confirmed on inquiry)',
    packNote: 'Verified official regional container shown: 5 Liter (5W30).',
    image: '/images/products/groove.jpg',
    alt: 'Goodyear Groove 5W30 API SP 5 Liter blue container — official regional packaging',
    sourceUrl: 'https://www.goodyearlubricants.me/car-engine-oil/gasoline-engine-oils/goodyear-groove',
    description:
      'Flagship API SP fully synthetic gasoline engine oil engineered for low-speed pre-ignition (LSPI) protection, timing chain wear control, corrosion resistance, oxidation stability, and emission-system compatibility in modern engines.',
    applications: [
      'Latest Japanese, Korean, and European petrol vehicles',
      'GDI and turbocharged compact engines requiring API SP',
      'Sludge, varnish, and timing chain wear protection',
    ],
    variants: [
      { code: 'GYG-1080/SP016', spec: 'API SP', grade: '0W-16' },
      { code: 'GYG-1085/SP020', spec: 'API SP', grade: '0W-20' },
      { code: 'GYG-1090/SP520', spec: 'API SP', grade: '5W-20' },
      { code: 'GYG-1095/SP530', spec: 'API SP', grade: '5W-30' },
      { code: 'GYG-1100/SP540', spec: 'API SP', grade: '5W-40' },
    ],
    featured: true,
  },

  // MOTORCYCLE ENGINE OILS
  {
    id: 'goodyear-fuerza-4t',
    name: 'Goodyear Fuerza 4T',
    category: 'Motorcycle Engine Oils',
    subLabel: '4-Stroke Motorcycle Oil · API SL',
    baseType: 'Mineral',
    viscosityGrades: ['10W-30', '10W-40', '20W-40', '20W-50'],
    primaryGrade: '20W-50 / 10W-40',
    apiOrStandard: 'API SL · JASO MA/MA2',
    packSizes: '1L (0.8L / 1L confirmed on inquiry)',
    packNote: 'Verified official regional container shown: 1 Liter (10W-30).',
    image: '/images/products/fuerza-4t.jpg',
    alt: 'Goodyear Fuerza 4T 10W-30 1 Liter blue motorcycle oil container',
    sourceUrl: 'https://www.goodyearlubricants.me/motorcycle-oil/motorcycle-engine-oil/goodyear-fuerza-4t',
    description:
      'High-performance shear-stable mineral 4-stroke motorcycle engine oil designed for everyday town and country riding. Delivers reliable protection across high-revving engines, wet multi-disc clutches, and gearboxes.',
    applications: [
      'Everyday 4-stroke commuter motorcycles (town & rural roads)',
      'Air-cooled and wet-clutch bike engines needing API SL / 20W-50 or 10W-40',
      'Consistent viscosity control under stop-and-go heat',
    ],
    variants: [
      { code: 'GYG4-2115/SL1030', spec: 'API SL', grade: '10W-30' },
      { code: 'GYG4-2120/SL2040', spec: 'API SL', grade: '20W-40' },
      { code: 'GYG4-2125/SL1040', spec: 'API SL', grade: '10W-40' },
      { code: 'GYG4-2130/SL2050', spec: 'API SL', grade: '20W-50' },
    ],
  },
  {
    id: 'goodyear-victor-4t',
    name: 'Goodyear Victor 4T',
    category: 'Motorcycle Engine Oils',
    subLabel: 'Synthetic / Semi-Synthetic 4T · API SN',
    baseType: 'Fully Synthetic',
    viscosityGrades: ['5W-40', '10W-40'],
    primaryGrade: '5W-40 / 10W-40',
    apiOrStandard: 'API SN',
    packSizes: 'Confirm retail pack size via inquiry',
    image: '/images/products/victor-4t.png',
    alt: 'Goodyear Victor 4T motorcycle engine oil — official regional packaging',
    sourceUrl: 'https://www.goodyearlubricants.me/motorcycle-oil/motorcycle-engine-oil/goodyear-victor-4t',
    description:
      'Fully synthetic and semi-synthetic 4-stroke API SN engine oil developed for modern multi-valve motorcycles and demanding riding cycles, maintaining smooth lubrication and strong deposit control across thermal extremes.',
    applications: [
      'Modern 4-stroke motorcycles requiring 5W-40 or 10W-40 API SN',
      'High-RPM touring and performance riding',
      'Protection against heat breakdown and engine deposits',
    ],
    variants: [
      { code: 'GYG4-2105/SN540', spec: 'API SN', grade: '5W-40' },
      { code: 'GYG4-2110/SN1040', spec: 'API SN', grade: '10W-40' },
    ],
  },
  {
    id: 'goodyear-victor-s-4t',
    name: 'Goodyear Victor S 4T',
    category: 'Motorcycle Engine Oils',
    subLabel: 'Synthetic Scooter Oil · API SN',
    baseType: 'Fully Synthetic',
    viscosityGrades: ['5W-40'],
    primaryGrade: '5W-40',
    apiOrStandard: 'API SN · JASO MB',
    packSizes: 'Confirm retail pack size via inquiry',
    image: '/images/products/victor-s-4t.jpg',
    alt: 'Goodyear Victor S 4T scooter engine oil — official regional packaging',
    sourceUrl: 'https://www.goodyearlubricants.me/motorcycle-oil/motorcycle-engine-oil/goodyear-victor-s-4t',
    description:
      'Synthetic-technology 4T scooter engine oil formulated to meet API SN and JASO MB standards. Optimized for dry-clutch automatic scooters to reduce internal friction loss, enhance fuel efficiency, and extend engine durability.',
    applications: [
      'Automatic 4-stroke scooters requiring JASO MB',
      'Urban commuting with frequent start-stop operation',
    ],
    variants: [{ code: 'GYG4-2005/SN540', spec: 'API SN / JASO MB', grade: '5W-40' }],
  },

  // TRACTOR & AGRICULTURAL OILS
  {
    id: 'goodyear-traction',
    name: 'Goodyear Traction',
    category: 'Tractor Engine Oils',
    subLabel: 'STOU · UTTO · FD-1 · TDTO-4',
    baseType: 'Semi-Synthetic',
    viscosityGrades: ['10W-30', '10W-40', '15W-40', 'SAE 30', 'SAE 50'],
    primaryGrade: '10W-30 UTTO / 10W-40 STOU',
    apiOrStandard: 'UTTO · STOU · Cat FD-1 / TO-4 · Allison C-4',
    packSizes: '4L, 20L, 25L, 208L (verify grade pack)',
    packNote: 'Verified official regional container shown: 4 Liter (Traction 50 FD-1).',
    image: '/images/products/traction-tractor.jpg',
    alt: 'Goodyear Traction 50 4 Liter tractor oil container with agricultural tractor',
    sourceUrl: 'https://www.goodyearlubricants.me/agricultural/tractor-oil/goodyear-traction',
    description:
      'Dedicated agricultural and off-road drivetrain range engineered for total tractor lubrication. Includes Traction STOU (10W-40 semi-synthetic & 15W-40 mineral) for combined engine/transmission/wet-brake/hydraulic systems, Traction UTTO (10W-30) for transmissions, hydraulics, and oil-immersed brakes, plus FD-1 and TDTO-4 final drive fluids.',
    applications: [
      'Agricultural tractors across Okara and Punjab farms',
      'Combined engine, transmission, differential, and hydraulic systems (STOU)',
      'Oil-immersed wet brakes and heavy tractor transmissions (UTTO 10W-30)',
      'Heavy-duty construction and final drive trains (FD-1 / TDTO-4)',
    ],
    variants: [
      { code: 'GYT-10105/ST1040', spec: 'STOU', grade: '10W-40' },
      { code: 'GYT-ST1540', spec: 'STOU Mineral', grade: '15W-40' },
      { code: 'GYT-UT1030', spec: 'UTTO', grade: '10W-30' },
      { code: 'GYT-FD1', spec: 'Caterpillar FD-1', grade: '10W / 30 / 50' },
      { code: 'GYT-TDTO4', spec: 'TO-4 / Allison C-4', grade: '10W / 30 / 50 / 60' },
    ],
    featured: true,
  },

  // DIESEL ENGINE OILS
  {
    id: 'goodyear-vigor',
    name: 'Goodyear Vigor',
    category: 'Diesel Engine Oils',
    subLabel: 'Heavy-Duty Diesel · API CI-4',
    baseType: 'Mineral',
    viscosityGrades: ['10W-30', '10W-40', '15W-40', '20W-50'],
    primaryGrade: '15W-40 / 20W-50',
    apiOrStandard: 'API CI-4',
    packSizes: '5L (bulk 20L / 208L confirmed on inquiry)',
    packNote: 'Verified official regional container shown: 5 Liter (10W30).',
    image: '/images/products/vigor-diesel.jpg',
    alt: 'Goodyear Vigor 10W30 API CI-4 5 Liter diesel engine oil container',
    sourceUrl: 'https://www.goodyearlubricants.me/commercial-vehicle/diesel-engine-oils/goodyear-vigor',
    description:
      'Very high performance heavy-duty diesel engine oil blended from highly refined base stocks and soot-dispersing additives to control deposits, neutralize combustion acids, and protect hard-working commercial engines.',
    applications: [
      'Commercial trucks, buses, and heavy transport fleets',
      'Heavy-duty tractors, harvesters, and diesel generators',
      'High-soot, high-load operating cycles',
    ],
    variants: [
      { code: 'GYD-4140/CI1030', spec: 'API CI-4', grade: '10W-30' },
      { code: 'GYD-4145/CI1040', spec: 'API CI-4', grade: '10W-40' },
      { code: 'GYD-4150/CI1540', spec: 'API CI-4', grade: '15W-40' },
      { code: 'GYD-4155/CI2050', spec: 'API CI-4', grade: '20W-50' },
    ],
    featured: true,
  },
  {
    id: 'goodyear-sierra',
    name: 'Goodyear Sierra',
    category: 'Diesel Engine Oils',
    subLabel: 'Heavy-Duty Diesel · API CH-4',
    baseType: 'Mineral',
    viscosityGrades: ['10W-30', '10W-40', '15W-40', '20W-50', 'SAE 50'],
    primaryGrade: '15W-40 / 20W-50',
    apiOrStandard: 'API CH-4',
    packSizes: '5L (bulk sizes confirmed on inquiry)',
    packNote: 'Verified official regional container shown: 5 Liter (20W50 CH-4).',
    image: '/images/products/sierra-diesel.jpg',
    alt: 'Goodyear Sierra 20W50 API CH-4 5 Liter diesel engine oil container',
    sourceUrl: 'https://www.goodyearlubricants.me/commercial-vehicle/diesel-engine-oils/goodyear-sierra',
    description:
      'High-performance API CH-4 diesel engine oil formulated with refined base stocks and strong detergent-dispersant chemistry to sweep away soot and particulates while delivering reliable film strength across mixed fleets.',
    applications: [
      'Mixed commercial diesel fleets and highway haulers',
      'Agricultural machinery and stationary diesel engines',
      'High-ambient-temperature operations using 15W-40 or 20W-50',
    ],
    variants: [
      { code: 'GYD-4160/CH1030', spec: 'API CH-4', grade: '10W-30' },
      { code: 'GYD-4165/CH1040', spec: 'API CH-4', grade: '10W-40' },
      { code: 'GYD-4170/CH1540', spec: 'API CH-4', grade: '15W-40' },
      { code: 'GYD-4171/CH50', spec: 'API CH-4', grade: 'SAE 50' },
    ],
  },
  {
    id: 'goodyear-dominor',
    name: 'Goodyear Dominor',
    category: 'Diesel Engine Oils',
    subLabel: 'Multigrade Diesel · API CF-4',
    baseType: 'Mineral',
    viscosityGrades: ['15W-40', '20W-50'],
    primaryGrade: '15W-40 / 20W-50',
    apiOrStandard: 'API CF-4 (exceeds API CE)',
    packSizes: 'Confirm pack sizes via inquiry',
    image: '/images/products/dominor-diesel.png',
    alt: 'Goodyear Dominor CF-4 diesel engine oil — official regional packaging',
    sourceUrl: 'https://www.goodyearlubricants.me/commercial-vehicle/diesel-engine-oils/goodyear-dominor',
    description:
      'Heavy-duty multigrade diesel engine oil developed for high-speed diesel engines in on-highway and off-highway applications. Specifically compounded for diesel fuels up to 0.5% sulfur by weight to promote oil economy and lower piston deposits.',
    applications: [
      'Tractors, tube-well diesel engines, and agricultural equipment',
      'On-highway and off-highway diesel engines using higher-sulfur fuel',
    ],
    variants: [
      { code: 'GYD-4185/CF1540', spec: 'API CF-4', grade: '15W-40' },
      { code: 'GYD-4190/CF2050', spec: 'API CF-4', grade: '20W-50' },
    ],
  },
  {
    id: 'goodyear-acer',
    name: 'Goodyear Acer',
    category: 'Diesel Engine Oils',
    subLabel: 'Low-SAPS Heavy-Duty Diesel · API CK-4',
    baseType: 'Semi-Synthetic',
    viscosityGrades: ['10W-30', '10W-40', '15W-40'],
    primaryGrade: '15W-40',
    apiOrStandard: 'API CK-4 · Low SAPS',
    packSizes: 'Confirm pack sizes via inquiry',
    image: '/images/products/acer-diesel.jpg',
    alt: 'Goodyear Acer CK-4 heavy-duty diesel engine oil — official regional packaging',
    sourceUrl: 'https://www.goodyearlubricants.me/commercial-vehicle/diesel-engine-oils/goodyear-acer',
    description:
      'Next-generation Low-SAPS heavy-duty multigrade diesel oil meeting API CK-4 standards for modern high-speed 4-stroke diesel trucks and off-highway machinery equipped with emission control systems.',
    applications: [
      'Latest-generation Euro / low-emission diesel trucks and buses',
      'Modern heavy construction and agricultural diesel engines',
    ],
    variants: [
      { code: 'GYD-4115/CK1030', spec: 'API CK-4', grade: '10W-30' },
      { code: 'GYD-4120/CK1040', spec: 'API CK-4', grade: '10W-40' },
      { code: 'GYD-4125/CK1540', spec: 'API CK-4', grade: '15W-40' },
    ],
  },
  {
    id: 'goodyear-terrain',
    name: 'Goodyear Terrain',
    category: 'Diesel Engine Oils',
    subLabel: 'Monograde Diesel Crankcase · API CF',
    baseType: 'Mineral',
    viscosityGrades: ['SAE 40', 'SAE 50', 'SAE 70'],
    primaryGrade: 'SAE 40 / SAE 50',
    apiOrStandard: 'API CF',
    packSizes: 'Confirm pack sizes via inquiry',
    image: '/images/products/terrain-diesel.jpg',
    alt: 'Goodyear Terrain monograde diesel engine oil — official regional packaging',
    sourceUrl: 'https://www.goodyearlubricants.me/commercial-vehicle/diesel-engine-oils/goodyear-terrain',
    description:
      'High-performance monograde crankcase diesel oils formulated with detergent, dispersant, wear control, and antioxidant additives for excellent thermal stability, low volatility, and high load-carrying capacity.',
    applications: [
      'Older diesel engines specifying monograde SAE 40 or SAE 50',
      'Stationary agricultural engines and heavy industrial generators',
    ],
    variants: [
      { code: 'GYD-4195/CF0040', spec: 'API CF', grade: 'SAE 40' },
      { code: 'GYD-41200/CF0050', spec: 'API CF', grade: 'SAE 50' },
      { code: 'GYD-4205/CF0070', spec: 'API CF', grade: 'SAE 70' },
    ],
  },

  // GEAR OILS
  {
    id: 'goodyear-shift-ultra',
    name: 'Goodyear Shift Ultra',
    category: 'Gear Oils',
    subLabel: 'Extreme Pressure Gear Oil · API GL-5',
    baseType: 'Mineral',
    viscosityGrades: ['80W-90', '85W-90', '85W-140', 'SAE 90', 'SAE 140'],
    primaryGrade: '85W-140 / 80W-90',
    apiOrStandard: 'API GL-5',
    packSizes: '5L (other sizes confirmed on inquiry)',
    packNote: 'Verified official regional container shown: 5 Liter (85W-140 GL-5).',
    image: '/images/products/home-shift-ultra.jpg',
    alt: 'Goodyear Shift Ultra 85W-140 GL-5 5 Liter gear oil container',
    sourceUrl: 'https://www.goodyearlubricants.me/fluids/manual-transmission-fluids/goodyear-shift-ultra',
    description:
      'Extreme-pressure automotive gear lubricant formulated from solvent-refined base oils and sulphur-phosphorus EP additives for manual transmissions, differentials, and hypoid gear sets operating under severe load and shock conditions.',
    applications: [
      'Hypoid differentials, axles, and final drives',
      'Heavy-duty trucks, tractors, SUVs, and manual gearboxes',
    ],
    variants: [
      { code: 'GYMT-6110/8090', spec: 'API GL-5', grade: '80W-90' },
      { code: 'GYMT-6105/8590', spec: 'API GL-5', grade: '85W-90' },
      { code: 'GYMT-6115/85140', spec: 'API GL-5', grade: '85W-140' },
      { code: 'GYMT-6125/90', spec: 'API GL-5', grade: 'SAE 90' },
      { code: 'GYMT-6120/140', spec: 'API GL-5', grade: 'SAE 140' },
    ],
    featured: true,
  },
  {
    id: 'goodyear-shift-premium',
    name: 'Goodyear Shift Premium',
    category: 'Gear Oils',
    subLabel: 'Manual Transmission Gear Oil · API GL-4',
    baseType: 'Mineral',
    viscosityGrades: ['80W-90', '85W-140', 'SAE 90', 'SAE 140'],
    primaryGrade: '80W-90 / 85W-140',
    apiOrStandard: 'API GL-4 · GL-3',
    packSizes: 'Confirm pack sizes via inquiry',
    image: '/images/products/shift-premium-gl4.png',
    alt: 'Goodyear Shift Premium GL-4 manual transmission gear oil container',
    sourceUrl: 'https://www.goodyearlubricants.me/fluids/manual-transmission-fluids/goodyear-shift-premium',
    description:
      'Extreme-pressure manual transmission fluid (MTF) formulated with sulphur-phosphorus additives for synchronized automotive manual gearboxes and moderate-to-severe gear loading.',
    applications: [
      'Automotive and commercial manual transmissions',
      'Gearboxes specifying API GL-4 or GL-3 protection',
    ],
    variants: [
      { code: 'GYMT-6130/8090', spec: 'API GL-4', grade: '80W-90' },
      { code: 'GYMT-6135/85140', spec: 'API GL-4', grade: '85W-140' },
      { code: 'GYMT-6145/90', spec: 'API GL-4', grade: 'SAE 90' },
      { code: 'GYMT-6140/140', spec: 'API GL-4', grade: 'SAE 140' },
      { code: 'GYMT-6150/8090', spec: 'API GL-3', grade: '80W-90' },
      { code: 'GYMT-6155/85140', spec: 'API GL-3', grade: '85W-140' },
    ],
  },
  {
    id: 'goodyear-shift-ultra-fs',
    name: 'Goodyear Shift Ultra FS',
    category: 'Gear Oils',
    subLabel: 'Fully Synthetic Gear Oil · API GL-5',
    baseType: 'Fully Synthetic',
    viscosityGrades: ['75W-90'],
    primaryGrade: '75W-90',
    apiOrStandard: 'API GL-5',
    packSizes: 'Confirm pack sizes via inquiry',
    image: '/images/products/shift-ultra-gl5.jpg',
    alt: 'Goodyear Shift Ultra FS 75W-90 synthetic gear oil — official regional packaging',
    sourceUrl: 'https://www.goodyearlubricants.me/fluids/manual-transmission-fluids/goodyear-shift-ultra-fs',
    description:
      'Fully synthetic extreme-pressure gear lubricant formulated with sulphur-phosphorus additives for demanding manual gearboxes and hypoid differentials requiring superior thermal stability and wide-temperature flow.',
    applications: [
      'Modern manual transmissions and heavy-load hypoid differentials',
      'Extended drain service under severe temperature cycles',
    ],
    variants: [{ code: 'GYMT-6005/7590', spec: 'API GL-5', grade: '75W-90' }],
  },
  {
    id: 'goodyear-helica',
    name: 'Goodyear Helica',
    category: 'Gear Oils',
    subLabel: 'Industrial Gear Oil · ISO VG',
    baseType: 'Mineral',
    viscosityGrades: ['ISO VG 150', 'ISO VG 220', 'ISO VG 320', 'ISO VG 460', 'ISO VG 680'],
    primaryGrade: 'ISO VG 220 / 460',
    apiOrStandard: 'Industrial EP Spur & Helical',
    packSizes: '25L (208L drum confirmed on inquiry)',
    packNote: 'Verified official regional container shown: 25 Liters (Helica 460).',
    image: '/images/products/helica-industrial-gear.jpg',
    alt: 'Goodyear Helica 460 Industrial Gear Oil 25 Liter blue pail',
    sourceUrl: 'https://www.goodyearlubricants.me/industrial/industrial-gear-oil/goodyear-helica',
    description:
      'Heavy-duty industrial gear oil formulated for circulation and bath lubrication systems of spur and helical industrial gears. Incorporates sulphur-phosphorus EP chemistry with rust, oxidation, and corrosion inhibitors compatible with ferrous and non-ferrous metals.',
    applications: [
      'Enclosed industrial gearboxes, flour mills, and factories',
      'Heavy-duty spur, helical, and bevel gear drives',
    ],
    variants: [
      { code: 'GYIG-12105/HG150', spec: 'Industrial EP', grade: 'ISO VG 150' },
      { code: 'GYIG-12110/HG220', spec: 'Industrial EP', grade: 'ISO VG 220' },
      { code: 'GYIG-12115/HG320', spec: 'Industrial EP', grade: 'ISO VG 320' },
      { code: 'GYIG-12120/HG460', spec: 'Industrial EP', grade: 'ISO VG 460' },
      { code: 'GYIG-12125/HG680', spec: 'Industrial EP', grade: 'ISO VG 680' },
    ],
  },

  // TRANSMISSION FLUIDS
  {
    id: 'goodyear-adaptive-dex3',
    name: 'Goodyear Adaptive DEX III H',
    category: 'Transmission Fluids',
    subLabel: 'Automatic Transmission Fluid (ATF)',
    baseType: 'Specialty Fluid',
    viscosityGrades: ['DEX-III-H'],
    primaryGrade: 'DEX III H',
    apiOrStandard: 'DEXRON-III H · GM & Ford',
    packSizes: 'Confirm pack sizes via inquiry',
    image: '/images/products/adaptive-dex3.jpg',
    alt: 'Goodyear Adaptive DEX III H automatic transmission fluid container',
    sourceUrl: 'https://www.goodyearlubricants.me/fluids/automatic-transmission-fluids/goodyear-adaptive-dex-iii-h',
    description:
      'Automatic transmission fluid engineered for smooth shifting and reliable thermal stability in regular and commercial automatic transmissions, power steering units, and mobile hydraulic systems requiring DEXRON-III H performance.',
    applications: [
      'Conventional automatic transmissions and power steering systems',
      'Commercial vehicles and mobile hydraulic controls',
    ],
    variants: [{ code: 'GYAT-5110/DEX3', spec: 'DEX-III-H', grade: 'DEX-III-H' }],
  },
  {
    id: 'goodyear-protium-cvt',
    name: 'Goodyear Protium CVT',
    category: 'Transmission Fluids',
    subLabel: 'Continuously Variable Transmission Fluid',
    baseType: 'Fully Synthetic',
    viscosityGrades: ['CVT'],
    primaryGrade: 'CVT',
    apiOrStandard: 'Synthetic CVT Technology',
    packSizes: 'Confirm pack sizes via inquiry',
    image: '/images/products/protium-cvt.png',
    alt: 'Goodyear Protium CVT synthetic transmission fluid container',
    sourceUrl: 'https://www.goodyearlubricants.me/fluids/automatic-transmission-fluids/goodyear-protium-cvt',
    description:
      'Synthetic-based fluid engineered specifically for modern Continuously Variable Transmissions (CVT), formulated with friction modifiers, viscosity index improvers, anti-wear, anti-foam, and antioxidant additives.',
    applications: [
      'Modern belt- and chain-driven CVT passenger cars',
      'Smooth metal-on-metal traction and shudder resistance',
    ],
    variants: [{ code: 'GYAT-5120/CVT', spec: 'Synthetic CVT', grade: 'CVT' }],
  },

  // HYDRAULIC OILS
  {
    id: 'goodyear-tread-hydraulic',
    name: 'Goodyear Tread Hydraulic Oil',
    category: 'Hydraulic Oils',
    subLabel: 'Anti-Wear Hydraulic Oil · ISO VG',
    baseType: 'Mineral',
    viscosityGrades: ['ISO VG 32', 'ISO VG 46', 'ISO VG 68', '10W', 'ISO VG 32/46/68'],
    primaryGrade: 'ISO VG 32 / 46 / 68',
    apiOrStandard: 'Anti-Wear (AW) Hydraulic',
    packSizes: '20L (208L drum confirmed on inquiry)',
    packNote: 'Verified official regional container shown: 20 Liters pail (Tread 37 shown).',
    image: '/images/products/tread-hydraulic.jpg',
    alt: 'Goodyear Tread 20 Liter hydraulic oil blue pail — official regional packaging',
    sourceUrl: 'https://www.goodyearlubricants.me/industrial/hydraulic-oil/goodyear-tread',
    description:
      'Anti-wear hydraulic oil blended from highly refined base stocks for industrial and mobile hydraulic systems. Provides reliable pump and motor wear protection, corrosion prevention, oxidation stability, demulsibility, and strong load-carrying ability.',
    applications: [
      'Tractor hydraulic lifts, excavators, loaders, and dumpers',
      'Industrial presses, injection molding, and mobile hydraulics',
    ],
    variants: [
      { code: 'GYH-11105/HY32', spec: 'Anti-Wear AW', grade: 'ISO VG 32' },
      { code: 'GYH-11110/HY46', spec: 'Anti-Wear AW', grade: 'ISO VG 46' },
      { code: 'GYH-11115/HY68', spec: 'Anti-Wear AW', grade: 'ISO VG 68' },
      { code: 'GYH-11120/HY10', spec: 'Hydraulic 10W', grade: '10W' },
    ],
    featured: true,
  },

  // BRAKE FLUIDS, COOLANTS & GREASES
  {
    id: 'goodyear-aspect-dot4',
    name: 'Goodyear Aspect DOT 4',
    category: 'Brake Fluids',
    subLabel: 'Hydraulic Brake & Clutch Fluid',
    baseType: 'Specialty Fluid',
    viscosityGrades: ['DOT 4'],
    primaryGrade: 'DOT 4',
    apiOrStandard: 'FMVSS / DOT 4 Glycol Ether',
    packSizes: 'Confirm bottle size via inquiry',
    image: '/images/products/aspect-dot4.png',
    alt: 'Goodyear Aspect DOT 4 hydraulic brake fluid — official regional packaging',
    sourceUrl: 'https://www.goodyearlubricants.me/fluids/brake-oils/goodyear-aspect-dot-4',
    description:
      'High-quality non-mineral hydraulic brake fluid formulated from glycol ethers. Features a high boiling point for safe, fade-resistant braking response and compatibility with similar glycol-based DOT 4 systems.',
    applications: [
      'Hydraulic disc and drum braking systems',
      'Passenger cars, SUVs, and light commercial vehicles',
    ],
    variants: [{ code: 'GYB-8110/DOT4', spec: 'Ultra Brake Oil DOT 4', grade: 'DOT 4' }],
  },
  {
    id: 'goodyear-polar-antifreeze-50',
    name: 'Goodyear Polar Antifreeze 50%',
    category: 'Coolants',
    subLabel: 'Ethylene Glycol Engine Coolant',
    baseType: 'Specialty Fluid',
    viscosityGrades: ['50% Concentrate'],
    primaryGrade: '50% Antifreeze',
    apiOrStandard: 'Aluminum & Radiator Safe',
    packSizes: 'Confirm bottle size via inquiry',
    image: '/images/products/polar-antifreeze-50.jpg',
    alt: 'Goodyear Polar Antifreeze 50% engine coolant — official regional packaging',
    sourceUrl: 'https://www.goodyearlubricants.me/coolants/goodyear-polar-antifreeze-50',
    description:
      'Ethylene glycol engine coolant formulated with corrosion inhibitors to protect metals and aluminum alloy cooling system components without foaming, clogging radiators, or harming rubber hoses.',
    applications: [
      'Cars, tractors, and commercial truck radiator cooling systems',
      'Protection against overheating, scale, and corrosion',
    ],
    variants: [{ code: 'GYEC-7110/AF50', spec: 'Antifreeze 50%', grade: '50%' }],
  },
  {
    id: 'goodyear-avalon-ep',
    name: 'Goodyear Avalon EP Grease',
    category: 'Greases',
    subLabel: 'Extreme Pressure Lithium Grease',
    baseType: 'Lithium EP Grease',
    viscosityGrades: ['NLGI EP 2/3', 'EP 2', 'EP 3'],
    primaryGrade: 'NLGI EP 2 / EP 3',
    apiOrStandard: 'Lithium Soap EP',
    packSizes: 'Confirm pail / tub size via inquiry',
    image: '/images/products/avalon-ep-grease.jpg',
    alt: 'Goodyear Avalon EP extreme pressure lithium grease — official regional packaging',
    sourceUrl: 'https://www.goodyearlubricants.me/industrial/greases/goodyear-avalon-ep',
    description:
      'Heavy-duty extreme-pressure lithium soap grease blended with quality base oils and EP additives for shock loads, high temperatures, water exposure, and dusty agricultural or industrial environments.',
    applications: [
      'Tractor wheel bearings, chassis points, and ball joints',
      'Agricultural implements exposed to dust, mud, and water',
    ],
    variants: [
      { code: 'GYGR-9105/EP2', spec: 'Lithium EP', grade: 'EP 2' },
      { code: 'GYGR-9110/EP3', spec: 'Lithium EP', grade: 'EP 3' },
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-splendour',
    title: 'Goodyear Splendour SL 20W-50',
    category: 'Car Engine Oils',
    caption: 'Verified regional 5 Liter blue container — API SL multigrade formulated for harsh summer conditions.',
    gradeNote: '20W-50 · 5L',
    image: '/images/products/splendour.jpg',
    alt: 'Goodyear Splendour SL 20W50 5 Liter car engine oil',
    sourceUrl: 'https://www.goodyearlubricants.me/car-engine-oil/gasoline-engine-oils/goodyear-splendour',
  },
  {
    id: 'gal-cruizer',
    title: 'Goodyear Cruizer 10W-30 / 10W-40',
    category: 'Car Engine Oils',
    caption: 'Official Alonsa Electric Gulf FZCO packaging — API SN semi-synthetic passenger car motor oil.',
    gradeNote: '10W-30 / 10W-40 · 4L',
    image: '/images/products/cruizer.png',
    alt: 'Goodyear Cruizer 10W-30 4 Liter car engine oil',
    sourceUrl: 'https://www.goodyearlubricants.me/car-engine-oil/gasoline-engine-oils/goodyear-cruizer',
  },
  {
    id: 'gal-groove',
    title: 'Goodyear Groove 5W-30 API SP',
    category: 'Car Engine Oils',
    caption: 'Fully synthetic gasoline engine oil with LSPI and timing chain wear protection.',
    gradeNote: '5W-30 · 5L',
    image: '/images/products/groove.jpg',
    alt: 'Goodyear Groove 5W30 API SP 5 Liter fully synthetic car oil',
    sourceUrl: 'https://www.goodyearlubricants.me/car-engine-oil/gasoline-engine-oils/goodyear-groove',
  },
  {
    id: 'gal-cruizer-plus',
    title: 'Goodyear Cruizer Plus 5W-30',
    category: 'Car Engine Oils',
    caption: 'Fully synthetic multi-fuel motor oil for gasoline, diesel, LPG, and turbocharged passenger cars.',
    gradeNote: '5W-30 · API SN',
    image: '/images/products/cruizer-plus.jpg',
    alt: 'Goodyear Cruizer Plus 5W30 fully synthetic engine oil',
    sourceUrl: 'https://www.goodyearlubricants.me/car-engine-oil/gasoline-engine-oils/goodyear-cruizer-plus',
  },
  {
    id: 'gal-home-cruiser-plus',
    title: 'Cruizer Plus Range Banner',
    category: 'Official Events & Banners',
    caption: 'Official Goodyear Lubricants regional product campaign graphic from goodyearlubricants.me.',
    gradeNote: 'API SN Synthetic',
    image: '/images/products/home-cruiser-plus.jpg',
    alt: 'Official Goodyear Lubricants Cruizer Plus campaign banner',
    sourceUrl: 'https://www.goodyearlubricants.me/',
  },
  {
    id: 'gal-fuerza-4t',
    title: 'Goodyear Fuerza 4T',
    category: 'Motorcycle Engine Oils',
    caption: 'Mineral 4-stroke motorcycle oil engineered for daily town and country rides.',
    gradeNote: '10W-30 / 10W-40 / 20W-50 · 1L',
    image: '/images/products/fuerza-4t.jpg',
    alt: 'Goodyear Fuerza 4T 10W-30 1 Liter motorcycle engine oil',
    sourceUrl: 'https://www.goodyearlubricants.me/motorcycle-oil/motorcycle-engine-oil/goodyear-fuerza-4t',
  },
  {
    id: 'gal-victor-4t',
    title: 'Goodyear Victor 4T',
    category: 'Motorcycle Engine Oils',
    caption: 'Synthetic / semi-synthetic API SN motorcycle engine oil in 5W-40 and 10W-40.',
    gradeNote: '5W-40 / 10W-40 · API SN',
    image: '/images/products/victor-4t.png',
    alt: 'Goodyear Victor 4T motorcycle engine oil',
    sourceUrl: 'https://www.goodyearlubricants.me/motorcycle-oil/motorcycle-engine-oil/goodyear-victor-4t',
  },
  {
    id: 'gal-victor-s-4t',
    title: 'Goodyear Victor S 4T',
    category: 'Motorcycle Engine Oils',
    caption: 'API SN / JASO MB synthetic-technology scooter oil for reduced friction.',
    gradeNote: '5W-40 · JASO MB',
    image: '/images/products/victor-s-4t.jpg',
    alt: 'Goodyear Victor S 4T scooter oil',
    sourceUrl: 'https://www.goodyearlubricants.me/motorcycle-oil/motorcycle-engine-oil/goodyear-victor-s-4t',
  },
  {
    id: 'gal-traction',
    title: 'Goodyear Traction Tractor Oil',
    category: 'Tractor Engine Oils',
    caption: 'Agricultural tractor oil range covering UTTO 10W-30, STOU 10W-40 / 15W-40, and FD-1.',
    gradeNote: 'Traction 50 · 4L',
    image: '/images/products/traction-tractor.jpg',
    alt: 'Goodyear Traction 50 4 Liter agricultural tractor oil',
    sourceUrl: 'https://www.goodyearlubricants.me/agricultural/tractor-oil/goodyear-traction',
  },
  {
    id: 'gal-vigor',
    title: 'Goodyear Vigor CI-4 Diesel',
    category: 'Diesel Engine Oils',
    caption: 'Heavy-duty commercial diesel oil available in 10W-30, 10W-40, 15W-40, and 20W-50.',
    gradeNote: 'API CI-4 · 5L',
    image: '/images/products/vigor-diesel.jpg',
    alt: 'Goodyear Vigor 10W30 API CI-4 5 Liter diesel engine oil',
    sourceUrl: 'https://www.goodyearlubricants.me/commercial-vehicle/diesel-engine-oils/goodyear-vigor',
  },
  {
    id: 'gal-sierra',
    title: 'Goodyear Sierra CH-4 20W-50',
    category: 'Diesel Engine Oils',
    caption: 'Heavy-duty API CH-4 diesel oil protecting commercial engines from soot and wear.',
    gradeNote: '20W-50 CH-4 · 5L',
    image: '/images/products/sierra-diesel.jpg',
    alt: 'Goodyear Sierra 20W50 CH-4 5 Liter diesel engine oil',
    sourceUrl: 'https://www.goodyearlubricants.me/commercial-vehicle/diesel-engine-oils/goodyear-sierra',
  },
  {
    id: 'gal-dominor',
    title: 'Goodyear Dominor CF-4',
    category: 'Diesel Engine Oils',
    caption: 'Multigrade on-highway and off-highway diesel oil in 15W-40 and 20W-50.',
    gradeNote: '15W-40 / 20W-50 · CF-4',
    image: '/images/products/dominor-diesel.png',
    alt: 'Goodyear Dominor CF-4 heavy duty diesel engine oil',
    sourceUrl: 'https://www.goodyearlubricants.me/commercial-vehicle/diesel-engine-oils/goodyear-dominor',
  },
  {
    id: 'gal-acer',
    title: 'Goodyear Acer CK-4',
    category: 'Diesel Engine Oils',
    caption: 'Modern Low-SAPS heavy-duty diesel oil for emission-compliant commercial fleets.',
    gradeNote: '10W-30 / 10W-40 / 15W-40 · CK-4',
    image: '/images/products/acer-diesel.jpg',
    alt: 'Goodyear Acer CK-4 diesel engine oil',
    sourceUrl: 'https://www.goodyearlubricants.me/commercial-vehicle/diesel-engine-oils/goodyear-acer',
  },
  {
    id: 'gal-terrain',
    title: 'Goodyear Terrain Monograde',
    category: 'Diesel Engine Oils',
    caption: 'High-stability API CF monograde diesel crankcase oils in SAE 40, 50, and 70.',
    gradeNote: 'SAE 40 / 50 / 70 · CF',
    image: '/images/products/terrain-diesel.jpg',
    alt: 'Goodyear Terrain API CF monograde diesel engine oil',
    sourceUrl: 'https://www.goodyearlubricants.me/commercial-vehicle/diesel-engine-oils/goodyear-terrain',
  },
  {
    id: 'gal-shift-ultra',
    title: 'Goodyear Shift Ultra 85W-140 GL-5',
    category: 'Gear Oils',
    caption: 'Extreme-pressure automotive gear lubricant built for severe hypoid loads.',
    gradeNote: '85W-140 GL-5 · 5L',
    image: '/images/products/home-shift-ultra.jpg',
    alt: 'Goodyear Shift Ultra 85W-140 GL-5 5 Liter gear oil',
    sourceUrl: 'https://www.goodyearlubricants.me/fluids/manual-transmission-fluids/goodyear-shift-ultra',
  },
  {
    id: 'gal-shift-premium',
    title: 'Goodyear Shift Premium GL-4',
    category: 'Gear Oils',
    caption: 'Manual transmission gear lubricant covering 80W-90, 85W-140, SAE 90, and 140.',
    gradeNote: 'API GL-4 · 80W-90 / 85W-140',
    image: '/images/products/shift-premium-gl4.png',
    alt: 'Goodyear Shift Premium GL-4 manual transmission gear oil',
    sourceUrl: 'https://www.goodyearlubricants.me/fluids/manual-transmission-fluids/goodyear-shift-premium',
  },
  {
    id: 'gal-helica',
    title: 'Goodyear Helica Industrial Gear Oil',
    category: 'Gear Oils',
    caption: 'Heavy-duty EP industrial gear oil pail in 25 Liter regional packaging.',
    gradeNote: 'ISO VG 150–680 · 25L',
    image: '/images/products/helica-industrial-gear.jpg',
    alt: 'Goodyear Helica 460 Industrial Gear Oil 25 Liter pail',
    sourceUrl: 'https://www.goodyearlubricants.me/industrial/industrial-gear-oil/goodyear-helica',
  },
  {
    id: 'gal-tread',
    title: 'Goodyear Tread Hydraulic Oil',
    category: 'Hydraulic Oils',
    caption: 'Anti-wear hydraulic oil supplied in 20 Liter blue regional pails.',
    gradeNote: 'ISO VG 32 / 46 / 68 · 20L',
    image: '/images/products/tread-hydraulic.jpg',
    alt: 'Goodyear Tread 20 Liter hydraulic oil pail',
    sourceUrl: 'https://www.goodyearlubricants.me/industrial/hydraulic-oil/goodyear-tread',
  },
  {
    id: 'gal-dex3',
    title: 'Goodyear Adaptive DEX III H',
    category: 'Other Verified Products',
    caption: 'Automatic transmission fluid and power steering hydraulic fluid.',
    gradeNote: 'DEX-III-H',
    image: '/images/products/adaptive-dex3.jpg',
    alt: 'Goodyear Adaptive DEX III H automatic transmission fluid',
    sourceUrl: 'https://www.goodyearlubricants.me/fluids/automatic-transmission-fluids/goodyear-adaptive-dex-iii-h',
  },
  {
    id: 'gal-dot4',
    title: 'Goodyear Aspect DOT 4',
    category: 'Other Verified Products',
    caption: 'High-boiling-point glycol ether hydraulic brake fluid.',
    gradeNote: 'DOT 4',
    image: '/images/products/aspect-dot4.png',
    alt: 'Goodyear Aspect DOT 4 brake fluid',
    sourceUrl: 'https://www.goodyearlubricants.me/fluids/brake-oils/goodyear-aspect-dot-4',
  },
  {
    id: 'gal-polar',
    title: 'Goodyear Polar Antifreeze 50%',
    category: 'Other Verified Products',
    caption: 'Ethylene glycol engine coolant formulated for aluminum radiator protection.',
    gradeNote: '50% Antifreeze',
    image: '/images/products/polar-antifreeze-50.jpg',
    alt: 'Goodyear Polar Antifreeze 50% engine coolant',
    sourceUrl: 'https://www.goodyearlubricants.me/coolants/goodyear-polar-antifreeze-50',
  },
  {
    id: 'gal-avalon',
    title: 'Goodyear Avalon EP Grease',
    category: 'Other Verified Products',
    caption: 'Extreme-pressure lithium soap grease for severe shock loads and dusty conditions.',
    gradeNote: 'NLGI EP 2 / EP 3',
    image: '/images/products/avalon-ep-grease.jpg',
    alt: 'Goodyear Avalon EP lithium grease',
    sourceUrl: 'https://www.goodyearlubricants.me/industrial/greases/goodyear-avalon-ep',
  },
  {
    id: 'gal-automechanika-1',
    title: 'Goodyear Lubricants — Automechanika 2022',
    category: 'Official Events & Banners',
    caption: 'Official Alonsa Electric Gulf FZCO Goodyear Lubricants exhibition pavilion showcasing blue containers and 208L drums.',
    gradeNote: 'Automechanika Dubai',
    image: '/images/gallery/automechanika-1.jpg',
    alt: 'Goodyear Lubricants exhibition stand at Automechanika 2022 Dubai',
    sourceUrl: 'https://www.goodyearlubricants.me/gallery/automechanika-2022',
  },
  {
    id: 'gal-activation-5',
    title: 'Goodyear Lubricants Regional Activation',
    category: 'Official Events & Banners',
    caption: 'Official GCC & Levant regional activation photograph featuring verified blue-bottle product displays.',
    gradeNote: 'Regional Showcase',
    image: '/images/gallery/activation-5.jpeg',
    alt: 'Goodyear Lubricants regional retail activation display',
    sourceUrl: 'https://www.goodyearlubricants.me/gallery/gcc-levant-activation',
  },
  {
    id: 'gal-home-sierra',
    title: 'Goodyear Sierra Campaign Visual',
    category: 'Official Events & Banners',
    caption: 'Official regional promotional visual from the Goodyear Lubricants Middle East homepage.',
    gradeNote: 'Diesel Series',
    image: '/images/products/home-sierra.jpg',
    alt: 'Goodyear Sierra official campaign graphic',
    sourceUrl: 'https://www.goodyearlubricants.me/',
  },
  {
    id: 'gal-home-turboil',
    title: 'Goodyear Lubricants Turbine & Industrial Banner',
    category: 'Official Events & Banners',
    caption: 'Official Goodyear Lubricants homepage promotional visual highlighting industrial lubrication.',
    gradeNote: 'Industrial Series',
    image: '/images/products/home-turboil.jpg',
    alt: 'Goodyear Lubricants Turboil industrial visual',
    sourceUrl: 'https://www.goodyearlubricants.me/',
  },
];

export const OFFICIAL_REFERENCES = [
  {
    label: 'Goodyear Tire & Rubber Company — Corporate',
    url: 'https://www.goodyear.com/corporate',
    detail: 'Official global parent company founded in 1898 in Akron, Ohio, USA.',
  },
  {
    label: 'Goodyear Lubricants Middle East (Alonsa Electric Gulf FZCO)',
    url: 'https://www.goodyearlubricants.me/',
    detail: 'Official licensed regional platform serving the Middle East, Africa, and South Asia markets including Pakistan.',
  },
  {
    label: 'Goodyear Lubricants — Official OEMs & API EOLCS Certificates',
    url: 'https://www.goodyearlubricants.me/oems-certificates',
    detail: 'Official certificate listing referenced for API Engine Oil Licensing and Certification System documentation.',
  },
  {
    label: 'Goodyear Lubricants — Complete Product Range',
    url: 'https://www.goodyearlubricants.me/products',
    detail: 'Source catalog for passenger car, motorcycle, tractor, diesel, gear, transmission, hydraulic, brake, coolant, and grease specifications.',
  },
];
