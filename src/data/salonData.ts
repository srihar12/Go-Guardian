import {
  GalleryItem,
  SalonOffer,
  SalonService,
  ServiceCategory,
  TeamMember,
  TestimonialItem,
  TimeSlotDefinition,
} from '../types/salon';

export const SALON_INFO = {
  name: 'Aurora Atelier',
  tagline: 'Botanical Beauty Parlour & Spa',
  phoneDisplay: '+91 93424 15588',
  whatsappNumber: '919342415588',
  email: 'concierge@auroraatelier.in',
  address: '42 Courtyard Pavilion, Khader Nawaz Khan Road, Nungambakkam, Chennai 600006',
  hours: [
    { days: 'Tuesday – Friday', time: '10:00 AM – 8:00 PM' },
    { days: 'Saturday – Sunday', time: '9:30 AM – 8:30 PM' },
    { days: 'Monday', time: 'Closed for Studio Reset' },
  ],
};

export const IMAGES = {
  heroSalon: '/src/assets/images/hero_salon_sanctuary_1795275728950.jpg',
  hairCare: '/src/assets/images/cat_hair_care_1795275731850.jpg',
  skinCare: '/src/assets/images/cat_skin_care_1795275732686.jpg',
  bodyCare: '/src/assets/images/cat_body_care_1795275732017.jpg',
  bridalMakeup: '/src/assets/images/cat_bridal_makeup_1795275731832.jpg',
  specialTreatments: '/src/assets/images/cat_special_treatments_1795275731857.jpg',
  hairTransform: '/src/assets/images/before_after_hair_1795275733529.jpg',
  stylistPortrait: '/src/assets/images/stylist_portrait_lead_1795275733957.jpg',
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: 'hair-care',
    name: 'Hair Care',
    tagline: 'Precision cuts, silk keratin, botanical spas & bespoke color',
    description:
      'From architectural haircuts and ammonia-free dimensional color to restorative keratin and hair botox rituals formulated for humidity resistance and lasting mirror shine.',
    bannerImage: IMAGES.hairCare,
    cardImage: IMAGES.hairCare,
    startingPrice: 1200,
    highlightNote: '9 signature treatments',
  },
  {
    slug: 'skin-care',
    name: 'Skin Care',
    tagline: 'Clinical-botanical facials, hydra-glow & barrier renewal',
    description:
      'Calm, results-driven facial therapies combining gentle hydro-dermabrasion, cold-pressed botanicals, and sculptural facial massage for luminous, balanced skin.',
    bannerImage: IMAGES.skinCare,
    cardImage: IMAGES.skinCare,
    startingPrice: 1400,
    highlightNote: '6 targeted facials',
  },
  {
    slug: 'body-care',
    name: 'Body Care',
    tagline: 'Warm linen massages, sugar polishing & gentle waxing',
    description:
      'Restorative full-body rituals designed to release muscular tension, refine skin texture with organic cane sugar and rose oils, and leave you deeply rested.',
    bannerImage: IMAGES.bodyCare,
    cardImage: IMAGES.bodyCare,
    startingPrice: 2000,
    highlightNote: '4 spa body rituals',
  },
  {
    slug: 'bridal-makeup',
    name: 'Bridal & Makeup',
    tagline: 'Luminous skin-first bridal artistry & pre-bridal rituals',
    description:
      'Timeless, breathable complexion work tailored for natural daylight and evening flash photography, paired with custom hair styling and saree or lehenga draping.',
    bannerImage: IMAGES.bridalMakeup,
    cardImage: IMAGES.bridalMakeup,
    startingPrice: 6500,
    highlightNote: '3 bespoke artistry suites',
  },
  {
    slug: 'special-treatments',
    name: 'Special Treatments',
    tagline: 'Japanese-inspired steam head spas & lymphatic rituals',
    description:
      'Signature multi-sensory studio experiences pairing warm herbal mist scalp therapy, rose quartz lymphatic drainage, and couture hair adornment.',
    bannerImage: IMAGES.specialTreatments,
    cardImage: IMAGES.specialTreatments,
    startingPrice: 3500,
    highlightNote: '3 signature rituals',
  },
];

