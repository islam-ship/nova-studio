import { PricingTier, Project, ServiceItem } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_nova_studio_1797507060813.jpg';
export const ABOUT_CRAFT_IMAGE = '/src/assets/images/about_studio_craft_1797507062872.jpg';

export const WHATSAPP_NUMBER = '15550192834';
export const STUDIO_EMAIL = 'hello@novastudio.design';

export function buildWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ||
    'Hello NOVA STUDIO, I would like to discuss a custom website for my business.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PROJECTS: Project[] = [
  {
    id: 'atelier-noir',
    title: 'Atelier Noir',
    category: 'Restaurants',
    year: '2026',
    location: 'Copenhagen',
    summary:
      'Editorial tasting-menu flagship with instant table reservations and seasonal cellar storytelling.',
    challenge:
      'Relied on third-party booking portals that took 12% commissions and stripped away the restaurant atmosphere before guests arrived.',
    solution:
      'Designed an uncluttered dark-mode culinary showcase with an integrated two-step direct reservation flow and mobile-first tasting menu.',
    image: '/src/assets/images/project_restaurant_atelier_1797507061305.jpg',
    accentTone: 'from-neutral-900 to-neutral-800',
    metrics: [
      { value: '+142%', label: 'Direct table bookings in 4 months' },
      { value: '0.9s', label: 'Mobile first contentful paint' },
    ],
    deliverables: ['Custom Design System', 'Direct Table Booking', 'Seasonal Menu CMS', 'Local SEO'],
    mockupHeadline: 'Autumn Tasting, Seven Courses.',
    mockupSubline: 'Nordic coastal ingredients over open birchwood fire.',
    mockupAction: 'Reserve a Table',
    testimonial: {
      quote:
        'Within ninety days of launching, guests stopped calling to ask about seating and began booking directly through our site.',
      author: 'Henrik Lindqvist',
      role: 'Chef-Owner, Atelier Noir',
    },
  },
  {
    id: 'kuro-roastery',
    title: 'Kuro Roastery',
    category: 'Cafes',
    year: '2026',
    location: 'Kyoto & Portland',
    summary:
      'Minimalist specialty coffee bar experience paired with frictionless single-origin bag subscriptions.',
    challenge:
      'Neighborhood foot traffic loved the espresso bar, but online bean subscriptions lagged behind due to a clunky checkout.',
    solution:
      'Crafted a serene travertine-inspired storefront featuring roast flavor profiles, brew guides, and one-tap recurring bag delivery.',
    image: '/src/assets/images/project_cafe_kuro_1797507062566.jpg',
    accentTone: 'from-stone-800 to-neutral-900',
    metrics: [
      { value: '+88%', label: 'Recurring bean subscriptions in 90 days' },
      { value: '3.8x', label: 'Mobile checkout completion rate' },
    ],
    deliverables: ['Brand Direction', 'Subscription Storefront', 'Brew Guide Library', 'Apple Pay Flow'],
    mockupHeadline: 'Single Origin, Roasted Tuesdays.',
    mockupSubline: 'Washed Ethiopian & Kyoto pour-over lots delivered fresh.',
    mockupAction: 'Start Coffee Plan',
    testimonial: {
      quote:
        'Our online store now feels identical to stepping inside our cafe—calm, intentional, and effortless to order from.',
      author: 'Kenji Takahashi',
      role: 'Founder, Kuro Roastery',
    },
  },
  {
    id: 'forma-objects',
    title: 'Forma Objects',
    category: 'Online Stores',
    year: '2026',
    location: 'Zurich',
    summary:
      'Architectural lighting and stoneware e-commerce flagship built for tactile product storytelling.',
    challenge:
      'High-ticket architectural objects looked generic inside standard e-commerce templates, hurting brand margin and trust.',
    solution:
      'Engineered an editorial product stage with crisp spec sheets, finish selectors, and sub-second gallery transitions.',
    image: '/src/assets/images/project_ecommerce_forma_1797507061903.jpg',
    accentTone: 'from-zinc-900 to-neutral-950',
    metrics: [
      { value: '$310K', label: 'First-quarter direct store revenue' },
      { value: '42%', label: 'Repeat architectural buyer rate' },
    ],
    deliverables: ['E-Commerce Architecture', 'Custom Product Configurator', 'Editorial Photography Art Direction', 'Global Shipping'],
    mockupHeadline: 'Series 04 Anodized Task Lamp.',
    mockupSubline: 'Machined solid aluminum and warm 2700K optics.',
    mockupAction: 'Add to Bag — $420',
    testimonial: {
      quote:
        'Architects and private collectors treat our website like a physical showroom. Average order value rose 34% in the first quarter.',
      author: 'Claire Beaumont',
      role: 'Creative Director, Forma Objects',
    },
  },
  {
    id: 'elena-vance',
    title: 'Elena Vance',
    category: 'Personal Brands',
    year: '2025',
    location: 'London',
    summary:
      'Monochrome digital monograph and keynote booking platform for an independent principal architect.',
    challenge:
      'Scattered PDF portfolios and outdated press links made it difficult for cultural institutions to commission projects.',
    solution:
      'Consolidated fifteen years of architectural essays, built works, and speaking inquiries into a calm editorial platform.',
    image: '/src/assets/images/project_personal_brand_1797507062709.jpg',
    accentTone: 'from-neutral-950 to-zinc-800',
    metrics: [
      { value: '18', label: 'International keynotes booked in year one' },
      { value: '100', label: 'Lighthouse performance & SEO score' },
    ],
    deliverables: ['Editorial Monograph', 'Press & Essay Archive', 'Speaking Inquiry Flow', 'Custom Typography'],
    mockupHeadline: 'Quiet Concrete & Daylight.',
    mockupSubline: 'Selected civic commissions and essays, 2014–2026.',
    mockupAction: 'Explore Monograph',
    testimonial: {
      quote:
        'NOVA STUDIO stripped away everything unnecessary until only the architecture and thinking remained.',
      author: 'Elena Vance',
      role: 'Principal Architect, Vance Studio',
    },
  },
  {
    id: 'mercer-oak',
    title: 'Mercer & Oak',
    category: 'Local Businesses',
    year: '2025',
    location: 'New York',
    summary:
      'Private fitting scheduler and fabric archive for a neighborhood bespoke tailoring atelier.',
    challenge:
      'Walk-in clients struggled to understand lead times and book private consultations without endless back-and-forth emails.',
    solution:
      'Built a clean local-service flagship with transparent garment timelines, cloth lookbooks, and instant appointment booking.',
    accentTone: 'from-neutral-900 to-stone-900',
    metrics: [
      { value: '+165%', label: 'Private fitting bookings in 6 months' },
      { value: '-64%', label: 'Pre-consultation email back-and-forth' },
    ],
    deliverables: ['Appointment Booking', 'Fabric Lookbook', 'Google Maps Local SEO', 'Client Care Portal'],
    mockupHeadline: 'Made to Measure on Crosby Street.',
    mockupSubline: 'Italian woolens, hand-basted canvases, four-week turnaround.',
    mockupAction: 'Book Private Fitting',
    testimonial: {
      quote:
        'Clients arrive for their first fitting already knowing our fabrics, pricing, and craft. It transformed our studio calendar.',
      author: 'Marcus Sterling',
      role: 'Master Tailor, Mercer & Oak',
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01.',
    title: 'Hospitality & Dining Flagships',
    audience: 'Restaurants · Cafes · Bakeries',
    description:
      'Atmospheric websites that capture the scent, lighting, and hospitality of your space while turning first-time visitors into booked tables and loyal regulars.',
    outcomes: [
      'Direct commission-free reservation flows',
      'Mobile-first seasonal menus & allergen clarity',
      'Local search & Google Maps visibility optimization',
    ],
    featured: true,
  },
  {
    index: '02.',
    title: 'High-Conversion Online Stores',
    audience: 'Boutiques · Roasters · Product Brands',
    description:
      'Clean, fast digital storefronts engineered for high average order values, tactile product presentation, and zero checkout friction on mobile.',
    outcomes: [
      'Editorial product staging & variant selectors',
      'Sub-second page transitions & Apple Pay readiness',
      'Subscription and repeat-purchase architecture',
    ],
  },
  {
    index: '03.',
    title: 'Local Business & Studio Presence',
    audience: 'Clinics · Salons · Architecture · Trades',
    description:
      'Authoritative websites for neighborhood leaders who want their online reputation to match the precision of their in-person service.',
    outcomes: [
      'Instant appointment & quote request workflows',
      'Structured service pricing and trust proof',
      'WhatsApp and direct phone conversion bridges',
    ],
  },
  {
    index: '04.',
    title: 'Personal Brand Monographs',
    audience: 'Founders · Consultants · Authors · Creators',
    description:
      'Distinctive personal platforms that position your expertise clearly, house your best essays or case studies, and attract high-value inquiries.',
    outcomes: [
      'Minimalist editorial typography & layout craft',
      'Press kits, speaking inquiry routing, and newsletters',
      'Clean 100/100 technical SEO & Core Web Vitals',
    ],
    featured: true,
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'foundation',
    name: 'Foundation',
    price: '$2,800',
    timeline: '2–3 weeks',
    idealFor: 'Cafes, local businesses & personal brands',
    description:
      'A crisp, conversion-ready flagship website designed from scratch to establish immediate authority.',
    features: [
      'Up to 5 custom-crafted responsive pages',
      'Mobile-first layout with subtle motion polish',
      'Menu, portfolio, or service showcase architecture',
      'Contact form & WhatsApp direct integration',
      'Technical SEO metadata & analytics setup',
    ],
  },
  {
    id: 'signature',
    name: 'Signature Studio',
    price: '$5,400',
    timeline: '4 weeks',
    idealFor: 'Restaurants, growing hospitality & service leaders',
    description:
      'Our flagship custom build featuring bespoke product mockups, interactive booking flows, and editorial art direction.',
    features: [
      'Up to 10 bespoke pages & interactive case studies',
      'Direct table booking or appointment integration',
      'Easy-to-edit CMS for menus, projects, or articles',
      'Custom micro-animations & hardware showcase UI',
      'Speed optimization (95+ Core Web Vitals) & 30-day launch care',
    ],
    highlighted: true,
  },
  {
    id: 'commerce',
    name: 'Commerce Flagship',
    price: '$8,900',
    timeline: '5–6 weeks',
    idealFor: 'Online stores & multi-location hospitality brands',
    description:
      'Complete e-commerce or multi-venue digital platform engineered for measurable revenue and scale.',
    features: [
      'Full custom online store with cart & express checkout',
      'Subscription, variant, and digital gift card flows',
      'Custom copywriting polish & art direction guidance',
      'Schema.org rich snippets & conversion tracking',
      '60-day post-launch priority optimization support',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01.',
    title: 'Discovery & Positioning',
    duration: 'Days 1–4',
    summary:
      'We audit your business goals, customer friction points, and competitors to define a clear message and site architecture.',
  },
  {
    step: '02.',
    title: 'Visual Direction & Prototype',
    duration: 'Days 5–12',
    summary:
      'You review an interactive desktop and mobile prototype shaped around refined typography, spacing, and real copy—never filler.',
  },
  {
    step: '03.',
    title: 'Precision Engineering',
    duration: 'Days 13–22',
    summary:
      'We build lightweight, accessible code with smooth transitions, validated forms, WhatsApp routing, and structured SEO.',
  },
  {
    step: '04.',
    title: 'Launch & Measurable Care',
    duration: 'Days 23–28',
    summary:
      'Cross-device testing, domain deployment, search indexing, and a clear walkthrough so your team runs the site effortlessly.',
  },
];
