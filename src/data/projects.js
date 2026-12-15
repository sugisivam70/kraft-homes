// Completed Projects Data & Instagram Project Reels
// Populated with actual company project photography from public/images/projects/ (optimized to WebP; original JPGs preserved untouched).
// Client names are intentionally omitted unless explicitly supplied and approved.

export const projects = [
  {
    id: 'home-interior-project',
    name: 'Residential Home Interior Project',
    location: 'Salem Region, Tamil Nadu',
    category: 'Wardrobes and Home Interiors',
    description:
      'Completed residential living room feature walls, custom fluted cabinetry, architectural door framing, and modular island kitchen installation.',
    cover: '/images/projects/optimized/home-interior/01.webp',
    images: [
      '/images/projects/optimized/home-interior/01.webp',
      '/images/projects/optimized/home-interior/02.webp',
      '/images/projects/optimized/home-interior/03.webp',
    ],
    beforeImage: '',
    afterImage: '',
    brands: [],
    isPlaceholder: false,
  },
  {
    id: 'modular-kitchen-project',
    name: 'Contemporary Island Modular Kitchen',
    location: 'Salem Region, Tamil Nadu',
    category: 'Modular Kitchens',
    description:
      'Hand-built matte taupe and cream handleless modular kitchen featuring a stone island with integrated storage baskets, chimney extraction hood, and tall built-in appliance tower.',
    cover: '/images/projects/optimized/modular-kitchen/01.webp',
    images: [
      '/images/projects/optimized/modular-kitchen/01.webp',
      '/images/projects/optimized/modular-kitchen/02.webp',
      '/images/projects/optimized/modular-kitchen/03.webp',
      '/images/projects/optimized/modular-kitchen/04.webp',
    ],
    beforeImage: '',
    afterImage: '',
    brands: [],
    isPlaceholder: false,
  },
  {
    id: 'kitchen-appliance-project',
    name: 'Modular Kitchen & Appliance Integration',
    location: 'Salem Region, Tamil Nadu',
    category: 'Kitchen Appliances',
    description:
      'Custom modular kitchen installations incorporating built-in ovens, hobs, chimney extraction systems, undermount sinks, and backlit glass overhead storage.',
    cover: '/images/projects/optimized/kitchen-appliance/01.webp',
    images: [
      '/images/projects/optimized/kitchen-appliance/01.webp',
      '/images/projects/optimized/kitchen-appliance/02.webp',
      '/images/projects/optimized/kitchen-appliance/03.webp',
    ],
    beforeImage: '',
    afterImage: '',
    brands: [],
    isPlaceholder: false,
  },
  {
    id: 'wardrobe-installation-project',
    name: 'Custom Wardrobe & Corner Storage Systems',
    location: 'Salem Region, Tamil Nadu',
    category: 'Wardrobes and Home Interiors',
    description:
      'Floor-to-ceiling hinged and corner wardrobe systems finished with matte paneled profiles, high-gloss acrylic shutters, internal shelving bays, and warm wood interiors.',
    cover: '/images/projects/optimized/wardrobes/01.webp',
    images: [
      '/images/projects/optimized/wardrobes/01.webp',
      '/images/projects/optimized/wardrobes/02.webp',
      '/images/projects/optimized/wardrobes/03.webp',
      '/images/projects/optimized/wardrobes/04.webp',
      '/images/projects/optimized/wardrobes/05.webp',
    ],
    beforeImage: '',
    afterImage: '',
    brands: [],
    isPlaceholder: false,
  },
];

// Project categories for filtering
export const projectCategories = [
  'All',
  'Modular Kitchens',
  'Wardrobes and Home Interiors',
  'Kitchen Appliances',
];

// Official Kraft Homes Instagram Project Walkthrough Reels (@krafthomes_salem)
export const projectReels = [
  {
    id: 'reel-01',
    number: '01',
    label: 'Project Reel 01',
    caption: 'Interior & Kitchen Walkthrough Showcase',
    url: 'https://www.instagram.com/reel/DgunkzMp5pD/',
    poster: '/images/projects/optimized/modular-kitchen/02.webp',
    posterAlt: 'Kraft Homes Instagram Project Reel 01 preview frame',
  },
  {
    id: 'reel-02',
    number: '02',
    label: 'Project Reel 02',
    caption: 'Completed Space & Detailing Showcase',
    url: 'https://www.instagram.com/reel/DerGgOcEd-W/',
    poster: '/images/projects/optimized/kitchen-appliance/02.webp',
    posterAlt: 'Kraft Homes Instagram Project Reel 02 preview frame',
  },
];
