export const SALON_INFO = {
  brandName: 'GlowBook',
  salonName: 'Glow & Co. Salon',
  tagline: 'Bespoke Hair, Skin & Bridal Sanctuary in Colombo 07',
  address: '42 Rosmead Place, Cinnamon Gardens, Colombo 07, Sri Lanka',
  phone: '+94 11 269 4820',
  whatsapp: '+94 72 274 2607',
  email: 'hello@glowandcosalon.lk',
  hours: [
    { days: 'Tuesday – Friday', time: '9:30 AM – 7:30 PM' },
    { days: 'Saturday – Sunday', time: '9:00 AM – 8:00 PM' },
    { days: 'Monday', time: 'Closed for Studio Reset' },
  ],
};

export const SERVICE_CATEGORIES = [
  'All',
  'Hair Styling',
  'Color & Balayage',
  'Skin & Facials',
  'Bridal & Makeup',
  'Nails & Spa',
];

export const SERVICES = [
  {
    id: 'signature-cut-blowdry',
    name: 'Signature Precision Cut & Silk Blowout',
    category: 'Hair Styling',
    duration: '60 min',
    price: 'LKR 7,500',
    description:
      'Tailored consultation, scalp detox cleanse, precision shaping, and our humidity-resistant silk finish blowout built for Colombo weather.',
    popular: true,
  },
  {
    id: 'keratin-smoothing',
    name: 'Botanical Keratin Smoothing Ritual',
    category: 'Hair Styling',
    duration: '150 min',
    price: 'LKR 26,500',
    description:
      'Formaldehyde-free botanical smoothing infusion that tames frizz for up to 14 weeks while keeping natural volume and mirror shine.',
    popular: false,
  },
  {
    id: 'dimensional-balayage',
    name: 'Sun-Lit Dimensional Balayage & Gloss',
    category: 'Color & Balayage',
    duration: '180 min',
    price: 'LKR 29,000',
    description:
      'Hand-painted caramel, espresso, or champagne ribbons paired with a bond-building treatment and customized ammonia-free gloss toner.',
    popular: true,
  },
  {
    id: 'root-color-refresh',
    name: 'Ammonia-Free Root Tint & Botanical Mask',
    category: 'Color & Balayage',
    duration: '90 min',
    price: 'LKR 13,500',
    description:
      'Seamless grey coverage and root refresh using gentle botanical pigments, finished with a deep argan-keratin conditioning mask.',
    popular: false,
  },
  {
    id: 'ceylon-glow-facial',
    name: 'Ceylon Botanical Radiance Facial',
    category: 'Skin & Facials',
    duration: '75 min',
    price: 'LKR 14,500',
    description:
      'Double ultrasonic cleanse, gentle papaya-enzyme resurfacing, lymphatic sculpting massage, and cooling rose-quartz hydration mask.',
    popular: true,
  },
  {
    id: 'barrier-repair-peel',
    name: 'Clinical Glow & Barrier Repair Therapy',
    category: 'Skin & Facials',
    duration: '60 min',
    price: 'LKR 16,000',
    description:
      'Dermatologist-formulated lactic glow peel with niacinamide infusion and LED light therapy for luminous, even-toned skin.',
    popular: false,
  },
  {
    id: 'bridal-editorial-glam',
    name: 'Kandyan & Modern Bridal Dressing',
    category: 'Bridal & Makeup',
    duration: '180 min',
    price: 'LKR 65,000',
    description:
      'Complete luxury bridal hair architecture, saree or gown draping, long-wear airbrush radiance, and a dedicated pre-event trial session.',
    popular: true,
  },
  {
    id: 'evening-soft-glam',
    name: 'Red-Carpet Soft Glam & Updo',
    category: 'Bridal & Makeup',
    duration: '90 min',
    price: 'LKR 18,500',
    description:
      'Luminous skin-first makeup and sculpted chignon or Hollywood waves tailored for weddings, galas, and milestone celebrations.',
    popular: false,
  },
  {
    id: 'cashmere-mani-pedi',
    name: 'Warm Cashmere Spa Mani & Pedi',
    category: 'Nails & Spa',
    duration: '90 min',
    price: 'LKR 9,200',
    description:
      'Cuticle precision, brown-sugar cinnamon exfoliation, warm stone foot massage, and long-wear neutral BIAB or gel polish.',
    popular: false,
  },
];

