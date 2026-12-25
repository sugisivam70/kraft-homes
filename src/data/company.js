// Kraft Homes - Company Data & Brand Assets
// Source: Official Company Profile & Latest Client Updates

export const company = {
  name: 'Kraft Homes',
  tagline: 'Kitchen | Appliances | Architectural Hardware',
  mantra: 'You Dream. We Kraft.',
  mantraLead: 'You Dream.',
  mantraHighlight: 'We Kraft.',
  parent: 'Sri Lakshmi Groups',
  location: 'Salem, Tamil Nadu',

  // Actual Salem showroom building elevation photographs (Day & Night)
  heroElevationImage: '/images/hero/elivation/optimized/day.webp',
  heroElevationNightImage: '/images/hero/elivation/optimized/night.webp',

  logos: {
    original: '/logo/kraft-homes-logo.png',
    horizontalOriginal: '/logo/kh-logo-horizontal-original.png',
    stackedOriginal: '/logo/kh-logo-stacked-original.png',
    monogramOriginal: '/logo/kh-monogram-original.png',
    wordmarkOriginal: '/logo/kh-wordmark-original.png',
    taglineOriginal: '/logo/kh-tagline-original.png',
    headerDark: '/logo/kh-logo-horizontal-original.png',
    stackedDark: '/logo/kh-logo-stacked-original.png',
    monogramDark: '/logo/kh-monogram-original.png',
  },

  about: {
    intro:
      'Kraft Homes is an esteemed extension of the renowned Sri Lakshmi Groups in Salem. Our legacy spans generations, showcasing a commitment to excellence and innovation.',
    description:
      "Kraft Homes stands as a trailblazer, introducing a fresh and innovative perspective to Salem's real estate landscape. Our commitment to redefining luxury is evident in our seamless integration of sophistication and cutting-edge innovation, setting a new benchmark for opulent living experiences.",
    whyChooseUs:
      'At Kraft Homes, visionary design converges with meticulous craftsmanship, redefining real estate. Our dedication to sophistication, integrity, and innovation makes us your ideal partner in realizing your dream spaces.',
    vision:
      'To create living spaces that not only meet but exceed expectations, combining aesthetics and functionality. We strive to be the epitome of design, innovation, and quality in every project.',
    image: '/images/about/about-studio.webp',
    imageAlt:
      'Kraft Homes design consultation studio in Salem with architectural floorplans, stone slabs, timber veneers, and brass hardware samples',
    specializations: [
      'Premium modular kitchen solutions',
      'Luxury home interiors',
      'Personalized design consultations',
      'Ongoing site execution',
      'Display showroom',
      'Warehouse infrastructure',
      'Premium materials and products',
      'Professional installation',
      'Customer-focused approach',
    ],
    values: [
      {
        title: 'Integrity',
        description: 'Upholding transparency and honesty in every interaction.',
      },
      {
        title: 'Innovation',
        description: 'Continuously evolving to provide cutting-edge solutions.',
      },
      {
        title: 'Customer-Centricity',
        description: "Placing our clients' needs at the forefront of our endeavors.",
      },
    ],
    infrastructure: ['Display Showroom', 'Ongoing Site Work', 'Warehouse'],
  },

  contact: {
    phone: '+91 90428 34479',
    phoneClean: '919042834479',
    secondaryPhone: '+91 96777 80899',
    secondaryPhoneClean: '919677780899',
    phones: [
      {
        display: '+91 90428 34479',
        tel: '+919042834479',
        isPrimaryWhatsApp: true,
      },
      {
        display: '+91 96777 80899',
        tel: '+919677780899',
        isPrimaryWhatsApp: false,
      },
    ],
    email: 'krafthomessalem@gmail.com',
    address: {
      line1: '165/5, First Floor, Kovai Bypass Road',
      line2: 'Nedunchalai Nagar, Salem',
      line3: 'Tamil Nadu – 636005',
      full: '165/5, First Floor, Kovai Bypass Road, Nedunchalai Nagar, Salem, Tamil Nadu – 636005',
    },
    // Configurable showroom timings (Sunday open until afternoon; exact Sunday closing time pending confirmation)
    hours: {
      weekdays: 'Monday – Saturday: 9:30 AM – 8:00 PM',
      weekend: 'Sunday: Open until afternoon',
    },
    social: {
      instagram: 'https://www.instagram.com/krafthomes_salem/',
      instagramHandle: '@krafthomes_salem',
      youtube: 'https://www.youtube.com/@krafthomes_salem',
    },
    whatsapp: 'https://wa.me/919042834479',
    googleMaps:
      'https://www.google.com/maps/search/?api=1&query=Kraft+Homes+165%2F5+Kovai+Bypass+Road+Nedunchalai+Nagar+Salem+Tamil+Nadu+636005',
  },
};

export const navigation = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'testimonials', label: 'Testimonials', href: '#testimonials' },
  { id: 'brands', label: 'Brands', href: '#brands' },
  { id: 'collections', label: 'Collections', href: '#collections' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const quickExperienceLinks = [
  { id: 'kitchen-experience', label: 'Functional Engineering', href: '#kitchen-experience' },
  { id: 'materials', label: 'Architectural Surfaces', href: '#materials' },
  { id: 'journey', label: 'The Kraft Homes Journey', href: '#journey' },
  { id: 'showroom', label: 'Showroom & Site Work', href: '#showroom' },
];