export const SALON_SERVICES: SalonService[] = [
  // ================= HAIR CARE =================
  {
    id: 'svc-haircut',
    slug: 'precision-haircut-styling',
    categorySlug: 'hair-care',
    name: 'Signature Haircut & Blowout',
    shortDescription:
      'Tailored face-framing cut with aromatic scalp wash and velvety salon blowout.',
    fullDescription:
      'Begins with a thorough texture and lifestyle consultation to design layers and proportions that grow out gracefully. Includes a relaxing chamomile shampoo ritual, lightweight moisture mask, precision wet-and-dry cutting, and a signature bouncy blowout.',
    price: 1200,
    advanceAmount: 300,
    durationMinutes: 60,
    durationLabel: '60 mins',
    heroImage: IMAGES.hairCare,
    galleryImages: [IMAGES.hairCare, IMAGES.hairTransform, IMAGES.heroSalon],
    benefits: [
      'Custom silhouette mapped to your jawline and natural wave pattern',
      'Weightless movement that styles effortlessly between salon visits',
      'Clean split-end removal without sacrificing healthy length',
      'Includes soothing 10-minute lavender scalp massage',
    ],
    suitableFor: [
      'All hair textures including straight, wavy, and soft curls',
      'Guests seeking a fresh, low-maintenance everyday shape',
      'First-time visitors looking for an expert hair diagnosis',
    ],
    procedureSteps: [
      {
        step: '01',
        title: 'Texture & Proportion Consultation',
        detail: 'Your stylist assesses hair density, crown growth, and daily styling habits.',
      },
      {
        step: '02',
        title: 'Botanical Wash & Scalp Massage',
        detail: 'Sulfate-free cleanse at our reclining basin with warm steam towel compression.',
      },
      {
        step: '03',
        title: 'Precision Sculpting Cut',
        detail: 'Section-by-section cutting followed by dry detailing for seamless fall.',
      },
      {
        step: '04',
        title: 'Silk Blowout Finish',
        detail: 'Heat-protected round-brush blowout sealed with lightweight camellia mist.',
      },
    ],
    beforeAfter: {
      title: 'Structural Layering & Volume Restoration',
      beforeLabel: 'Before: Heavy, uneven ends lacking natural movement',
      afterLabel: 'After: Airy curtain layers with luminous, smooth contour',
      beforeImage: IMAGES.hairCare,
      afterImage: IMAGES.hairTransform,
      outcomeSummary: 'Noticeably lighter silhouette with soft volume at the crown and glossy sealed ends.',
    },
    reviews: [
      {
        id: 'rev-hc-1',
        customerName: 'Meera Krishnan',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '12 Oct 2026',
        comment:
          'First haircut where my layers actually fall into place on their own without 30 minutes of styling.',
        verifiedTreatment: 'Signature Haircut & Blowout',
      },
      {
        id: 'rev-hc-2',
        customerName: 'Ananya Deshmukh',
        avatar: IMAGES.bridalMakeup,
        rating: 5,
        date: '28 Sep 2026',
        comment: 'The wash basin massage alone felt like a mini spa. Super attentive stylist.',
        verifiedTreatment: 'Signature Haircut & Blowout',
      },
    ],
    faqs: [
      {
        question: 'Does the appointment include hair wash and blow-dry?',
        answer: 'Yes, every Signature Haircut includes a clarifying botanical wash, conditioning mask, and full salon blowout.',
      },
      {
        question: 'How often should I schedule a maintenance trim?',
        answer: 'Every 8 to 10 weeks keeps ends crisp and prevents upward splitting.',
      },
      {
        question: 'Can I request dry cutting for curly hair?',
        answer: 'Yes. Let us know in your booking notes and we will allocate our curl specialist.',
      },
    ],
    featured: true,
  },
  {
    id: 'svc-hair-spa',
    slug: 'botanical-hair-spa',
    categorySlug: 'hair-care',
    name: 'Botanical Deep Nourish Hair Spa',
    shortDescription:
      'Intensive moringa, argan & keratin mask infused via warm micro-mist steam.',
    fullDescription:
      'Designed to rescue parched, sun-stressed, or heat-fatigued strands. Our warm botanical emulsion penetrates deep into the cortex under gentle nano-mist steam while acupressure massage relieves tension across the neck and temples.',
    price: 1800,
    advanceAmount: 450,
    durationMinutes: 75,
    durationLabel: '75 mins',
    heroImage: IMAGES.specialTreatments,
    galleryImages: [IMAGES.specialTreatments, IMAGES.hairCare, IMAGES.hairTransform],
    benefits: [
      'Replenishes lost moisture and improves strand elasticity immediately',
      'Reduces surface frizz and static by smoothing raised cuticles',
      'Calms dry scalp tightness with rosemary and oat extracts',
      'Leaves hair soft and weightless without greasy residue',
    ],
    suitableFor: [
      'Dry, brittle, or color-treated hair needing deep hydration',
      'Frequent heat-tool users and swimmers',
      'Anyone seeking stress relief alongside visible hair softness',
    ],
    procedureSteps: [
      {
        step: '01',
        title: 'Gentle Exfoliating Cleanse',
        detail: 'Removes mineral buildup and styling residue to prepare the hair shaft.',
      },
      {
        step: '02',
        title: 'Warm Botanical Cream Infusion',
        detail: 'Freshly blended argan, shea, and silk amino cream brushed strand by strand.',
      },
      {
        step: '03',
        title: 'Micro-Mist Steam & Acupressure',
        detail: '20 minutes of calibrated warm mist paired with slow shoulder and scalp massage.',
      },
      {
        step: '04',
        title: 'Cool Seal & Smooth Dry',
        detail: 'Cool rinse locks in moisture, finished with a gentle paddle-brush blow dry.',
      },
    ],
    beforeAfter: {
      title: 'Moisture & Elasticity Recovery',
      beforeLabel: 'Before: Dehydrated mid-lengths with dull finish',
      afterLabel: 'After: Supple, reflective strands with silky bounce',
      beforeImage: IMAGES.specialTreatments,
      afterImage: IMAGES.hairCare,
      outcomeSummary: 'Up to 3 weeks of enhanced softness and easier detangling from one ritual.',
    },
    reviews: [
      {
        id: 'rev-hs-1',
        customerName: 'Priya Nair',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '04 Nov 2026',
        comment: 'My bleached ends felt straw-like before coming in; after one session they felt like silk again.',
        verifiedTreatment: 'Botanical Deep Nourish Hair Spa',
      },
    ],
    faqs: [
      {
        question: 'Is this safe right after hair coloring?',
        answer: 'Yes! Wait 48 hours post-color and this ritual actually helps lock pigment inside the cuticle.',
      },
      {
        question: 'Will it flatten fine hair?',
        answer: 'No, we customize cream richness based on strand thickness so fine hair stays airy.',
      },
      {
        question: 'How long do the effects last?',
        answer: 'Typically 2 to 3 weeks depending on washing frequency and sulfate-free home care.',
      },
    ],
  },
  {
    id: 'svc-keratin',
    slug: 'keratin-silk-infusion',
    categorySlug: 'hair-care',
    name: 'Keratin Silk Smoothing Treatment',
    shortDescription:
      'Formaldehyde-free amino keratin infusion for 4 months of frizz-free, glass-like smoothness.',
    fullDescription:
      'Our flagship Keratin Silk Smoothing Treatment rebuilds porous cuticles using bio-identical plant keratin and silk peptides. Unlike harsh chemical relaxers, our formaldehyde-free formula preserves natural body while eliminating up to 90% of humidity-induced frizz and halving daily blow-dry time.',
    price: 4800,
    advanceAmount: 1200,
    durationMinutes: 150,
    durationLabel: '150 mins',
    heroImage: IMAGES.hairTransform,
    galleryImages: [IMAGES.hairTransform, IMAGES.hairCare, IMAGES.specialTreatments],
    benefits: [
      'Eliminates stubborn frizz and flyaways even in coastal humidity',
      'Formaldehyde-free, fume-free botanical keratin complex',
      'Cuts daily styling and blow-dry time by more than 50%',
      'Delivers luminous mirror shine for 14 to 18 weeks',
    ],
    suitableFor: [
      'Frizzy, unruly, wavy, or porous hair types',
      'Chemically colored or highlighted hair seeking cuticle sealing',
      'Busy professionals wanting effortless sleek hair every morning',
    ],
    procedureSteps: [
      {
        step: '01',
        title: 'Clarifying Prep Wash',
        detail: 'pH-balanced detox shampoo gently opens hair cuticles for maximum absorption.',
      },
      {
        step: '02',
        title: 'Precision Keratin Application',
        detail: 'Micro-sectioning application of our warm amino-keratin silk serum.',
      },
      {
        step: '03',
        title: '45-Minute Processing Veil',
        detail: 'Controlled dwell time allows proteins to bond evenly along damaged fibers.',
      },
      {
        step: '04',
        title: 'Thermal Ceramic Sealing',
        detail: 'Low-heat titanium passes lock the keratin matrix into a glassy cuticle shield.',
      },
      {
        step: '05',
        title: 'Post-Seal Hydration Mist',
        detail: 'Final pH-balancing rinse and silky tension blowout.',
      },
    ],
    beforeAfter: {
      title: 'Frizz Control & Mirror Cuticle Seal',
      beforeLabel: 'Before: Coarse, humid-reactive frizz and uneven texture',
      afterLabel: 'After: Sleek, mirror-gloss lengths with natural movement',
      beforeImage: IMAGES.hairCare,
      afterImage: IMAGES.hairTransform,
      outcomeSummary: '16 weeks of effortless humidity protection with zero harsh chemical odor.',
    },
    reviews: [
      {
        id: 'rev-ker-1',
        customerName: 'Shruti Raghavan',
        avatar: IMAGES.bridalMakeup,
        rating: 5,
        date: '19 Oct 2026',
        comment:
          'Zero stinging eyes or strong smell. My hair stayed sleek right through the monsoon rains.',
        verifiedTreatment: 'Keratin Silk Smoothing Treatment',
      },
      {
        id: 'rev-ker-2',
        customerName: 'Kavya Subramanian',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '02 Oct 2026',
        comment:
          'Worth every rupee. My morning routine dropped from 40 minutes of straightening to a 5-minute dry.',
        verifiedTreatment: 'Keratin Silk Smoothing Treatment',
      },
    ],
    faqs: [
      {
        question: 'When can I wash my hair after the Keratin Treatment?',
        answer: 'With our updated silk-bond formula, you can wash your hair after just 24 hours.',
      },
      {
        question: 'Will it make my hair pin-straight and flat?',
        answer: 'No, it relaxes frizz and softens tight bends while preserving healthy volume.',
      },
      {
        question: 'Can I color my hair before or after?',
        answer: 'We recommend coloring 1 week prior, or 2 weeks after your Keratin Silk treatment.',
      },
    ],
    featured: true,
  },
  {
    id: 'svc-hair-botox',
    slug: 'hair-botox-repair',
    categorySlug: 'hair-care',
    name: 'Intense Hair Botox Revival',
    shortDescription:
      'Deep collagen, caviar peptide & hyaluronic fiber-filling therapy for damaged hair.',
    fullDescription:
      'Think of Hair Botox as a restorative facial for fatigued hair fibers. Packed with hydrolyzed collagen, panthenol, and hyaluronic acid, it fills microscopic cracks in bleached or heat-compromised strands—restoring plumpness, bounce, and softness without altering your natural curl pattern.',
    price: 5200,
    advanceAmount: 1300,
    durationMinutes: 150,
    durationLabel: '150 mins',
    heroImage: IMAGES.hairCare,
    galleryImages: [IMAGES.hairCare, IMAGES.hairTransform, IMAGES.specialTreatments],
    benefits: [
      'Fills split and frayed hair cuticles from root to tip',
      '100% chemical-free deep protein & lipid reconstruction',
      'Restores youthful bounce without flattening natural curls',
      'Protects against breakage during brushing and heat styling',
    ],
    suitableFor: [
      'Bleached, balayaged, or heat-damaged hair strands',
      'Fine or thinning hair needing fuller fiber density',
      'Clients wanting repair and softness without permanent straightening',
    ],
    procedureSteps: [
      {
        step: '01',
        title: 'Micellar Detox Wash',
        detail: 'Gently lifts mineral deposits so active peptides reach the cortex.',
      },
      {
        step: '02',
        title: 'Collagen & Hyaluronic Infusion',
        detail: 'Warm fiber-plumping elixir massaged into every section.',
      },
      {
        step: '03',
        title: 'Infrared Thermal Cap',
        detail: '35 minutes under gentle warmth to expand and fill weakened cuticles.',
      },
      {
        step: '04',
        title: 'Sealing Blowout',
        detail: 'Gentle tension blow-dry leaves hair airy, thick, and radiant.',
      },
    ],
    beforeAfter: {
      title: 'Cortex Fiber Plumping',
      beforeLabel: 'Before: Snapping, porous ends from repeated coloring',
      afterLabel: 'After: Resilient, glossy strands with fuller density',
      beforeImage: IMAGES.specialTreatments,
      afterImage: IMAGES.hairCare,
      outcomeSummary: 'Visible reduction in breakage from the very first brush-through.',
    },
    reviews: [
      {
        id: 'rev-hb-1',
        customerName: 'Nandini Rao',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '11 Nov 2026',
        comment: 'My highlighted hair finally stopped snapping when I tie it up. Feels thick and healthy.',
        verifiedTreatment: 'Intense Hair Botox Revival',
      },
    ],
    faqs: [
      {
        question: 'How is Hair Botox different from Keratin?',
        answer: 'Keratin focuses on long-term frizz smoothing and sleekness; Hair Botox focuses on deep structural repair and hydration while keeping natural texture.',
      },
      {
        question: 'How long does it last?',
        answer: 'Results last 10 to 14 weeks with sulfate-free shampoo.',
      },
      {
        question: 'Is it safe during pregnancy?',
        answer: 'Yes, our botanical collagen formula contains zero formaldehyde or harsh aldehydes.',
      },
    ],
  },
  {
    id: 'svc-smoothening',
    slug: 'silk-smoothening',
    categorySlug: 'hair-care',
    name: 'Silk Gloss Smoothening',
    shortDescription:
      'Long-lasting texture refinement for uniformly smooth, flowing hair.',
    fullDescription:
      'A gentle texture-refining service engineered for thick, coarse, or multi-textured hair. Balances cuticle alignment for effortlessly straight-leaning lengths that still retain soft movement at the tips.',
    price: 4500,
    advanceAmount: 1125,
    durationMinutes: 180,
    durationLabel: '180 mins',
    heroImage: IMAGES.hairTransform,
    galleryImages: [IMAGES.hairTransform, IMAGES.hairCare],
    benefits: [
      'Delivers consistent sleekness from roots to ends for 5–6 months',
      'Infused with silk proteins to prevent post-service dryness',
      'Dramatically simplifies blow-drying and daily detangling',
      'Customizable tip finish—naturally tucked or softly rounded',
    ],
    suitableFor: [
      'Virgin or minimally colored coarse, wavy, or voluminous hair',
      'Clients seeking long-term wash-and-go sleekness',
    ],
    procedureSteps: [
      { step: '01', title: 'Strand Elasticity Test', detail: 'Determines exact processing strength for healthy hair.' },
      { step: '02', title: 'Silk Emulsion Application', detail: 'Even coating avoiding the sensitive scalp zone.' },
      { step: '03', title: 'Controlled Iron Alignment', detail: 'Fine-section ceramic smoothing.' },
      { step: '04', title: 'Neutralizing Botanical Lock', detail: 'Stabilizes bonds and restores pH balance.' },
    ],
    beforeAfter: {
      title: 'Uniform Cuticle Alignment',
      beforeLabel: 'Before: Thick, puffy crown and uneven wave pattern',
      afterLabel: 'After: Sleek, fluid drape with supple ends',
      beforeImage: IMAGES.hairCare,
      afterImage: IMAGES.hairTransform,
      outcomeSummary: 'Maintains effortless polish for up to 6 months.',
    },
    reviews: [
      {
        id: 'rev-sm-1',
        customerName: 'Divya Menon',
        avatar: IMAGES.bridalMakeup,
        rating: 5,
        date: '25 Oct 2026',
        comment: 'Looks completely natural—not stiff at all, and my ends stayed soft.',
        verifiedTreatment: 'Silk Gloss Smoothening',
      },
    ],
    faqs: [
      {
        question: 'Can I do this on bleached hair?',
        answer: 'For heavily bleached hair we recommend Hair Botox or Keratin instead to preserve strand integrity.',
      },
      {
        question: 'When are root touch-ups needed?',
        answer: 'Usually every 5 to 6 months as new natural growth emerges.',
      },
      {
        question: 'Are hair washes included afterwards?',
        answer: 'You receive a complimentary 72-hour follow-up spa wash and trim check.',
      },
    ],
  },
  {
    id: 'svc-straightening',
    slug: 'sleek-straightening',
    categorySlug: 'hair-care',
    name: 'Thermal Sleek Straightening',
    shortDescription:
      'Precision pin-straight thermal reconditioning with protective ceramide serum.',
    fullDescription:
      'For guests who love crisp, ultra-sleek linear styling that stays straight regardless of monsoon humidity or workouts. Paired with ceramide lipid protection at every pass to preserve shine and prevent brittle ends.',
    price: 5000,
    advanceAmount: 1250,
    durationMinutes: 180,
    durationLabel: '180 mins',
    heroImage: IMAGES.hairTransform,
    galleryImages: [IMAGES.hairTransform, IMAGES.hairCare],
    benefits: [
      'Maximum straightness and glassy reflectivity',
      'Ceramide barrier shields hair during thermal setting',
      'Zero daily flat-ironing required for up to 6 months',
      'Includes complimentary post-treatment conditioning wash',
    ],
    suitableFor: [
      'Curly, dense, or resistant natural textures seeking sleek straight hair',
      'Virgin hair without prior heavy lightening',
    ],
    procedureSteps: [
      { step: '01', title: 'Diagnostic Assessment', detail: 'Assesses curl density and natural moisture reserves.' },
      { step: '02', title: 'Reconditioning Creme', detail: 'Gently relaxes disulfide bonds under close timing.' },
      { step: '03', title: 'Micro-Pass Thermal Press', detail: 'Precision temperature-controlled straightening.' },
      { step: '04', title: 'Ceramide Neutralizer', detail: 'Locks the sleek linear structure permanently on treated lengths.' },
    ],
    beforeAfter: {
      title: 'Linear Sleek Transformation',
      beforeLabel: 'Before: Tight spiral curls resistant to blow-drying',
      afterLabel: 'After: Glass-smooth pin-straight drape',
      beforeImage: IMAGES.hairCare,
      afterImage: IMAGES.hairTransform,
      outcomeSummary: 'Long-term linear smoothness with radiant salon gloss.',
    },
    reviews: [
      {
        id: 'rev-st-1',
        customerName: 'Roshni Verma',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '14 Oct 2026',
        comment: 'Even after gym sessions my hair air-dries completely sleek.',
        verifiedTreatment: 'Thermal Sleek Straightening',
      },
    ],
    faqs: [
      {
        question: 'Does it require special shampoo?',
        answer: 'Yes, gentle sulfate-free shampoo helps retain shine and softness.',
      },
      {
        question: 'How long is the appointment?',
        answer: 'Allow 3 hours depending on hair length and thickness.',
      },
      {
        question: 'Can I tie my hair immediately?',
        answer: 'Keep hair loose and dry for 48 hours to allow bonds to settle cleanly.',
      },
    ],
  },
  {
    id: 'svc-coloring',
    slug: 'luminous-hair-coloring',
    categorySlug: 'hair-care',
    name: 'Ammonia-Free Global Hair Coloring',
    shortDescription:
      'Rich, multi-dimensional single-process color enriched with olive & oat oils.',
    fullDescription:
      'Say goodbye to flat box dyes and harsh ammonia fumes. Our botanical oil-infused pigments deliver luminous, true-to-tone coverage from rich espresso and warm mocha to sunlit chestnut with 100% grey blending.',
    price: 3800,
    advanceAmount: 950,
    durationMinutes: 120,
    durationLabel: '120 mins',
    heroImage: IMAGES.hairCare,
    galleryImages: [IMAGES.hairCare, IMAGES.hairTransform],
    benefits: [
      'Ammonia-free & PPD-gentle formula keeps scalp comfortable',
      'Rich reflective tone with 100% seamless grey coverage',
      'Botanical oil delivery leaves hair softer after coloring',
      'Custom undertone matching to flatter your skin complexion',
    ],
    suitableFor: [
      'Clients seeking full grey coverage or rich tonal refresh',
      'Sensitive scalps looking for clean, low-odor color chemistry',
    ],
    procedureSteps: [
      { step: '01', title: 'Skin-Tone Shade Matching', detail: 'Swatch comparison under natural daylight.' },
      { step: '02', title: 'Barrier Scalp Oil', detail: 'Protects hairline and sensitive skin.' },
      { step: '03', title: 'Root-to-Tip Color Deposit', detail: 'Even saturation for consistent depth and luminosity.' },
      { step: '04', title: 'pH Color-Lock Wash & Blowout', detail: 'Seals pigment molecules inside the cuticle.' },
    ],
    beforeAfter: {
      title: 'Espresso Radiance & Grey Blending',
      beforeLabel: 'Before: Sun-faded brassy lengths and visible regrowth',
      afterLabel: 'After: Uniform velvety espresso richness',
      beforeImage: IMAGES.specialTreatments,
      afterImage: IMAGES.hairCare,
      outcomeSummary: 'Vibrant, fade-resistant tone with nourished shine.',
    },
    reviews: [
      {
        id: 'rev-col-1',
        customerName: 'Lakshmi Iyer',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '09 Nov 2026',
        comment: 'Zero scalp itchiness and the warm chestnut shade looks so natural in sunlight.',
        verifiedTreatment: 'Ammonia-Free Global Hair Coloring',
      },
    ],
    faqs: [
      {
        question: 'Does ammonia-free color cover stubborn grey hair?',
        answer: 'Yes, our oil-delivery system provides 100% opaque coverage even on resistant greys.',
      },
      {
        question: 'Will it stain my forehead?',
        answer: 'We apply a nourishing barrier balm along the hairline so skin stays spotless.',
      },
      {
        question: 'How soon do I need a root touch-up?',
        answer: 'Every 5 to 6 weeks for seamless regrowth maintenance.',
      },
    ],
  },
  {
    id: 'svc-highlights',
    slug: 'balayage-highlights',
    categorySlug: 'hair-care',
    name: 'Sun-Kissed Balayage & Highlights',
    shortDescription:
      'Hand-painted caramel, honey, or rosewood ribbons with bond-building protection.',
    fullDescription:
      'Bespoke freehand painting designed to grow out softly without harsh root lines. Every lift formula is fortified with disulfide bond-builders and finished with a custom gloss toner for velvety warmth or cool champagne dimension.',
    price: 5500,
    advanceAmount: 1375,
    durationMinutes: 165,
    durationLabel: '165 mins',
    heroImage: IMAGES.hairCare,
    galleryImages: [IMAGES.hairCare, IMAGES.hairTransform],
    benefits: [
      'Low-maintenance grow-out with zero harsh root stripe',
      'Bond-plex protection preserves hair strength during lightening',
      'Custom gloss toning prevents brassiness over time',
      'Adds instant depth, movement, and sunlit dimension',
    ],
    suitableFor: [
      'Dark or medium brunettes wanting subtle caramel or mocha ribbons',
      'Clients seeking effortless dimension that stays flattering for 4–6 months',
    ],
    procedureSteps: [
      { step: '01', title: 'Placement Mapping', detail: 'Plans brightness around cheekbones and natural parting.' },
      { step: '02', title: 'Hand-Painted Clay Lightener', detail: 'Bond-fortified sweeping strokes for seamless blends.' },
      { step: '03', title: 'Custom Gloss Toning', detail: 'Neutralizes warmth and infuses glassy shine.' },
      { step: '04', title: 'Silk Mask & Wave Styling', detail: 'Showcases multi-tonal movement.' },
    ],
    beforeAfter: {
      title: 'Caramel Dimension Blend',
      beforeLabel: 'Before: Flat single-tone brunette',
      afterLabel: 'After: Multi-dimensional sunlit ribbons',
      beforeImage: IMAGES.hairTransform,
      afterImage: IMAGES.hairCare,
      outcomeSummary: 'Seamless lived-in brightness with supple strand health.',
    },
    reviews: [
      {
        id: 'rev-bal-1',
        customerName: 'Sana Merchant',
        avatar: IMAGES.bridalMakeup,
        rating: 5,
        date: '21 Oct 2026',
        comment: 'Four months later my balayage still looks intentional and never turned brassy.',
        verifiedTreatment: 'Sun-Kissed Balayage & Highlights',
      },
    ],
    faqs: [
      {
        question: 'Is bond protection included in the price?',
        answer: 'Yes, bond-building protection and custom gloss toning are both included.',
      },
      {
        question: 'Will it damage dark Indian hair?',
        answer: 'We lift slowly with bond-plex protection to keep cuticles intact and glossy.',
      },
      {
        question: 'How often do I need a gloss refresh?',
        answer: 'A quick 30-minute gloss toner every 10–12 weeks keeps tones fresh.',
      },
    ],
  },
  {
    id: 'svc-dandruff',
    slug: 'scalp-dandruff-therapy',
    categorySlug: 'hair-care',
    name: 'Clarifying Dandruff & Scalp Therapy',
    shortDescription:
      'Micro-camera scalp diagnosis, tea-tree exfoliation & soothing probiotic serum.',
    fullDescription:
      'Targets flaking, itchiness, and clogged follicles at the root. Using gentle salicylic botanical exfoliation, calming zinc-probiotic serums, and high-frequency oxygenation, this treatment restores scalp microbiome harmony in complete comfort.',
    price: 2100,
    advanceAmount: 525,
    durationMinutes: 60,
    durationLabel: '60 mins',
    heroImage: IMAGES.specialTreatments,
    galleryImages: [IMAGES.specialTreatments, IMAGES.hairCare],
    benefits: [
      'Clears stubborn buildup and flaking from the very first session',
      'Soothes redness and scalp irritation immediately',
      'Unclogs hair follicles to support healthier hair growth',
      'Includes scalp scope assessment before & after treatment',
    ],
    suitableFor: [
      'Dry or oily dandruff, itchy scalp, and product buildup',
      'Hair fall triggered by congested follicles',
    ],
    procedureSteps: [
      { step: '01', title: '200x Scalp Camera Check', detail: 'Pinpoints dry flaking vs. sebum buildup.' },
      { step: '02', title: 'Botanical Exfoliation', detail: 'Rosemary & willow-bark peel gently dissolves flakes.' },
      { step: '03', title: 'Cool Ozone Mist & Wash', detail: 'Purifies scalp without stripping natural lipids.' },
      { step: '04', title: 'Probiotic Tonic Infusion', detail: 'Restores microbiome balance with cooling massage.' },
    ],
    beforeAfter: {
      title: 'Follicle Clarification',
      beforeLabel: 'Before: Congested follicles with visible dry scaling',
      afterLabel: 'After: Clean, calm, hydrated scalp skin',
      beforeImage: IMAGES.specialTreatments,
      afterImage: IMAGES.hairCare,
      outcomeSummary: 'Noticeably lighter roots and itch-free comfort for weeks.',
    },
    reviews: [
      {
        id: 'rev-dan-1',
        customerName: 'Aarav & Sneha',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '16 Oct 2026',
        comment: 'Seeing the before/after scalp camera scan was eye-opening. Completely flake-free now.',
        verifiedTreatment: 'Clarifying Dandruff & Scalp Therapy',
      },
    ],
    faqs: [
      {
        question: 'How many sessions are recommended?',
        answer: 'Immediate relief in 1 session; a 3-session cadence spaced 2 weeks apart resolves chronic dandruff.',
      },
      {
        question: 'Is it safe for color-treated hair?',
        answer: 'Yes, the peel is concentrated on the scalp and uses color-safe cleansers.',
      },
      {
        question: 'Does it hurt or burn?',
        answer: 'No, it feels pleasantly cooling and deeply soothing.',
      },
    ],
  },

  // ================= SKIN CARE =================
  {
    id: 'svc-facial',
    slug: 'signature-organic-facial',
    categorySlug: 'skin-care',
    name: 'Signature Rose & Oat Facial',
    shortDescription:
      'Calming botanical facial with steamed compress, gentle extraction & lymphatic massage.',
    fullDescription:
      'Our quintessential restorative facial for stressed urban skin. Combines Damask rose hydrosol, colloidal oat enzymes, and unhurried European facial massage to decongest pores, calm redness, and restore natural dewy suppleness.',
    price: 2200,
    advanceAmount: 550,
    durationMinutes: 60,
    durationLabel: '60 mins',
    heroImage: IMAGES.skinCare,
    galleryImages: [IMAGES.skinCare, IMAGES.bodyCare, IMAGES.heroSalon],
    benefits: [
      'Calms sensitivity and redness while deeply hydrating',
      'Includes gentle ultrasonic pore decongestion',
      'Relieves jaw and brow tension via sculptural massage',
      'Zero downtime—walk out with an immediate fresh glow',
    ],
    suitableFor: [
      'Sensitive, combination, or fatigued skin',
      'Monthly skin maintenance and seasonal hydration',
    ],
    procedureSteps: [
      { step: '01', title: 'Double Botanical Cleanse', detail: 'Camellia oil and oat milk cleanse removes SPF and impurities.' },
      { step: '02', title: 'Warm Herbal Steam & Enzyme Peel', detail: 'Softens congestion without abrasive scrubbing.' },
      { step: '03', title: 'Sculptural Lymphatic Massage', detail: '20 minutes of upward lifting strokes with rosehip elixir.' },
      { step: '04', title: 'Chilled Rose Petal Mask', detail: 'Seals moisture and refines pore appearance.' },
    ],
    beforeAfter: {
      title: 'Barrier Calm & Dewy Radiance',
      beforeLabel: 'Before: Dehydrated, tight skin with dull surface tone',
      afterLabel: 'After: Plump, calm, rosy complexion',
      beforeImage: IMAGES.bodyCare,
      afterImage: IMAGES.skinCare,
      outcomeSummary: 'Balanced hydration and noticeably softer skin texture.',
    },
    reviews: [
      {
        id: 'rev-fac-1',
        customerName: 'Tara Natarajan',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '07 Nov 2026',
        comment: 'My rosacea-prone skin usually reacts to facials, but this left my face calm and glowing.',
        verifiedTreatment: 'Signature Rose & Oat Facial',
      },
    ],
    faqs: [
      {
        question: 'Will extractions leave red marks?',
        answer: 'We use gentle ultrasonic spatulas after herbal steam so there is zero harsh pinching or bruising.',
      },
      {
        question: 'Can I wear makeup right after?',
        answer: 'Your skin will glow naturally, though mineral makeup can be applied cleanly after 4 hours.',
      },
      {
        question: 'Is it pregnancy-safe?',
        answer: 'Yes, 100% free from retinoids and harsh synthetic fragrances.',
      },
    ],
    featured: true,
  },
  {
    id: 'svc-hydra-facial',
    slug: 'hydra-glow-facial',
    categorySlug: 'skin-care',
    name: 'Hydro-Dermabrasion Hydra Facial',
    shortDescription:
      '4-step vortex cleansing, gentle peel, painless extraction & hyaluronic infusion.',
    fullDescription:
      'A clinical-grade hydration treatment powered by vortex-fusion technology. Simultaneously exfoliates dead surface cells, vacuums stubborn blackheads painlessly, and floods skin with peptides, hyaluronic acid, and antioxidants for immediate glass-skin clarity.',
    price: 3800,
    advanceAmount: 950,
    durationMinutes: 75,
    durationLabel: '75 mins',
    heroImage: IMAGES.skinCare,
    galleryImages: [IMAGES.skinCare, IMAGES.heroSalon],
    benefits: [
      'Painless suction removes blackheads and T-zone congestion',
      'Instant visible glow—ideal 2–3 days before major events',
      'Plumps fine dehydration lines with triple-weight hyaluronic acid',
      'Zero peeling or post-treatment redness',
    ],
    suitableFor: [
      'Congested pores, dullness, uneven texture, and dehydrated skin',
      'Brides, grooms, and pre-event preparation',
    ],
    procedureSteps: [
      { step: '01', title: 'Vortex Hydro-Exfoliation', detail: 'Lactic and botanical serums sweep away dull surface cells.' },
      { step: '02', title: 'Salicylic Pore Suction', detail: 'Targeted spiral tip lifts sebum and blackheads painlessly.' },
      { step: '03', title: 'Peptide & Antioxidant Infusion', detail: 'Saturates fresh skin with niacinamide and hyaluronic boosters.' },
      { step: '04', title: 'Cryo-Globe & LED Finish', detail: 'Red LED calm light locks in luminosity.' },
    ],
    beforeAfter: {
      title: 'Pore Clarity & Glass-Skin Hydration',
      beforeLabel: 'Before: Congested T-zone and patchy dehydration',
      afterLabel: 'After: Refined pores and luminous mirror bounce',
      beforeImage: IMAGES.specialTreatments,
      afterImage: IMAGES.skinCare,
      outcomeSummary: 'Clearer pores and dewy hydration lasting 3–4 weeks.',
    },
    reviews: [
      {
        id: 'rev-hy-1',
        customerName: 'Rhea Kapoor',
        avatar: IMAGES.bridalMakeup,
        rating: 5,
        date: '15 Nov 2026',
        comment: 'Did this two days before my engagement shoot and my makeup glided on like butter.',
        verifiedTreatment: 'Hydro-Dermabrasion Hydra Facial',
      },
    ],
    faqs: [
      {
        question: 'How soon before an event should I book?',
        answer: '24 to 72 hours prior gives peak plumpness and radiance.',
      },
      {
        question: 'Is there any peeling afterwards?',
        answer: 'No peeling at all—skin looks hydrated and refreshed immediately.',
      },
      {
        question: 'How long does it take?',
        answer: '75 unhurried minutes including shoulder relaxation and LED therapy.',
      },
    ],
    featured: true,
  },
  {
    id: 'svc-cleanup',
    slug: 'deep-pore-cleanup',
    categorySlug: 'skin-care',
    name: 'Botanical Deep Pore Cleanup',
    shortDescription:
      'Express 45-minute detox cleanse, steam, gentle extraction & soothing clay mask.',
    fullDescription:
      'A crisp, effective mid-month skin refresh designed for busy schedules. Clears city pollution, sunscreen residue, and T-zone whiteheads while keeping your moisture barrier calm and balanced.',
    price: 1400,
    advanceAmount: 350,
    durationMinutes: 45,
    durationLabel: '45 mins',
    heroImage: IMAGES.skinCare,
    galleryImages: [IMAGES.skinCare, IMAGES.bodyCare],
    benefits: [
      'Quick 45-minute reset for congested noses and chins',
      'Kaolin and chamomile clay tightens pores without over-drying',
      'Prevents buildup-induced breakouts between full facials',
    ],
    suitableFor: [
      'Combination, oily, and city-commuter skin types',
      'Students and professionals seeking quick routine maintenance',
    ],
    procedureSteps: [
      { step: '01', title: 'Micellar Gel Cleanse', detail: 'Dissolves excess oil and urban grime.' },
      { step: '02', title: 'Warm Mist & Ultrasonic Clear', detail: 'Safely lifts blackheads and whiteheads.' },
      { step: '03', title: 'High-Frequency Antibacterial Pass', detail: 'Calms freshly cleared pores.' },
      { step: '04', title: 'French Pink Clay Mask & SPF', detail: 'Refines and protects before stepping out.' },
    ],
    beforeAfter: {
      title: 'T-Zone Detox',
      beforeLabel: 'Before: Oily sheen and visible nose blackheads',
      afterLabel: 'After: Matte-velvet clarity and smooth pores',
      beforeImage: IMAGES.bodyCare,
      afterImage: IMAGES.skinCare,
      outcomeSummary: 'Clean, breathable pores in under an hour.',
    },
    reviews: [
      {
        id: 'rev-cu-1',
        customerName: 'Niharika Sen',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '01 Nov 2026',
        comment: 'My go-to monthly cleanup. Gentle, hygienic, and never leaves my nose peeling.',
        verifiedTreatment: 'Botanical Deep Pore Cleanup',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between a Cleanup and a Facial?',
        answer: 'A Cleanup focuses on deep pore clearing in 45 minutes; a Facial adds extended sculptural massage and targeted treatment serums.',
      },
      {
        question: 'Can men book this service?',
        answer: 'Yes, all skincare treatments are customized for all genders.',
      },
      {
        question: 'How often should I get a cleanup?',
        answer: 'Every 3 to 4 weeks keeps pores clear.',
      },
    ],
  },
  {
    id: 'svc-acne',
    slug: 'clarifying-acne-treatment',
    categorySlug: 'skin-care',
    name: 'Calming Clarifying Acne Treatment',
    shortDescription:
      'Antibacterial blue LED therapy, mandelic peel & niacinamide soothing recovery.',
    fullDescription:
      'Formulated thoughtfully for active breakouts and post-blemish marks without aggressive scrubbing. Uses anti-inflammatory mandelic acid, gentle clinical extraction, blue LED light, and centella asiatica to calm flare-ups fast.',
    price: 2600,
    advanceAmount: 650,
    durationMinutes: 60,
    durationLabel: '60 mins',
    heroImage: IMAGES.skinCare,
    galleryImages: [IMAGES.skinCare, IMAGES.specialTreatments],
    benefits: [
      'Reduces active blemish inflammation within 24–48 hours',
      'Blue LED light neutralizes acne-causing bacteria gently',
      'Fades lingering red marks with mandelic and azelaic actives',
      'Avoids harsh physical scrubs that spread irritation',
    ],
    suitableFor: [
      'Acne-prone, hormonal breakout, and oily sensitive skin',
      'Post-blemish congestion and uneven tone',
    ],
    procedureSteps: [
      { step: '01', title: 'pH-Balanced Salicylic Wash', detail: 'Decongests without stripping lipid barrier.' },
      { step: '02', title: 'Gentle Mandelic Resurfacing', detail: 'Loosens dead cells inside clogged follicles.' },
      { step: '03', title: 'Blue LED & Centella Mask', detail: '20 minutes of calming antibacterial phototherapy.' },
      { step: '04', title: 'Oil-Free Niacinamide Barrier Seal', detail: 'Hydrates lightly without clogging pores.' },
    ],
    beforeAfter: {
      title: 'Blemish Calming & Redness Relief',
      beforeLabel: 'Before: Inflamed jawline breakouts and surface oil',
      afterLabel: 'After: Visibly calmer, flatter blemishes and balanced finish',
      beforeImage: IMAGES.specialTreatments,
      afterImage: IMAGES.skinCare,
      outcomeSummary: 'Clearer complexion with stronger skin barrier resilience.',
    },
    reviews: [
      {
        id: 'rev-ac-1',
        customerName: 'Ishita Bose',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '22 Oct 2026',
        comment: 'No painful squeezing—just science-backed calm skincare that actually settled my breakouts.',
        verifiedTreatment: 'Calming Clarifying Acne Treatment',
      },
    ],
    faqs: [
      {
        question: 'Should I pause prescription retinoids before coming?',
        answer: 'Yes, pause retinol or tretinoin 3 days prior to your appointment.',
      },
      {
        question: 'Will it make my acne purge?',
        answer: 'No, mandelic + LED focus on calming rather than irritating active skin.',
      },
      {
        question: 'Can teenagers book this?',
        answer: 'Yes, it is gentle and ideal for teen and adult hormonal skin.',
      },
    ],
  },
  {
    id: 'svc-brightening',
    slug: 'vitamin-c-brightening-facial',
    categorySlug: 'skin-care',
    name: 'Radiance Vitamin-C Brightening Facial',
    shortDescription:
      'Stabilized L-ascorbic acid, alpha arbutin & saffron glow therapy for uneven tone.',
    fullDescription:
      'Targets sun tan, dullness, and uneven pigmentation with a potent yet cushioned blend of stabilized Vitamin C, licorice root, and saffron hydrosol. Leaves skin luminous, even-toned, and deeply energized.',
    price: 3000,
    advanceAmount: 750,
    durationMinutes: 75,
    durationLabel: '75 mins',
    heroImage: IMAGES.skinCare,
    galleryImages: [IMAGES.skinCare, IMAGES.bridalMakeup],
    benefits: [
      'Visibly lifts dullness and post-holiday sun tan in one visit',
      'Targets hyperpigmentation with alpha arbutin & Vitamin C',
      'Boosts micro-circulation for an instant lit-from-within glow',
    ],
    suitableFor: [
      'Dull, sun-exposed, or unevenly pigmented complexions',
      'Pre-festive and pre-occasion skin brightening',
    ],
    procedureSteps: [
      { step: '01', title: 'Papaya Enzyme Polish', detail: 'Dissolves oxidized dull surface cells smoothly.' },
      { step: '02', title: 'Vitamin-C & Arbutin Serum', detail: 'Ultrasonic infusion drives antioxidants deeper.' },
      { step: '03', title: 'Saffron & Honey Lift Massage', detail: 'Awakens tired facial contours.' },
      { step: '04', title: 'Alginate Rubber Peel-Off Mask', detail: 'Locks in brightness and cools skin.' },
    ],
    beforeAfter: {
      title: 'Tan Removal & Tone Evenness',
      beforeLabel: 'Before: Sallow, sun-fatigued tone',
      afterLabel: 'After: Even, luminous radiant finish',
      beforeImage: IMAGES.bodyCare,
      afterImage: IMAGES.skinCare,
      outcomeSummary: 'Noticeable clarity boost from the first session.',
    },
    reviews: [
      {
        id: 'rev-br-1',
        customerName: 'Aishwarya Rao',
        avatar: IMAGES.bridalMakeup,
        rating: 5,
        date: '30 Oct 2026',
        comment: 'Removed my Goa beach tan without making my skin feel tight or bleached.',
        verifiedTreatment: 'Radiance Vitamin-C Brightening Facial',
      },
    ],
    faqs: [
      {
        question: 'Does it contain bleaching agents?',
        answer: 'Never. We use safe botanical tyrosinase inhibitors and antioxidants only.',
      },
      {
        question: 'Do I need sunscreen afterwards?',
        answer: 'Yes, we apply broad-spectrum SPF 50 before you leave and advise daily use.',
      },
      {
        question: 'How many sessions for stubborn pigmentation?',
        answer: '3–4 monthly sessions deliver progressive fading.',
      },
    ],
  },
  {
    id: 'svc-anti-aging',
    slug: 'collagen-anti-aging-facial',
    categorySlug: 'skin-care',
    name: 'Sculptural Collagen Anti-Aging Facial',
    shortDescription:
      'Buccal & lymphatic lifting massage paired with copper peptides and marine collagen.',
    fullDescription:
      'An architectural facial experience that lifts and firms naturally. Combines slow myofascial sculpting massage across jawline and cheekbones with bio-fermented peptides and a warm collagen veil for firmer, smoother contours.',
    price: 3600,
    advanceAmount: 900,
    durationMinutes: 80,
    durationLabel: '80 mins',
    heroImage: IMAGES.skinCare,
    galleryImages: [IMAGES.skinCare, IMAGES.heroSalon],
    benefits: [
      'Visibly softens expression lines and lifts jawline puffiness',
      'Stimulates natural elastin and collagen synthesis',
      'Deeply hydrates mature or parched skin',
    ],
    suitableFor: [
      'Ages 30+ focused on preventative firming and radiance',
      'Dry, fatigued skin needing lifted cheekbones and contour',
    ],
    procedureSteps: [
      { step: '01', title: 'Lipid Cream Cleanse', detail: 'Preserves delicate mature skin lipids.' },
      { step: '02', title: 'Gentle PHA Micro-Resurface', detail: 'Smooths fine crepey texture without irritation.' },
      { step: '03', title: '30-Min Sculptural Face & Neck Lift', detail: 'Deep tissue release along temples and jaw.' },
      { step: '04', title: 'Collagen Sheet & Red LED', detail: 'Plumps and seals peptide actives.' },
    ],
    beforeAfter: {
      title: 'Contour Lift & Fine-Line Plumping',
      beforeLabel: 'Before: Under-eye fatigue and softened jawline',
      afterLabel: 'After: Lifted cheekbones and smooth hydration',
      beforeImage: IMAGES.specialTreatments,
      afterImage: IMAGES.skinCare,
      outcomeSummary: 'Refreshed, sculpted expression with supple firmness.',
    },
    reviews: [
      {
        id: 'rev-aa-1',
        customerName: 'Vasudha Murthy',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '05 Nov 2026',
        comment: 'The sculpting massage alone made my cheekbones look lifted for a whole week.',
        verifiedTreatment: 'Sculptural Collagen Anti-Aging Facial',
      },
    ],
    faqs: [
      {
        question: 'Is this safe if I have dermal fillers or Botox?',
        answer: 'Yes—just wait 2 weeks post-injectables before scheduling facial sculpting.',
      },
      {
        question: 'Is neck and décolleté included?',
        answer: 'Yes, full neck and upper shoulder work are integral to the lifting protocol.',
      },
      {
        question: 'How often should I book it?',
        answer: 'Every 4 weeks builds cumulative muscle tone and hydration.',
      },
    ],
  },

  // ================= BODY CARE =================
  {
    id: 'svc-body-spa',
    slug: 'aromatic-body-spa',
    categorySlug: 'body-care',
    name: 'Warm Linen & Aromatherapy Body Spa',
    shortDescription:
      'Full-body exfoliation, mineral mud wrap & warm lavender-bergamot oil ritual.',
    fullDescription:
      'Step away from city noise into a candlelit private suite. This 90-minute body renewal begins with dry silk-glove brushing, followed by a warm rose-kaolin wrap and slow rhythmic aromatherapy massage in heated organic linen.',
    price: 3400,
    advanceAmount: 850,
    durationMinutes: 90,
    durationLabel: '90 mins',
    heroImage: IMAGES.bodyCare,
    galleryImages: [IMAGES.bodyCare, IMAGES.heroSalon],
    benefits: [
      'Deep nervous-system relaxation and better sleep quality',
      'Sweeps away dry winter skin and stimulates lymphatic flow',
      'Leaves skin nourished with cold-pressed sweet almond and lavender oil',
    ],
    suitableFor: [
      'Anyone experiencing burnout, stiffness, or dry skin',
      'Self-care weekends and pre-bridal unwinding',
    ],
    procedureSteps: [
      { step: '01', title: 'Essential Oil Selection', detail: 'Choose calming lavender, energizing bergamot, or grounding sandalwood.' },
      { step: '02', title: 'Dry Brushing & Mineral Wrap', detail: 'Detoxifies and softens skin inside heated linen.' },
      { step: '03', title: 'Warm Aromatic Full-Body Massage', detail: '60 minutes of flowing strokes.' },
      { step: '04', title: 'Herbal Tea & Rest', detail: 'Served warm chamomile infusion post-ritual.' },
    ],
    beforeAfter: {
      title: 'Full-Body Satin Renewal',
      beforeLabel: 'Before: Tense shoulders and flaky dry skin',
      afterLabel: 'After: Supple, luminous skin and deep calm',
      beforeImage: IMAGES.specialTreatments,
      afterImage: IMAGES.bodyCare,
      outcomeSummary: 'Total physical decompression and velvet-soft skin.',
    },
    reviews: [
      {
        id: 'rev-bs-1',
        customerName: 'Shalini Menon',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '18 Oct 2026',
        comment: 'The private suite smells like warm sandalwood and fresh linen. Pure bliss.',
        verifiedTreatment: 'Warm Linen & Aromatherapy Body Spa',
      },
    ],
    faqs: [
      {
        question: 'Are private shower suites provided?',
        answer: 'Yes, every body spa room has an en-suite rain shower and organic bath amenities.',
      },
      {
        question: 'Can I customize pressure intensity?',
        answer: 'Yes, your therapist checks in on pressure from light to firm throughout.',
      },
      {
        question: 'Do I need to bring anything?',
        answer: 'Disposable spa garments, robes, and slippers are all provided.',
      },
    ],
    featured: true,
  },
  {
    id: 'svc-massage',
    slug: 'deep-tissue-relaxation-massage',
    categorySlug: 'body-care',
    name: 'Swedish & Deep Relaxation Massage',
    shortDescription:
      'Targeted neck, back & full-body muscle release with warm basalt stones.',
    fullDescription:
      'Designed to melt away desk posture stiffness and muscular knots. Combines long Swedish effleurage strokes with warm river basalt stones along the spine and shoulders for profound physical relief.',
    price: 2800,
    advanceAmount: 700,
    durationMinutes: 60,
    durationLabel: '60 mins',
    heroImage: IMAGES.bodyCare,
    galleryImages: [IMAGES.bodyCare, IMAGES.heroSalon],
    benefits: [
      'Releases chronic neck, upper-back, and lower-lumbar tension',
      'Heated basalt stones warm stiff fascia safely',
      'Improves circulation and post-workout muscle recovery',
    ],
    suitableFor: [
      'Desk professionals, runners, and frequent travelers',
      'Guests wanting dedicated muscular relief',
    ],
    procedureSteps: [
      { step: '01', title: 'Tension Mapping', detail: 'Identifies priority knots across shoulders, calves, or lower back.' },
      { step: '02', title: 'Warm Basalt Spine Placement', detail: 'Pre-warms tight dorsal muscles.' },
      { step: '03', title: 'Myofascial Release Massage', detail: 'Slow, deliberate pressure using warm argan-eucalyptus oil.' },
      { step: '04', title: 'Scalp & Foot Reflex Finish', detail: 'Grounds the nervous system.' },
    ],
    beforeAfter: {
      title: 'Postural Tension Release',
      beforeLabel: 'Before: Tight trapezius knots and heavy fatigue',
      afterLabel: 'After: Restored shoulder mobility and ease',
      beforeImage: IMAGES.specialTreatments,
      afterImage: IMAGES.bodyCare,
      outcomeSummary: 'Immediate lightness across neck and back.',
    },
    reviews: [
      {
        id: 'rev-msg-1',
        customerName: 'Ritika Joshi',
        avatar: IMAGES.bridalMakeup,
        rating: 5,
        date: '03 Nov 2026',
        comment: 'The warm basalt stones on my upper back dissolved a week-long migraine knot.',
        verifiedTreatment: 'Swedish & Deep Relaxation Massage',
      },
    ],
    faqs: [
      {
        question: 'Can I request medium instead of deep pressure?',
        answer: 'Absolutely, pressure is tailored to your comfort level.',
      },
      {
        question: 'Are female therapists available?',
        answer: 'Yes, all body treatments are performed by certified female spa therapists.',
      },
      {
        question: 'Is oil washed off afterwards?',
        answer: 'Warm towel compression removes excess oil, or you may use our suite rain shower.',
      },
    ],
  },
  {
    id: 'svc-body-polishing',
    slug: 'ivory-sugar-body-polishing',
    categorySlug: 'body-care',
    name: 'Ivory Rose & Sugar Body Polishing',
    shortDescription:
      'Fine cane sugar, Damask rose & shea butter full-body buff for satin luminosity.',
    fullDescription:
      'A decadent skin-refining polish that buffs away dullness, strawberry-skin bumps, and uneven tan lines. Fine organic sugar crystals melt on contact into rich shea and rosehip butter, leaving every inch glowing and velvety.',
    price: 3200,
    advanceAmount: 800,
    durationMinutes: 75,
    durationLabel: '75 mins',
    heroImage: IMAGES.bodyCare,
    galleryImages: [IMAGES.bodyCare, IMAGES.bridalMakeup],
    benefits: [
      'Buffs rough elbows, knees, back, and arms to satin smoothness',
      'Helps prevent ingrown hairs and uneven texture',
      'Leaves skin subtly scented with natural Damask rose',
    ],
    suitableFor: [
      'Brides-to-be, festive occasions, and dry uneven skin',
      'Post-vacation sun-tan smoothing',
    ],
    procedureSteps: [
      { step: '01', title: 'Warm Steam Prep', detail: 'Softens outer keratin layer gently.' },
      { step: '02', title: 'Rose-Sugar Exfoliation', detail: 'Circular polishing across arms, back, and legs.' },
      { step: '03', title: 'Warm Milk & Honey Rinse', detail: 'Leaves a moisturizing lipid veil.' },
      { step: '04', title: 'Whipped Shea Butter Seal', detail: 'Locks in glass-like body sheen.' },
    ],
    beforeAfter: {
      title: 'Satin Skin Polish',
      beforeLabel: 'Before: Patchy dryness and rough arm texture',
      afterLabel: 'After: Even, luminous, touchably soft finish',
      beforeImage: IMAGES.specialTreatments,
      afterImage: IMAGES.bodyCare,
      outcomeSummary: 'Instant glow ideal before sleeveless or bridal wear.',
    },
    reviews: [
      {
        id: 'rev-bp-1',
        customerName: 'Meghna Reddy',
        avatar: IMAGES.bridalMakeup,
        rating: 5,
        date: '27 Oct 2026',
        comment: 'Did this before my sangeet—my arms and back glowed effortlessly in photos.',
        verifiedTreatment: 'Ivory Rose & Sugar Body Polishing',
      },
    ],
    faqs: [
      {
        question: 'Should I wax before or after Body Polishing?',
        answer: 'Waxing 24–48 hours prior to body polishing is ideal, or polish 2 days before waxing.',
      },
      {
        question: 'Are plastic microbeads used?',
        answer: 'Never. Only biodegradable organic cane sugar and almond meal.',
      },
      {
        question: 'Is it safe for sensitive skin?',
        answer: 'Yes, sugar granules dissolve gently into warm oil without scratching.',
      },
    ],
  },
  {
    id: 'svc-waxing',
    slug: 'gentle-ricotta-waxing',
    categorySlug: 'body-care',
    name: 'Gentle Botanical Full Body Waxing',
    shortDescription:
      'Low-temperature Italian liposoluble & stripless cream wax with azulene soothe.',
    fullDescription:
      'Redefining waxing into a calm, hygienic ritual. We use single-use wooden spatulas, low-temperature Italian botanical cream wax enriched with chamomile, and post-wax azulene lotion to prevent bumps and redness.',
    price: 2000,
    advanceAmount: 500,
    durationMinutes: 60,
    durationLabel: '60 mins',
    heroImage: IMAGES.bodyCare,
    galleryImages: [IMAGES.bodyCare, IMAGES.heroSalon],
    benefits: [
      'Low melting temperature eliminates risk of heat burns',
      'Grips fine hair cleanly with minimal skin tug',
      'Strict zero double-dipping disposable hygiene protocol',
    ],
    suitableFor: [
      'Sensitive skin prone to redness or razor bumps',
      'Full arms, full legs, underarms, and delicate areas',
    ],
    procedureSteps: [
      { step: '01', title: 'Pre-Wax Botanical Prep', detail: 'Purifies and cushions skin with light chamomile powder.' },
      { step: '02', title: 'Low-Heat Cream Wax Application', detail: 'Single-use spatulas only for complete hygiene.' },
      { step: '03', title: 'Cool Azulene Oil Cleanse', detail: 'Removes every trace of residue gently.' },
      { step: '04', title: 'Aloe & Tea Tree Calm Balm', detail: 'Reduces redness within minutes.' },
    ],
    beforeAfter: {
      title: 'Smooth, Calm Skin Finish',
      beforeLabel: 'Before: Coarse regrowth and razor irritation',
      afterLabel: 'After: Silky, calm, bump-free skin',
      beforeImage: IMAGES.specialTreatments,
      afterImage: IMAGES.bodyCare,
      outcomeSummary: 'Up to 4 weeks of smooth, softer regrowth.',
    },
    reviews: [
      {
        id: 'rev-wx-1',
        customerName: 'Pooja Srinivasan',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '10 Nov 2026',
        comment: 'Immaculately clean room and barely felt any sting compared to regular salons.',
        verifiedTreatment: 'Gentle Botanical Full Body Waxing',
      },
    ],
    faqs: [
      {
        question: 'Do you reuse wax or double-dip spatulas?',
        answer: 'Never. Every stroke uses a fresh disposable wooden spatula and sealed wax cartridges.',
      },
      {
        question: 'What hair length is best?',
        answer: 'About 4–5 mm (roughly 2 weeks post-shave) gives the cleanest lift.',
      },
      {
        question: 'Can I request stripless hard wax for sensitive zones?',
        answer: 'Yes, stripless azulene hard wax is used automatically on delicate areas.',
      },
    ],
  },

  // ================= BRIDAL & MAKEUP =================
  {
    id: 'svc-bridal-couture',
    slug: 'signature-bridal-makeup',
    categorySlug: 'bridal-makeup',
    name: 'Signature Couture Bridal Makeup & Draping',
    shortDescription:
      'Bespoke skin-like HD/airbrush bridal look, couture hair styling & saree/lehenga draping.',
    fullDescription:
      'Crafted around your skin tone, bridal attire, and lighting. We focus on luminous, creaseless complexion work that looks timeless both in person and in 4K photography—paired with traditional or modern floral hair artistry, false lashes, and precision pinning.',
    price: 18000,
    advanceAmount: 4500,
    durationMinutes: 180,
    durationLabel: '180 mins',
    heroImage: IMAGES.bridalMakeup,
    galleryImages: [IMAGES.bridalMakeup, IMAGES.heroSalon, IMAGES.hairCare],
    benefits: [
      'Sweat-resistant, tear-proof finish lasting 14+ hours',
      'Zero grey cast or flashback in flash photography',
      'Includes luxury skin prep, false lashes, hair styling & draping',
      'Dedicated private bridal suite with refreshments for your family',
    ],
    suitableFor: [
      'Muhurtham, Nikah, Christian, and Reception brides',
      'Brides seeking refined, radiant elegance over heavy cakey layers',
    ],
    procedureSteps: [
      { step: '01', title: 'Cryo-Hydration Skin Prep', detail: 'Massage and barrier serum ensure seamless foundation melt.' },
      { step: '02', title: 'Custom Complexion & Soft Sculpt', detail: 'Airbrush or HD layers tailored to undertone.' },
      { step: '03', title: 'Couture Hair & Floral Setting', detail: 'Chignon, braided jadai, or Hollywood waves.' },
      { step: '04', title: 'Saree / Dupatta Architectural Draping', detail: 'Neat, comfortable pleats pinned securely.' },
    ],
    beforeAfter: {
      title: 'Timeless Bridal Luminosity',
      beforeLabel: 'Before: Bare morning prep skin',
      afterLabel: 'After: Radiant, lit-from-within bridal elegance',
      beforeImage: IMAGES.skinCare,
      afterImage: IMAGES.bridalMakeup,
      outcomeSummary: 'Effortlessly polished from ceremony vows through late-night reception.',
    },
    reviews: [
      {
        id: 'rev-br-m1',
        customerName: 'Harini Krishnan',
        avatar: IMAGES.bridalMakeup,
        rating: 5,
        date: '06 Nov 2026',
        comment:
          'I still looked like myself—just rested and luminous. My Kanjeevaram pleats stayed crisp all day.',
        verifiedTreatment: 'Signature Couture Bridal Makeup & Draping',
      },
    ],
    faqs: [
      {
        question: 'Is a bridal makeup trial available?',
        answer: 'Yes, trials can be scheduled separately 3–6 weeks before your wedding date.',
      },
      {
        question: 'Do you travel to wedding venues?',
        answer: 'Yes, on-location venue bookings are available across Chennai; studio suite is included here.',
      },
      {
        question: 'Are hair extensions and fresh flowers arranged?',
        answer: 'Fresh jasmine/baby’s breath setting is included; real-hair extensions are available on request.',
      },
    ],
    featured: true,
  },
  {
    id: 'svc-party-makeup',
    slug: 'hd-party-occasion-makeup',
    categorySlug: 'bridal-makeup',
    name: 'Luminous HD Occasion Makeup',
    shortDescription:
      'Soft-glam HD makeup, blowout or soft updo & outfit pinning for weddings & galas.',
    fullDescription:
      'Designed for bridesmaids, mothers of the bride, engagement guests, and milestone celebrations. Features glowing skin-first coverage, soft rosewood or bronze eyes, and polished hair styling.',
    price: 6500,
    advanceAmount: 1625,
    durationMinutes: 90,
    durationLabel: '90 mins',
    heroImage: IMAGES.bridalMakeup,
    galleryImages: [IMAGES.bridalMakeup, IMAGES.hairCare],
    benefits: [
      'Long-wear HD products stay fresh for 10+ hours',
      'Includes hair blowout, soft waves, or classic bun',
      'Complementary saree or dupatta pinning included',
    ],
    suitableFor: [
      'Bridesmaids, engagements, sangeet nights & milestone dinners',
      'Guests wanting camera-ready polish in 90 minutes',
    ],
    procedureSteps: [
      { step: '01', title: 'Quick Hydration Boost', detail: 'Preps under-eyes and smile lines.' },
      { step: '02', title: 'Breathable HD Base & Eyes', detail: 'Tailored to your outfit palette.' },
      { step: '03', title: 'Polished Hair Styling', detail: 'Sleek blowout, waves, or bun.' },
      { step: '04', title: 'Finishing Mist & Drape Pinning', detail: 'Ready for the celebration.' },
    ],
    beforeAfter: {
      title: 'Soft-Glam Event Polish',
      beforeLabel: 'Before: Natural everyday face',
      afterLabel: 'After: Elevated satin glow with soft rosewood tones',
      beforeImage: IMAGES.skinCare,
      afterImage: IMAGES.bridalMakeup,
      outcomeSummary: 'Photo-ready radiance without feeling heavy.',
    },
    reviews: [
      {
        id: 'rev-pm-1',
        customerName: 'Nitya Balaji',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '29 Oct 2026',
        comment: 'Got compliments all evening at my sister’s sangeet—zero creasing even after dancing.',
        verifiedTreatment: 'Luminous HD Occasion Makeup',
      },
    ],
    faqs: [
      {
        question: 'Can groups of bridesmaids book together?',
        answer: 'Yes! Mention group size in your booking notes or contact us on WhatsApp for coordinated slots.',
      },
      {
        question: 'Are lashes included?',
        answer: 'Natural individual or wispy strip lashes are included.',
      },
      {
        question: 'Can I bring reference photos?',
        answer: 'Definitely—we love reviewing outfit and mood references with you.',
      },
    ],
  },
  {
    id: 'svc-pre-bridal',
    slug: 'pre-bridal-radiance-ritual',
    categorySlug: 'bridal-makeup',
    name: '3-Session Pre-Bridal Radiance Ritual',
    shortDescription:
      'Curated countdown combining Hydra Facial, Body Polishing, Hair Spa & Waxing.',
    fullDescription:
      'A calm, well-paced countdown package spread across your wedding month so skin, hair, and body glow seamlessly by wedding week without last-minute rush or irritation.',
    price: 12500,
    advanceAmount: 3125,
    durationMinutes: 120,
    durationLabel: '120 mins / visit',
    heroImage: IMAGES.bridalMakeup,
    galleryImages: [IMAGES.bridalMakeup, IMAGES.bodyCare, IMAGES.skinCare],
    benefits: [
      'Staggered timeline prevents last-minute skin sensitivity',
      'Combines Hydro-Dermabrasion, Sugar Body Polish & Hair Spa',
      'Includes full gentle waxing, brow sculpting & mani-pedi prep',
    ],
    suitableFor: [
      'Brides within 3–6 weeks of their wedding date',
      'Anyone seeking an all-in-one head-to-toe glow plan',
    ],
    procedureSteps: [
      { step: '01', title: 'Visit 1: Detox & Hair Spa', detail: 'Deep pore facial + botanical hair nourishment.' },
      { step: '02', title: 'Visit 2: Body Polish & Waxing', detail: 'Gentle full-body waxing + rose sugar polishing.' },
      { step: '03', title: 'Visit 3: Hydra Glow & Brows', detail: 'Final glass-skin Hydra Facial 3 days before ceremony.' },
    ],
    beforeAfter: {
      title: 'Head-to-Toe Bridal Prep',
      beforeLabel: 'Before: Wedding-planning fatigue and dullness',
      afterLabel: 'After: Rested, luminous skin and glossy hair',
      beforeImage: IMAGES.bodyCare,
      afterImage: IMAGES.bridalMakeup,
      outcomeSummary: 'Calm, confident bridal readiness.',
    },
    reviews: [
      {
        id: 'rev-pb-1',
        customerName: 'Keerthana S.',
        avatar: IMAGES.bridalMakeup,
        rating: 5,
        date: '19 Oct 2026',
        comment: 'Having all 3 pre-bridal visits planned for me saved so much wedding stress.',
        verifiedTreatment: '3-Session Pre-Bridal Radiance Ritual',
      },
    ],
    faqs: [
      {
        question: 'When do I schedule Visits 2 and 3?',
        answer: 'Your first appointment secures Visit 1, and our concierge maps Visits 2 & 3 around your wedding calendar.',
      },
      {
        question: 'Can I swap a service inside the ritual?',
        answer: 'Yes, gentle swaps (such as Sensitive Facial instead of Hydra) are gladly accommodated.',
      },
      {
        question: 'Is the advance payment valid for the whole package?',
        answer: 'Yes, the single advance locks in your full 3-visit package price.',
      },
    ],
  },

  // ================= SPECIAL TREATMENTS =================
  {
    id: 'svc-head-spa',
    slug: 'japanese-head-spa-ritual',
    categorySlug: 'special-treatments',
    name: 'Botanical Steam Head Spa Ritual',
    shortDescription:
      'Warm waterfall halo rinse, herbal scalp detox, neck release & silk blowout.',
    fullDescription:
      'Inspired by Japanese head-spa sanctuaries, this viral-loved quiet ritual pairs rhythmic warm waterfall rinsing across the hairline with aromatic rosemary oil therapy, gentle lymphatic face drainage, and warm mist infusion.',
    price: 3500,
    advanceAmount: 875,
    durationMinutes: 75,
    durationLabel: '75 mins',
    heroImage: IMAGES.specialTreatments,
    galleryImages: [IMAGES.specialTreatments, IMAGES.heroSalon, IMAGES.hairCare],
    benefits: [
      'Deeply melts mental fatigue, headaches & screen strain',
      'Thoroughly detoxifies follicles for fuller root volume',
      'Includes warm herbal waterfall crown therapy & blowout',
    ],
    suitableFor: [
      'High-stress schedules, migraine-prone guests & wellness lovers',
      'Anyone seeking healthier scalp circulation and hair bounce',
    ],
    procedureSteps: [
      { step: '01', title: 'Micro-Scope Scalp Check', detail: 'Assesses scalp hydration and pore clarity.' },
      { step: '02', title: 'Warm Rosemary Oil & Brush Therapy', detail: 'Loosens fascia tension across crown and temples.' },
      { step: '03', title: 'Waterfall Halo & Herbal Steam', detail: '25 minutes of warm continuous waterfall rinsing.' },
      { step: '04', title: 'Silk Hair Mask & Dry', detail: 'Leaves hair bouncy, fragrant, and weightless.' },
    ],
    beforeAfter: {
      title: 'Crown Vitality & Root Lift',
      beforeLabel: 'Before: Oily, flat roots and scalp tension',
      afterLabel: 'After: Airy root volume and pristine follicles',
      beforeImage: IMAGES.specialTreatments,
      afterImage: IMAGES.hairCare,
      outcomeSummary: 'Deep mental reset alongside visibly healthier hair roots.',
    },
    reviews: [
      {
        id: 'rev-jhs-1',
        customerName: 'Aditi Rao',
        avatar: IMAGES.stylistPortrait,
        rating: 5,
        date: '14 Nov 2026',
        comment: 'Best 75 minutes I have spent in Chennai. I literally drifted off to sleep under the warm waterfall.',
        verifiedTreatment: 'Botanical Steam Head Spa Ritual',
      },
    ],
    faqs: [
      {
        question: 'Is blow-drying included after the head spa?',
        answer: 'Yes, every session ends with a full gentle salon blow-dry.',
      },
      {
        question: 'Is it safe with keratin-treated hair?',
        answer: 'Yes, we use strictly sulfate-free and sodium-chloride-free cleansers.',
      },
      {
        question: 'Can I book this as a gift?',
        answer: 'Yes—just enter the recipient’s name in the booking notes.',
      },
    ],
    featured: true,
  },
  {
    id: 'svc-gua-sha',
    slug: 'glass-skin-gua-sha-therapy',
    categorySlug: 'special-treatments',
    name: 'Lymphatic Gua Sha & LED Therapy',
    shortDescription:
      'Rose quartz lymphatic sculpting, cryo-infusion & dual-wavelength LED glow.',
    fullDescription:
      'A holistic depuffing and brightening sanctuary session. Uses chilled rose quartz tools to sweep away morning puffiness, refine jawline definition, and boost serum absorption beneath restorative amber-red LED light.',
    price: 3900,
    advanceAmount: 975,
    durationMinutes: 75,
    durationLabel: '75 mins',
    heroImage: IMAGES.skinCare,
    galleryImages: [IMAGES.skinCare, IMAGES.specialTreatments],
    benefits: [
      'Immediately reduces under-eye and facial water retention',
      'Sharpens cheekbone and jawline contour naturally',
      'Dual LED calms inflammation and boosts glow',
    ],
    suitableFor: [
      'Puffy, stressed, or travel-fatigued faces before shoots or events',
      'Holistic beauty enthusiasts avoiding invasive procedures',
    ],
    procedureSteps: [
      { step: '01', title: 'Warm Towel & Cleanse', detail: 'Opens micro-circulation softly.' },
      { step: '02', title: 'Rose Quartz Gua Sha Sequence', detail: 'Neck-down drainage followed by cheek sculpting.' },
      { step: '03', title: 'Hyaluronic Cryo-Roller', detail: 'Tightens pores and cools skin.' },
      { step: '04', title: '20-Min Glow LED Canopy', detail: 'Locks in deep cellular radiance.' },
    ],
    beforeAfter: {
      title: 'Instant Depuff & Jawline Definition',
      beforeLabel: 'Before: Travel puffiness and dull tone',
      afterLabel: 'After: Sculpted, serene glass-skin luminosity',
      beforeImage: IMAGES.specialTreatments,
      afterImage: IMAGES.skinCare,
      outcomeSummary: 'Visibly refreshed facial contours with zero downtime.',
    },
    reviews: [
      {
        id: 'rev-gs-1',
        customerName: 'Maya Sundaram',
        avatar: IMAGES.bridalMakeup,
        rating: 5,
        date: '08 Nov 2026',
        comment: 'Walked in jet-lagged and puffy; walked out looking rested and sculpted.',
        verifiedTreatment: 'Lymphatic Gua Sha & LED Therapy',
      },
    ],
    faqs: [
      {
        question: 'Does Gua Sha leave marks on the face?',
        answer: 'No! Facial Gua Sha uses feather-light drainage pressure—never heavy bruising scraping.',
      },
      {
        question: 'Is LED safe for sensitive eyes?',
        answer: 'Yes, protective soothing eye pads are worn throughout the LED phase.',
      },
      {
        question: 'How long do the depuffing effects last?',
        answer: '3 to 5 days immediately, and longer with weekly home hydration.',
      },
    ],
  },
  {
    id: 'svc-couture-hair',
    slug: 'bridal-hair-extensions-styling',
    categorySlug: 'special-treatments',
    name: 'Couture Floral & Pearl Hair Styling',
    shortDescription:
      'Red-carpet updos, South Indian bridal jadai & pearl/botanical pin artistry.',
    fullDescription:
      'Dedicated architectural hair styling for weddings, receptions, and editorial shoots. Whether you envision a soft romantic chignon dotted with pearls or a classic braided floral jadai, our hair artists craft balanced silhouettes that hold securely all night.',
    price: 4200,
    advanceAmount: 1050,
    durationMinutes: 90,
    durationLabel: '90 mins',
    heroImage: IMAGES.bridalMakeup,
    galleryImages: [IMAGES.bridalMakeup, IMAGES.hairCare],
    benefits: [
      'Secure pin engineering that never tugs or gives headaches',
      'Fresh botanical blooms & pearl hairpins included',
      'Heat-protected prep preserves natural hair shine',
    ],
    suitableFor: [
      'Brides, receptions, sangeet & festive celebrations',
      'Short-to-long hair needing seamless extension blending',
    ],
    procedureSteps: [
      { step: '01', title: 'Prep Blowout & Wave Set', detail: 'Builds airy foundation grip.' },
      { step: '02', title: 'Silhouette Sculpting', detail: 'Low chignon, textured waves, or traditional braid.' },
      { step: '03', title: 'Floral & Pearl Placement', detail: 'Balanced, camera-ready adornment.' },
      { step: '04', title: 'Humidity Mist Lock', detail: 'Flexible hold without crunchy stiffness.' },
    ],
    beforeAfter: {
      title: 'Romantic Pearl Chignon',
      beforeLabel: 'Before: Loose natural blowout',
      afterLabel: 'After: Sculpted low bun adorned with freshwater pearls',
      beforeImage: IMAGES.hairCare,
      afterImage: IMAGES.bridalMakeup,
      outcomeSummary: 'Effortless grace from every camera angle.',
    },
    reviews: [
      {
        id: 'rev-ch-1',
        customerName: 'Lavanya K.',
        avatar: IMAGES.bridalMakeup,
        rating: 5,
        date: '20 Oct 2026',
        comment: 'The pearl chignon stayed flawless through 5 hours of outdoor reception wind.',
        verifiedTreatment: 'Couture Floral & Pearl Hair Styling',
      },
    ],
    faqs: [
      {
        question: 'Should I wash my hair the morning of styling?',
        answer: 'Yes—freshly washed and dried hair with zero heavy oil gives the best volume and hold.',
      },
      {
        question: 'Are freshwater pearl pins included?',
        answer: 'Faux-pearl accent pins and fresh seasonal florals are included.',
      },
      {
        question: 'Can you blend clip-in extensions I bring?',
        answer: 'Yes, bring your extensions and we will curl and conceal the tracks seamlessly.',
      },
    ],
  },
];

