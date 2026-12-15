// Infrastructure, Showroom & Ongoing Site Work Data
// Real showroom displays use actual photographs from public/images/showroom/ (optimized to WebP; original JPGs preserved untouched).

export const showroomFacilities = [
  {
    id: 'showroom-flagship',
    facility: 'Display Showroom',
    title: 'Display Showroom & Kitchen Vignettes',
    subtitle: 'Full-Scale Kitchen & Cabinetry Displays',
    description:
      'Experience complete modular kitchen configurations, handleless drawers, overhead storage, built-in cooking ranges, and surface combinations in person at our Salem showroom.',
    specs: ['Modular Kitchen Displays', 'Built-In Cooking Units', 'Full-Scale Showroom Layout'],
    image: '/images/showroom/optimized/showroom-kitchen-vignettes.webp',
    isConceptual: false,
    badgeText: '',
    gridClass: 'md:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[340px] lg:min-h-0',
    locationTag: 'Kovai Bypass Road, Salem',
  },
  {
    id: 'appliance-display',
    facility: 'Display Showroom',
    title: 'Built-In Appliance Showcase',
    subtitle: 'Culinary & Extraction Displays',
    description:
      'Compare built-in ovens, microwaves, hobs, and architectural chimneys displayed live inside tailored showroom cabinetry.',
    specs: ['Built-In Ovens & Hobs', 'Extraction Systems', 'Live Showroom Display'],
    image: '/images/showroom/optimized/built-in-appliances.webp',
    isConceptual: false,
    badgeText: '',
    gridClass: 'lg:row-span-1 min-h-[260px] lg:min-h-0',
    locationTag: 'Kovai Bypass Road, Salem',
  },
  {
    id: 'hardware-material-studio',
    facility: 'Display Showroom',
    title: 'Hardware & Surface Selection Zone',
    subtitle: 'Hands-On Tactile Comparison',
    description:
      'Explore soft-close drawer motion, pivot door mechanisms, stone countertops, textured fronts, and finish samples side by side with our consultants.',
    specs: ['Soft-Close Testing', 'Quartz & Surface Swatches', 'Consultation Desk'],
    image: '/images/showroom/optimized/surface-hardware.webp',
    isConceptual: false,
    badgeText: '',
    gridClass: 'lg:row-span-1 min-h-[260px] lg:min-h-0',
    locationTag: 'First Floor Studio, Salem',
  },
  {
    id: 'ongoing-site-work',
    facility: 'Ongoing Site Work',
    title: 'Ongoing Site Work',
    subtitle: 'Active Interior Execution & Coordination',
    description:
      'Explore our ongoing interior installations and project execution, where thoughtful design is brought to life through careful coordination, skilled craftsmanship and attention to detail.',
    specs: [
      'Active Project Execution',
      'On-Site Coordination',
      'Skilled Craftsmanship',
      'Modular Installation Progress',
      'Attention to Detail',
    ],
    image: '/images/showroom/ongoing-site-work.webp',
    isConceptual: true,
    badgeText: 'Work-in-Progress Preview',
    gridClass: 'lg:col-span-2 lg:row-span-1 min-h-[260px] lg:min-h-0',
    locationTag: 'Salem & Regional Sites',
  },
  
];