export const STYLISTS = [
  {
    id: 'amaya',
    name: 'Amaya Perera',
    role: 'Creative Hair Director',
    experience: '11 Years Experience',
    specialty: 'Architectural Cuts & Effortless Blowouts',
    bio: 'Trained in London and Singapore, Amaya specializes in effortless movement and tailored shapes suited to natural South Asian hair textures.',
    image: '/images/stylist-amaya.webp',
  },
  {
    id: 'kavinda',
    name: 'Kavinda Jayawardena',
    role: 'Master Colorist',
    experience: '9 Years Experience',
    specialty: 'Lived-In Balayage & Color Correction',
    bio: 'Known across Colombo for seamless mocha and honey balayage blends that grow out gracefully without harsh lines or brassiness.',
    image: '/images/stylist-kavinda.webp',
  },
  {
    id: 'nadia',
    name: 'Nadia Wickramasinghe',
    role: 'Lead Bridal & Makeup Artist',
    experience: '8 Years Experience',
    specialty: 'Modern Bridal & Soft Editorial Glam',
    bio: 'Creates radiant, skin-like bridal finishes designed to hold through warm Colombo ceremonies and flash photography.',
    image: '/images/stylist-nadia.webp',
  },
  {
    id: 'dinithi',
    name: 'Dinithi Fernando',
    role: 'Holistic Skin Therapist',
    experience: '10 Years Experience',
    specialty: 'Lymphatic Sculpting & Clinical Facials',
    bio: 'Combines evidence-led barrier science with slow facial sculpting massage for calm, visibly lifted, and glowing skin.',
    image: '/images/stylist-dinithi.webp',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'consultations',
    title: 'Bespoke 1-on-1 Consultations',
    description:
      'Every appointment opens with an unhurried diagnostic chat about your hair history, skin barrier, and daily routine—never a rushed template.',
  },
  {
    id: 'clean-luxury',
    title: 'Clean, Ammonia-Free Formulations',
    description:
      'We stock cruelty-free European color lines, bond-builders, and Sri Lankan cold-pressed botanical oils gentle enough for sensitive scalps.',
  },
  {
    id: 'sanctuary',
    title: 'Hospital-Grade Hygiene & Calm',
    description:
      'Autoclave-sterilized tools, single-use spa linens, and sunlit private suites on Rosmead Place designed for quiet, restorative care.',
  },
  {
    id: 'glowbook-ease',
    title: 'Seamless GlowBook Scheduling',
    description:
      'Transparent LKR pricing, clear service durations, and curated time slots so you know exactly what to expect before you walk in.',
  },
];

export const SPECIAL_OFFERS = [
  {
    id: 'bridal-glow-package',
    badge: 'Save LKR 12,000',
    title: 'The Colombo Bridal Glow Ritual',
    subtitle: 'Pre-Wedding Radiance Series',
    price: 'LKR 78,000',
    originalPrice: 'LKR 90,000',
    validity: 'Valid for 2026–2027 Wedding Bookings',
    description:
      'Includes your Bridal Hair & Makeup Trial, two Ceylon Botanical Radiance Facials, a Gloss & Bond Hair Treatment, and a Cashmere Spa Mani-Pedi.',
    image: '/images/offer-bridal.webp',
    linkedService: 'Kandyan & Modern Bridal Dressing',
  },
  {
    id: 'weekday-sanctuary-duo',
    badge: 'Weekday Exclusive • 20% Off',
    title: 'Midweek Reset: Facial & Silk Blowout',
    subtitle: 'Tuesday – Thursday, 10 AM – 3 PM',
    price: 'LKR 17,600',
    originalPrice: 'LKR 22,000',
    validity: 'Tuesdays to Thursdays Only',
    description:
      'Pair our 75-minute Ceylon Botanical Radiance Facial with a Signature Scalp Detox & Silk Blowout for an afternoon reset in Cinnamon Gardens.',
    image: '/images/offer-facial.webp',
    linkedService: 'Ceylon Botanical Radiance Facial',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Shenali De Silva',
    location: 'Colombo 03',
    service: 'Sun-Lit Dimensional Balayage',
    rating: 5,
    quote:
      'Kavinda understood my dark hair immediately. Six months later my espresso-caramel balayage still looks effortless and healthy—zero dryness even in Colombo humidity.',
  },
  {
    id: 2,
    name: 'Roshni & Tara Senanayake',
    location: 'Colombo 07',
    service: 'Kandyan & Modern Bridal Dressing',
    rating: 5,
    quote:
      'Nadia and Amaya kept our wedding morning calm and joyful. My makeup felt weightless from the 8 AM Poruwa ceremony all the way through the midnight reception.',
  },
  {
    id: 3,
    name: 'Malika Wijeratne',
    location: 'Nawala',
    service: 'Ceylon Botanical Radiance Facial',
    rating: 5,
    quote:
      'Stepping into Glow & Co. feels like entering a quiet boutique hotel. Dinithi transformed my dehydrated skin in two visits without harsh peels or pressure.',
  },
  {
    id: 4,
    name: 'Anya Gunasekara',
    location: 'Colombo 05',
    service: 'Signature Precision Cut & Blowout',
    rating: 5,
    quote:
      'Finally a salon in Colombo where the price list is clear, appointments start on time, and the stylist actually listens before picking up the scissors.',
  },
];