export const SALON_OFFERS: SalonOffer[] = [
  {
    id: 'offer-keratin-glow',
    title: 'Autumn Silk & Shine Duo',
    offerType: 'Combo Package',
    description:
      'Book our signature Keratin Silk Smoothing Treatment and enjoy a complimentary Signature Haircut & Camellia Blowout finish.',
    includedServiceSlug: 'keratin-silk-infusion',
    includedServiceName: 'Keratin Silk Smoothing + Haircut',
    originalPrice: 6000,
    discountedPrice: 4800,
    discountLabel: 'Save ₹1,200 · 20% Off',
    expiryDate: '30 Nov 2026',
    image: IMAGES.hairTransform,
  },
  {
    id: 'offer-hydra-radiance',
    title: 'Festive Glass-Skin Ritual',
    offerType: 'Seasonal Offer',
    description:
      'Hydro-Dermabrasion Hydra Facial paired with chilled Rose Quartz Lymphatic Drainage for instant luminous clarity.',
    includedServiceSlug: 'hydra-glow-facial',
    includedServiceName: 'Hydra Glow Facial Ritual',
    originalPrice: 4600,
    discountedPrice: 3450,
    discountLabel: 'Save ₹1,150 · 25% Off',
    expiryDate: '15 Dec 2026',
    image: IMAGES.skinCare,
  },
  {
    id: 'offer-weekday-spa',
    title: 'Midweek Sanctuary Escape',
    offerType: 'Special Discount',
    description:
      'Unwind Tuesday through Thursday with our 90-minute Warm Linen & Aromatherapy Body Spa at a special studio rate.',
    includedServiceSlug: 'aromatic-body-spa',
    includedServiceName: 'Warm Linen & Aromatherapy Body Spa',
    originalPrice: 3400,
    discountedPrice: 2720,
    discountLabel: 'Save ₹680 · 20% Off',
    expiryDate: '20 Dec 2026',
    image: IMAGES.bodyCare,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    customerName: 'Shruti Raghavan',
    city: 'Boat Club Road, Chennai',
    avatar: IMAGES.bridalMakeup,
    rating: 5,
    serviceReceived: 'Keratin Silk Smoothing Treatment',
    quote:
      'Aurora Atelier feels more like an architectural sanctuary than a busy parlour. My keratin treatment had zero harsh fumes and kept my hair mirror-smooth all season.',
    visitDate: 'October 2026',
  },
  {
    id: 'test-2',
    customerName: 'Rhea Kapoor',
    city: 'Adyar, Chennai',
    avatar: IMAGES.stylistPortrait,
    rating: 5,
    serviceReceived: 'Hydro-Dermabrasion Hydra Facial',
    quote:
      'The aesthetician took time to explain my skin barrier before starting. Two days later at my engagement shoot, my skin had the calmest, healthiest glow.',
    visitDate: 'November 2026',
  },
  {
    id: 'test-3',
    customerName: 'Harini Krishnan',
    city: 'Poes Garden, Chennai',
    avatar: IMAGES.hairCare,
    rating: 5,
    serviceReceived: 'Signature Couture Bridal Makeup',
    quote:
      'I wanted to look like myself on my wedding morning—not masked under heavy layers. The team delivered luminous skin and effortless Kanjeevaram draping.',
    visitDate: 'November 2026',
  },
  {
    id: 'test-4',
    customerName: 'Aditi Rao',
    city: 'Nungambakkam, Chennai',
    avatar: IMAGES.skinCare,
    rating: 5,
    serviceReceived: 'Botanical Steam Head Spa Ritual',
    quote:
      'The 3-guest-per-slot policy keeps the studio wonderfully peaceful. The warm herbal waterfall head spa melted weeks of work tension in one afternoon.',
    visitDate: 'November 2026',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Mirror-Gloss Keratin Silk Finish',
    category: 'Hair Transformations',
    image: IMAGES.hairTransform,
    caption: 'Formaldehyde-free amino keratin seal with radiant, humidity-proof drape.',
    serviceSlug: 'keratin-silk-infusion',
  },
  {
    id: 'gal-2',
    title: 'Soft Curtain Layers & Espresso Gloss',
    category: 'Hair Transformations',
    image: IMAGES.hairCare,
    caption: 'Signature precision layering paired with ammonia-free botanical hair color.',
    serviceSlug: 'precision-haircut-styling',
  },
  {
    id: 'gal-3',
    title: 'Botanical Rose & Oat Barrier Facial',
    category: 'Facial Treatments',
    image: IMAGES.skinCare,
    caption: 'Calm sculptural massage and rose hydrosol hydration in our sunlit facial suite.',
    serviceSlug: 'signature-organic-facial',
  },
  {
    id: 'gal-4',
    title: 'Couture Bridal Luminosity & Pearl Chignon',
    category: 'Bridal Makeup',
    image: IMAGES.bridalMakeup,
    caption: 'Skin-first bridal artistry finished with rosewood lip tint and freshwater pearls.',
    serviceSlug: 'signature-bridal-makeup',
  },
  {
    id: 'gal-5',
    title: 'Travertine Reception & Garden Daylight',
    category: 'Salon Interior',
    image: IMAGES.heroSalon,
    caption: 'Our serene ivory travertine reception and linen-curtained lounge.',
  },
  {
    id: 'gal-6',
    title: 'Botanical Scalp Apothecary & Oils',
    category: 'Beauty Treatments',
    image: IMAGES.specialTreatments,
    caption: 'Freshly compounded rosemary, chamomile, and rose petal scalp infusions.',
    serviceSlug: 'japanese-head-spa-ritual',
  },
  {
    id: 'gal-7',
    title: 'Warm Basalt Stone & Linen Body Suite',
    category: 'Beauty Treatments',
    image: IMAGES.bodyCare,
    caption: 'Cold-pressed lavender-bergamot oils and smooth river stones for body rituals.',
    serviceSlug: 'aromatic-body-spa',
  },
  {
    id: 'gal-8',
    title: 'Master Artistry Consultation Corner',
    category: 'Salon Interior',
    image: IMAGES.stylistPortrait,
    caption: 'Personalised hair and skin diagnostics in quiet morning daylight.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Elena D’Souza',
    role: 'Founder & Creative Hair Director',
    experience: '14 Years Experience',
    specialty: 'Precision Cutting, Keratin & Dimensional Color',
    bio: 'Trained in London and Mumbai, Elena founded Aurora Atelier to replace loud, rushed salon floors with quiet architectural calm and ingredient transparency.',
    image: IMAGES.stylistPortrait,
  },
  {
    id: 'team-2',
    name: 'Dr. Kavitha Subramanian',
    role: 'Lead Dermal & Facial Aesthetician',
    experience: '11 Years Experience',
    specialty: 'Barrier Repair, Hydra Facial & Lymphatic Sculpting',
    bio: 'Blends clinical hydro-dermabrasion science with gentle botanical formulations tailored for Indian skin tones and humid coastal climates.',
    image: IMAGES.skinCare,
  },
  {
    id: 'team-3',
    name: 'Meenakshi Sundaram',
    role: 'Senior Bridal & Couture Makeup Artist',
    experience: '10 Years Experience',
    specialty: 'Skin-First Bridal Artistry & Floral Hair Architecture',
    bio: 'Renowned for breathable, luminous bridal looks that honor South Asian jewelry and heirloom silk textiles without heavy masking.',
    image: IMAGES.bridalMakeup,
  },
];

export const TIME_SLOTS: TimeSlotDefinition[] = [
  { id: '10:00-10:30', label: '10:00 – 10:30', period: 'Morning' },
  { id: '10:30-11:00', label: '10:30 – 11:00', period: 'Morning' },
  { id: '11:00-11:30', label: '11:00 – 11:30', period: 'Morning' },
  { id: '11:30-12:00', label: '11:30 – 12:00', period: 'Morning' },
  { id: '12:30-13:00', label: '12:30 – 13:00', period: 'Afternoon' },
  { id: '14:00-14:30', label: '14:00 – 14:30', period: 'Afternoon' },
  { id: '15:00-15:30', label: '15:00 – 15:30', period: 'Afternoon' },
  { id: '16:00-16:30', label: '16:00 – 16:30', period: 'Afternoon' },
  { id: '17:00-17:30', label: '17:00 – 17:30', period: 'Evening' },
  { id: '18:00-18:30', label: '18:00 – 18:30', period: 'Evening' },
];