export const FAQS = [
  {
    question: 'How does booking through GlowBook work right now?',
    answer:
      'Click any "Book Appointment" button on this site to choose your preferred treatment, stylist, date, and time slot. You will receive an instant summary reference on screen, and our Rosmead Place concierge confirms your slot via WhatsApp or phone.',
  },
  {
    question: 'Is parking available at your Colombo 07 salon?',
    answer:
      'Yes. We offer complimentary shaded courtyard parking for up to six vehicles inside 42 Rosmead Place, plus dedicated drop-off access right at our garden entrance.',
  },
  {
    question: 'Do I need a consultation before booking Balayage or Keratin?',
    answer:
      'Every color and keratin visit begins with a complimentary 15-minute strand and scalp consultation on the day. If you have previous box dye or henna, let us know in your GlowBook request notes so we allocate extra care time.',
  },
  {
    question: 'How far in advance should I reserve Bridal Dressing?',
    answer:
      'We recommend reserving your wedding date 3 to 6 months in advance, especially for auspicious dates between May and December. Bridal trials are typically scheduled 4 weeks before your ceremony.',
  },
  {
    question: 'What is your rescheduling or cancellation policy?',
    answer:
      'Plans change—simply call or WhatsApp us at least 24 hours before your appointment to reschedule free of charge so we can offer your stylist time to another guest.',
  },
];

export const LOOKBOOK_CATEGORIES = [
  'All',
  'Haircuts & Styling',
  'Hair Colour',
  'Bridal',
  'Nails & Beauty',
];

export const LOOKBOOK_ITEMS = [
  {
    id: 'look-waves',
    title: 'Soft Architectural Waves',
    category: 'Haircuts & Styling',
    caption: 'Sample style inspiration • Effortless movement and humidity-resistant silk finish.',
    image: '/images/stylist-amaya.webp',
    width: 672,
    height: 900,
    aspect: 'aspect-[3/4]',
    linkedService: 'Signature Precision Cut & Silk Blowout',
  },
  {
    id: 'look-bridal-chignon',
    title: 'Gold-Pinned Bridal Chignon',
    category: 'Bridal',
    caption: 'Sample style inspiration • Sculpted low bun finished with minimalist gold pins.',
    image: '/images/offer-bridal.webp',
    width: 800,
    height: 597,
    aspect: 'aspect-[4/3]',
    linkedService: 'Kandyan & Modern Bridal Dressing',
  },
  {
    id: 'look-botanical-facial',
    title: 'Golden Botanical Glow Ritual',
    category: 'Nails & Beauty',
    caption: 'Sample style inspiration • Restorative facial oil massage and barrier hydration.',
    image: '/images/offer-facial.webp',
    width: 800,
    height: 597,
    aspect: 'aspect-[4/3]',
    linkedService: 'Ceylon Botanical Radiance Facial',
  },
  {
    id: 'look-espresso-tone',
    title: 'Espresso & Mocha Dimension',
    category: 'Hair Colour',
    caption: 'Sample style inspiration • Seamless low-maintenance depth for dark hair.',
    image: '/images/stylist-kavinda.webp',
    width: 672,
    height: 900,
    aspect: 'aspect-[3/4]',
    linkedService: 'Sun-Lit Dimensional Balayage & Gloss',
  },
  {
    id: 'look-soft-glam',
    title: 'Luminous Evening Soft Glam',
    category: 'Bridal',
    caption: 'Sample style inspiration • Skin-first bridal radiance and sleek centre-part bun.',
    image: '/images/stylist-nadia.webp',
    width: 672,
    height: 900,
    aspect: 'aspect-[3/4]',
    linkedService: 'Red-Carpet Soft Glam & Updo',
  },
  {
    id: 'look-vanity-care',
    title: 'Botanical Apothecary & Nail Care',
    category: 'Nails & Beauty',
    caption: 'Sample style inspiration • Clean amber serums and calm manicure rituals.',
    image: '/images/about-salon.webp',
    width: 800,
    height: 597,
    aspect: 'aspect-[4/3]',
    linkedService: 'Warm Cashmere Spa Mani & Pedi',
  },
  {
    id: 'look-studio-sanctuary',
    title: 'Sunlit Styling & Smoothing',
    category: 'Haircuts & Styling',
    caption: 'Sample style inspiration • Quiet-luxury studio atmosphere on Rosmead Place.',
    image: '/images/hero-salon.webp',
    width: 1000,
    height: 747,
    aspect: 'aspect-[4/3]',
    linkedService: 'Botanical Keratin Smoothing Ritual',
  },
  {
    id: 'look-skin-radiance',
    title: 'Lymphatic Sculpt & Dewy Finish',
    category: 'Nails & Beauty',
    caption: 'Sample style inspiration • Calm, lifted complexion without harsh peels.',
    image: '/images/stylist-dinithi.webp',
    width: 672,
    height: 900,
    aspect: 'aspect-[3/4]',
    linkedService: 'Clinical Glow & Barrier Repair Therapy',
  },
];
