/**
 * ============================================================================
 * RICH LOOK BEAUTY PARLOUR — SINGLE EDITABLE DATA SOURCE
 * ============================================================================
 * Edit ANY salon detail, service, price, package, team member, FAQ, review,
 * image path, or demo booking in this single file.
 *
 * Image Sourcing Notes:
 * - Images with `sampleImage: false` are real photos downloaded from
 *   Rich Look Beauty Parlour's official Google Maps listing.
 * - Images with `sampleImage: true` are sample service visuals sourced for
 *   services without a close-up photo on Google Maps. Replace them with your
 *   own salon photos anytime by updating the file in /public/images/.
 * ============================================================================
 */

export const SALON_DATA = {
  name: 'Rich Look Beauty Parlour',
  shortName: 'Rich Look',
  audienceBadge: 'Ladies Only · Hair · Skin · Makeup',
  neighborhoodShort: 'Jeedimetla, Hyderabad',
  tagline:
    'A calm, hygienic ladies-only sanctuary in Spring Fields Colony offering gentle eyebrow care, signature haircuts, relaxing facials, spa pedicures, and bridal readiness at thoughtful prices.',

  branding: {
    logoPath: '/images/rich-look-logo-01.jpg',
    logoAlt: 'Rich Look Beauty Saloon Ladies Only official dark botanical and gold emblem',
  },

  owner: {
    name: 'Susheela Muthyalu',
    role: 'Founder & Lead Beautician',
    note: 'Warmly known by long-time guests for attentive, patient care and genuine beauty products.',
  },

  contact: {
    address:
      'LA VILLAGE, opposite Narayana College, Spring Fields Colony, Jeedimetla, Hyderabad, Secunderabad, Telangana 500067',
    plusCode: 'GF5M+57 Hyderabad, Telangana',
    coordinates: {
      lat: 17.5079589,
      lng: 78.4831339,
    },
    landmarks: [
      'Opposite Narayana College',
      'LA Village, Spring Fields Colony',
      'Jeedimetla / Secunderabad Corridor (500067)',
    ],
    phoneDisplay: '079975 39384',
    phoneHref: 'tel:07997539384',
    whatsappHref: 'https://wa.me/917997539384',
    whatsappLabel: '079975 39384 · Verify WhatsApp #',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rich%20Look%20Beauty%20Parlour&query_place_id=ChIJ4Uwrn3qbyzsRUZ974IdSsMs',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=17.5079589,78.4831339&z=17&output=embed',
  },

  hours: {
    displayShort: '10:00 AM – 7:00 PM (Mon – Sun)',
    logoNote:
      'Google Maps lists 10:00 AM – 7:00 PM daily; official salon logo banner displays 10:30 – 7:30. Update preferred timing here.',
    schedule: [
      { day: 'Monday', time: '10:00 AM – 7:00 PM' },
      { day: 'Tuesday', time: '10:00 AM – 7:00 PM' },
      { day: 'Wednesday', time: '10:00 AM – 7:00 PM' },
      { day: 'Thursday', time: '10:00 AM – 7:00 PM' },
      { day: 'Friday', time: '10:00 AM – 7:00 PM' },
      { day: 'Saturday', time: '10:00 AM – 7:00 PM' },
      { day: 'Sunday', time: '10:00 AM – 7:00 PM' },
    ],
  },

  accessibility: {
    wheelchairAccessibleEntrance: false,
    entranceNote:
      'Google Maps notes the building entrance is not currently wheelchair-accessible (stepped building access). Please call 079975 39384 ahead if you need assistance.',
  },

  social: {
    instagramHandle: '@[your_instagram_handle]',
    instagramUrl: '#instagram-placeholder',
    facebookLabel: '[Add Facebook Page Link]',
    facebookUrl: '#facebook-placeholder',
  },

  rating: {
    score: '4.8',
    totalReviews: 163,
    breakdown: [
      { stars: 5, count: 151 },
      { stars: 4, count: 7 },
      { stars: 3, count: 0 },
      { stars: 2, count: 0 },
      { stars: 1, count: 5 },
    ],
    topTopics: [
      { label: 'Cleanliness & Hygiene', count: 9 },
      { label: 'Polite Staff', count: 7 },
      { label: 'Talented Beauticians', count: 6 },
      { label: 'Eyebrows & Shaping', count: 5 },
      { label: 'Customer Friendly', count: 4 },
      { label: 'Genuine Products', count: 2 },
      { label: 'Budget-Friendly', count: 2 },
      { label: 'Hair Spa', count: 2 },
    ],
  },

  /**
   * Service categories strictly matched to Rich Look Beauty Parlour's
   * Google Maps branding, service tags, and verified customer reviews.
   */
  serviceCategories: [
    'All',
    'Brows & Threading',
    'Hair Care',
    'Skin & Facials',
    'Waxing',
    'Nails & Pedicure',
    'Makeup & Bridal',
  ],

  services: [
    {
      id: 'eyebrow-threading',
      category: 'Brows & Threading',
      name: 'Precision Eyebrow Threading & Shaping',
      description:
        'Our most-praised everyday service—gentle, balanced brow shaping and correction tailored to your natural arch.',
      duration: '[Set Duration · e.g. 15 min]',
      priceLabel: '₹[Set Price]',
      priceHint: 'Budget-friendly in-salon rate (Editable)',
      popular: true,
      image: '/images/rich-look-eyebrow-threading-real-01.jpg',
      alt: 'Beautician performing eyebrow threading in Rich Look Beauty Parlour',
      sampleImage: false,
      imageSourceLabel: 'Real Salon Photo (Google Maps Review)',
    },
    {
      id: 'face-threading',
      category: 'Brows & Threading',
      name: 'Upper Lip, Chin & Hair Threading',
      description:
        'Clean, careful facial threading performed with soft cotton thread and soothing post-threading care.',
      duration: '[Set Duration · Editable]',
      priceLabel: '₹[Set Price]',
      priceHint: 'Reasonable in-salon rate (Editable)',
      popular: false,
      image: '/images/rich-look-styling-stations-01.jpg',
      alt: 'Rich Look Beauty Parlour emerald styling stations and arched mirrors',
      sampleImage: false,
      imageSourceLabel: 'Real Salon Photo (Google Maps)',
    },
    {
      id: 'signature-haircut',
      category: 'Hair Care',
      name: 'Women’s Haircut & Layer Styling',
      description:
        'Patient consultation and tailored cuts—layers, feather trims, and everyday shapes done with attention to comfort.',
      duration: '[Set Duration · Editable]',
      priceLabel: '₹[Set Price]',
      priceHint: 'Maps guests noted ₹1–500 / ₹500–1,000 range',
      popular: true,
      image: '/images/rich-look-haircut-mirror-real-01.jpg',
      alt: 'Layered haircut result inside Rich Look Beauty Parlour',
      sampleImage: false,
      imageSourceLabel: 'Real Salon Photo (Google Maps Review)',
    },
    {
      id: 'hair-spa',
      category: 'Hair Care',
      name: 'Nourishing Hair Spa & Conditioning',
      description:
        'Restorative scalp massage, shampoo & conditioning wash on our relaxing wash recliner to revive dry, frizzy hair.',
      duration: '[Set Duration · Editable]',
      priceLabel: '₹[Set Price]',
      priceHint: 'Genuine salon-grade care (Editable)',
      popular: true,
      image: '/images/rich-look-pedicure-products-01.jpg',
      alt: 'Rich Look Beauty Parlour hair wash recliner and professional hair care shelf',
      sampleImage: false,
      imageSourceLabel: 'Real Salon Photo (Google Maps)',
    },
    {
      id: 'hair-colour',
      category: 'Hair Care',
      name: 'Hair Colour & Root Touch-Up',
      description:
        'Even, luminous hair colour and grey coverage using genuine salon-grade formulations suited to your hair texture.',
      duration: '[Set Duration · Editable]',
      priceLabel: '₹[Set Price]',
      priceHint: 'Starting from — confirm on hair length',
      popular: false,
      image: '/images/rich-look-hair-colour-spa-sample-01.jpg',
      alt: 'Sample editorial hair colour and glossy styling finish',
      sampleImage: true,
      imageSourceLabel: 'Sample Image (Replace with Salon Photo)',
    },
    {
      id: 'relaxing-facial',
      category: 'Skin & Facials',
      name: 'Relaxing Facial & Facial Massage',
      description:
        'A calming, hygienic facial treatment featuring deep cleansing, gentle exfoliation, and a signature relaxing massage.',
      duration: '[Set Duration · Editable]',
      priceLabel: '₹[Set Price]',
      priceHint: 'Maps guests noted ₹500–1,000 range',
      popular: true,
      image: '/images/rich-look-facial-treatment-sample-01.jpg',
      alt: 'Sample serene facial skin treatment in a botanical spa setting',
      sampleImage: true,
      imageSourceLabel: 'Sample Image (Replace with Salon Photo)',
    },
    {
      id: 'cleanup-detan',
      category: 'Skin & Facials',
      name: 'Skin Cleanup & D-Tan Treatment',
      description:
        'Brightening cleanup and de-tan pack designed to gently lift dullness, sun tan, and congestion for fresh everyday skin.',
      duration: '[Set Duration · Editable]',
      priceLabel: '₹[Set Price]',
      priceHint: 'Maps guests noted ₹500–1,000 range',
      popular: false,
      image: '/images/rich-look-facial-treatment-sample-01.jpg',
      alt: 'Sample de-tan and facial skincare treatment',
      sampleImage: true,
      imageSourceLabel: 'Sample Image (Replace with Salon Photo)',
    },
    {
      id: 'body-waxing',
      category: 'Waxing',
      name: 'Hygienic Arms, Legs & Body Waxing',
      description:
        'Clean, comfortable waxing sessions using hygienic disposables and gentle post-wax soothing care.',
      duration: '[Set Duration · Editable]',
      priceLabel: '₹[Set Price]',
      priceHint: 'Ask at salon / Edit in salonData.js',
      popular: false,
      image: '/images/rich-look-waxing-care-sample-01.jpg',
      alt: 'Sample botanical smooth skin waxing care setup',
      sampleImage: true,
      imageSourceLabel: 'Sample Image (Replace with Salon Photo)',
    },
    {
      id: 'spa-pedicure',
      category: 'Nails & Pedicure',
      name: 'Spa Pedicure & Foot Massage',
      description:
        'Unwind in our quilted pedicure massage chair on the parquet spa deck for smooth heels, cuticle care, and nail finishing.',
      duration: '[Set Duration · Editable]',
      priceLabel: '₹[Set Price]',
      priceHint: 'Reasonable in-salon rate (Editable)',
      popular: true,
      image: '/images/rich-look-pedicure-wash-zone-01.jpg',
      alt: 'Rich Look Beauty Parlour quilted pedicure massage chair on wooden parquet deck',
      sampleImage: false,
      imageSourceLabel: 'Real Salon Photo (Google Maps)',
    },
    {
      id: 'classic-manicure',
      category: 'Nails & Pedicure',
      name: 'Classic Manicure & Hand Care',
      description:
        'Warm soak, gentle cuticle tidying, nail shaping, relaxing hand massage, and clean polish finish.',
      duration: '[Set Duration · Editable]',
      priceLabel: '₹[Set Price]',
      priceHint: 'Ask at salon / Edit in salonData.js',
      popular: false,
      image: '/images/rich-look-manicure-nails-sample-01.jpg',
      alt: 'Sample soft neutral manicure and hand care treatment',
      sampleImage: true,
      imageSourceLabel: 'Sample Image (Replace with Salon Photo)',
    },
    {
      id: 'bridal-makeup',
      category: 'Makeup & Bridal',
      name: 'Bridal Makeup & Wedding Preparation',
      description:
        'Complete ladies-only wedding preparation—skin prep, luminous bridal makeup, hairstyling, and saree/dupatta pinning.',
      duration: '[Set Duration · Editable]',
      priceLabel: '₹[Set Price]',
      priceHint: 'Custom bridal consultation (Editable)',
      popular: true,
      image: '/images/rich-look-bridal-makeup-sample-01.jpg',
      alt: 'Sample Indian bridal makeup look with soft gold radiance',
      sampleImage: true,
      imageSourceLabel: 'Sample Image (Replace with Salon Photo)',
    },
    {
      id: 'party-makeup',
      category: 'Makeup & Bridal',
      name: 'Party & Festive Makeup Styling',
      description:
        'Polished, camera-ready makeup and hairstyling for engagements, family celebrations, and festive evenings.',
      duration: '[Set Duration · Editable]',
      priceLabel: '₹[Set Price]',
      priceHint: 'Custom quote (Editable)',
      popular: false,
      image: '/images/rich-look-bridal-makeup-sample-01.jpg',
      alt: 'Sample festive Indian makeup and hairstyling',
      sampleImage: true,
      imageSourceLabel: 'Sample Image (Replace with Salon Photo)',
    },
  ],

  /**
   * Ladies-only Bridal & Occasion Packages (Editable placeholders; no invented rates)
   */
  packages: [
    {
      id: 'pkg-bridal',
      badge: 'Wedding Preparation',
      name: 'Bridal Signature Sanctuary Package',
      priceLabel: '₹[Set Bridal Package Price]',
      description:
        'Customizable pre-bridal skin & hair rituals paired with wedding-day makeup, hairstyling, and draping in our private ladies-only studio.',
      inclusions: [
        '[Edit: Pre-bridal facial & D-Tan session]',
        '[Edit: Hair spa & manicure/pedicure]',
        '[Edit: Wedding day makeup, hair & saree pinning]',
        'Private, calm ladies-only environment',
      ],
      image: '/images/rich-look-bridal-makeup-sample-01.jpg',
      alt: 'Sample Indian bridal makeup and styling look',
      sampleImage: true,
    },
    {
      id: 'pkg-party',
      badge: 'Events & Celebrations',
      name: 'Party & Family Celebration Look',
      priceLabel: '₹[Set Party Package Price]',
      description:
        'Ideal for bridesmaids, mothers, and wedding guests seeking refined hairstyling, soft glam makeup, and fresh glow prep.',
      inclusions: [
        '[Edit: Soft festive makeup look]',
        '[Edit: Hair styling / curls / traditional bun]',
        '[Edit: Eyebrow shaping & quick glow cleanup]',
      ],
      image: '/images/rich-look-hair-colour-spa-sample-01.jpg',
      alt: 'Sample party hairstyling and glossy finish',
      sampleImage: true,
    },
    {
      id: 'pkg-refresh',
      badge: 'Everyday Self-Care',
      name: 'Monthly Cleanse & Relax Combo',
      priceLabel: '₹[Set Combo Price]',
      description:
        'Combine our guest-favourite hygiene-first essentials—eyebrow threading, facial massage, waxing, and spa pedicure.',
      inclusions: [
        'Precision eyebrow & upper-lip threading',
        '[Edit: Choice of facial or D-Tan cleanup]',
        '[Edit: Spa pedicure on our parquet deck]',
      ],
      image: '/images/rich-look-pedicure-wash-zone-01.jpg',
      alt: 'Real Rich Look Beauty Parlour pedicure and hair-wash spa deck',
      sampleImage: false,
    },
  ],

  /**
   * Gallery combining real 2025 Google Maps salon photos and clearly marked sample work
   */
  gallery: [
    {
      id: 'styling-stations',
      category: 'Inside Our Parlour',
      title: 'Emerald Arched-Mirror Styling Stations',
      caption:
        'Our renovated emerald-green feature wall with three tall arched mirrors, caramel-trimmed chairs, and botanical mural.',
      src: '/images/rich-look-styling-stations-01.jpg',
      alt: 'Rich Look Beauty Parlour renovated emerald green wall and three arched mirrors',
      sampleImage: false,
    },
    {
      id: 'eyebrow-real',
      category: 'Inside Our Parlour',
      title: 'Gentle Eyebrow Threading in Progress',
      caption:
        'Real customer visit photo from Google Maps showing attentive eyebrow care inside our clean main studio.',
      src: '/images/rich-look-eyebrow-threading-real-01.jpg',
      alt: 'Customer receiving eyebrow threading service at Rich Look Beauty Parlour',
      sampleImage: false,
    },
    {
      id: 'pedicure-deck',
      category: 'Inside Our Parlour',
      title: 'Parquet Pedicure & Hair-Wash Deck',
      caption:
        'Quilted pedicure massage chair, wash recliner, UV sterilizer, and arched fluted-wood product alcove.',
      src: '/images/rich-look-pedicure-wash-zone-01.jpg',
      alt: 'Pedicure massage chair and hair wash station on parquet wood platform',
      sampleImage: false,
    },
    {
      id: 'botanical-lounge',
      category: 'Inside Our Parlour',
      title: 'Botanical Lily Waiting Lounge',
      caption:
        'Soft teal-emerald waiting sofa framed by our hand-styled ivory lily and tropical leaf wall mural.',
      src: '/images/rich-look-botanical-lounge-01.jpg',
      alt: 'Teal waiting sofa below botanical floral wall mural at Rich Look Beauty Parlour',
      sampleImage: false,
    },
    {
      id: 'haircut-real',
      category: 'Inside Our Parlour',
      title: 'Layered Haircut Result (Customer Video Still)',
      caption:
        'Customer-shared mirror selfie from Feb 2026 celebrating her fresh layered haircut.',
      src: '/images/rich-look-haircut-mirror-real-01.jpg',
      alt: 'Customer layered haircut result at Rich Look Beauty Parlour',
      sampleImage: false,
    },
    {
      id: 'reception-desk',
      category: 'Inside Our Parlour',
      title: 'Check-In Desk & Arched Bookcase',
      caption:
        'Clean reception counter with UPI payment standee, semicircular mirror cutouts, and forest-green arched bookcase.',
      src: '/images/rich-look-reception-desk-01.jpg',
      alt: 'Rich Look Beauty Parlour reception counter with UPI QR standee and arched bookcase',
      sampleImage: false,
    },
    {
      id: 'interior-wide',
      category: 'Inside Our Parlour',
      title: 'Spacious & Air-Conditioned Studio Floor',
      caption:
        'Bright, spotless vitrified flooring, cool recessed lighting, and emerald ottoman seating.',
      src: '/images/rich-look-interior-wide-01.jpg',
      alt: 'Wide interior view of Rich Look Beauty Parlour Jeedimetla',
      sampleImage: false,
    },
    {
      id: 'exterior-street',
      category: 'Inside Our Parlour',
      title: 'LA Village Building Approach',
      caption:
        'Street-level view along Spring Fields Colony opposite Narayana College in Jeedimetla.',
      src: '/images/rich-look-building-exterior-01.jpg',
      alt: 'Exterior building street view near Rich Look Beauty Parlour',
      sampleImage: false,
    },
    {
      id: 'sample-bridal',
      category: 'Service Lookbook (Sample)',
      title: 'Bridal Look Inspiration (Sample Photo)',
      caption: 'Sample bridal makeup visual—replace with Rich Look’s own bridal portfolio photo.',
      src: '/images/rich-look-bridal-makeup-sample-01.jpg',
      alt: 'Sample Indian bridal makeup look',
      sampleImage: true,
    },
    {
      id: 'sample-facial',
      category: 'Service Lookbook (Sample)',
      title: 'Facial Glow Ritual (Sample Photo)',
      caption: 'Sample skincare treatment visual—replace with salon treatment photo.',
      src: '/images/rich-look-facial-treatment-sample-01.jpg',
      alt: 'Sample facial skincare treatment',
      sampleImage: true,
    },
    {
      id: 'sample-hair',
      category: 'Service Lookbook (Sample)',
      title: 'Hair Colour & Shine (Sample Photo)',
      caption: 'Sample hair colour visual—replace with Rich Look hair work photo.',
      src: '/images/rich-look-hair-colour-spa-sample-01.jpg',
      alt: 'Sample glossy hair colour treatment',
      sampleImage: true,
    },
    {
      id: 'sample-nails',
      category: 'Service Lookbook (Sample)',
      title: 'Soft Manicure Finish (Sample Photo)',
      caption: 'Sample manicure visual—replace with salon nail work photo.',
      src: '/images/rich-look-manicure-nails-sample-01.jpg',
      alt: 'Sample neutral manicure finish',
      sampleImage: true,
    },
  ],

  /**
   * Team section: Only verified owner name is listed; remaining slots are
   * clearly marked neutral placeholders (never fake names or stock portraits).
   */
  team: [
    {
      id: 'susheela',
      name: 'Susheela Muthyalu',
      role: 'Owner & Lead Beautician',
      monogram: 'SM',
      bio: 'Known warmly by regulars as “Susheela aunty”, personally welcoming guests and overseeing hygiene, brow artistry, skin care, and bridal prep.',
      isPlaceholder: false,
    },
    {
      id: 'stylist-2',
      name: '[Add Senior Hair & Threading Specialist]',
      role: 'Haircuts, Hair Spa & Precision Brows',
      monogram: 'HT',
      bio: 'Placeholder slot — add your team member’s real name and specialty in src/data/salonData.js.',
      isPlaceholder: true,
    },
    {
      id: 'stylist-3',
      name: '[Add Skin & Bridal Artist]',
      role: 'Facials, Waxing & Bridal Styling',
      monogram: 'SB',
      bio: 'Placeholder slot — add your team member’s real name and specialty in src/data/salonData.js.',
      isPlaceholder: true,
    },
  ],

  /**
   * 100% Real Google Maps Reviews extracted from the salon's listing
   */
  reviews: [
    {
      id: 'rev-1',
      author: 'sreelatha reddy',
      rating: 5,
      timeAgo: '10 months ago',
      serviceTag: 'Regular Client · All Services',
      text: 'I’ve been coming to RICH LOOK PARLOUR for years, and they never disappoint. They are truly experts in all services and styling. The owner is very accommodating, and the team always ensures I am comfortable. They use high-quality products and pay great attention to detail.',
    },
    {
      id: 'rev-2',
      author: 'Maddoju Pallavi',
      rating: 5,
      timeAgo: '10 months ago',
      serviceTag: 'Cleanliness & Care',
      text: 'I’m a regular customer and I completely trust this beauty parlour. The staff is professional, attentive. I’m always satisfied with the results and feel well taken care of. Clean place, great care, and excellent results every time.',
    },
    {
      id: 'rev-3',
      author: 'Sindhu Kattekola',
      rating: 5,
      timeAgo: 'a week ago',
      serviceTag: 'Hospitality & Hygiene',
      text: 'Good services, maintaining good. Hospitality & hygiene. Highly recommended.',
    },
    {
      id: 'rev-4',
      author: 'shruthi pothamshetty',
      rating: 5,
      timeAgo: 'a month ago',
      serviceTag: 'Facials · ₹500–1,000',
      text: 'Peaceful place to visit and a beautiful service. All together, I refer this parlour to consider as their first choice.',
    },
    {
      id: 'rev-5',
      author: 'Sushma Jettem',
      rating: 5,
      timeAgo: 'a year ago',
      serviceTag: 'D-Tan, Waxing, Haircut & Eyebrows',
      text: 'Awesome service. Took a D-Tan, waxing, Haircut and eyebrows. Friendly service. Loved the environment all together. Much recommended.',
    },
    {
      id: 'rev-6',
      author: 'Aishwaryamasters',
      rating: 5,
      timeAgo: '2 years ago',
      serviceTag: 'Haircut, Eyebrows & Spa',
      text: 'I had a hair cut and eyebrows and spa. I felt very happy after searching several parlours for perfect eyebrow correction, I found this parlour as a perfect and the people who work here are very friendly and comfortable.',
    },
    {
      id: 'rev-7',
      author: 'sudha pamula',
      rating: 5,
      timeAgo: '8 months ago',
      serviceTag: 'Clean & Relaxing Vibe',
      text: 'I had a wonderful experience. The salon was very clean and relaxing, they work with high quality products. The salon has a great vibe and friendly staff. Highly recommend!',
    },
    {
      id: 'rev-8',
      author: 'Reshma T',
      rating: 5,
      timeAgo: '4 years ago',
      serviceTag: 'Threading, Facials, Makeup & Waxing',
      text: 'Very nice and neat service. Very affordable too when compared to other salons.',
    },
    {
      id: 'rev-9',
      author: 'Suchitra Bayini',
      rating: 5,
      timeAgo: 'a year ago',
      serviceTag: 'Owner Hospitality',
      text: 'Nice service, thank you very much susheela aunty.',
    },
  ],

  /**
   * Instagram placeholder section (no Instagram link listed on Google Maps)
   */
  instagramPreview: [
    {
      id: 'ig-1',
      src: '/images/rich-look-styling-stations-01.jpg',
      alt: 'Emerald green salon interior',
      label: 'Our 2025 Botanical Studio (Real Photo)',
      sampleImage: false,
    },
    {
      id: 'ig-2',
      src: '/images/rich-look-bridal-makeup-sample-01.jpg',
      alt: 'Sample bridal makeup post',
      label: 'Bridal Lookbook (Sample Post)',
      sampleImage: true,
    },
    {
      id: 'ig-3',
      src: '/images/rich-look-botanical-lounge-01.jpg',
      alt: 'Botanical lily lounge',
      label: 'Calm Waiting Lounge (Real Photo)',
      sampleImage: false,
    },
    {
      id: 'ig-4',
      src: '/images/rich-look-facial-treatment-sample-01.jpg',
      alt: 'Sample facial care post',
      label: 'Skin & D-Tan Care (Sample Post)',
      sampleImage: true,
    },
  ],

  faqs: [
    {
      question: 'Is Rich Look Beauty Parlour exclusively for ladies?',
      answer:
        'Yes. As shown on our official salon branding (“BEAUTY SALOON · LADIES ONLY”), all hair, skin, waxing, pedicure, and makeup services are exclusively for women in a comfortable, private setting.',
    },
    {
      question: 'Where exactly is the salon located in Jeedimetla?',
      answer:
        'We are at LA VILLAGE, opposite Narayana College, Spring Fields Colony, Jeedimetla, Hyderabad 500067 (Plus Code: GF5M+57). Call 079975 39384 if you need landmark help.',
    },
    {
      question: 'What are your opening hours?',
      answer:
        'Google Maps lists daily hours as 10:00 AM – 7:00 PM (Monday to Sunday), while our logo graphic notes 10:30 AM – 7:30 PM. We recommend calling or booking a slot before evening visits.',
    },
    {
      question: 'Do I need an appointment for eyebrow threading or haircuts?',
      answer:
        'Walk-ins for quick threading are welcome during open hours, and reserving an appointment online or by phone helps avoid wait times for facials, hair spa, pedicures, or bridal consultations.',
    },
    {
      question: 'How does payment work? Are online booking payments real?',
      answer:
        'At the salon, we accept cash and UPI (Paytm QR standee at reception). On this demo website, the online payment step is a simulation only—final bills are settled directly at the parlour.',
    },
  ],

  bookingTimeSlots: [
    '10:30 AM',
    '11:30 AM',
    '12:30 PM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM',
    '06:00 PM',
  ],

  bookingStylists: [
    'Any Available Beautician',
    'Susheela Muthyalu (Owner & Lead Beautician)',
    'Senior Hair & Threading Specialist (Placeholder)',
    'Skin & Bridal Artist (Placeholder)',
  ],

  ownerDemoCredentials: {
    username: 'richlook.owner',
    password: 'demo@richlook2026',
  },

  /**
   * Sample bookings for the Owner Dashboard demo (labeled clearly as demo data)
   */
  sampleBookings: [
    {
      id: 'RL-2401',
      customerName: 'Demo Guest — Kavya R.',
      phone: '98480 00101',
      services: ['Precision Eyebrow Threading & Shaping', 'Relaxing Facial & Facial Massage'],
      date: new Date().toISOString().slice(0, 10),
      timeSlot: '11:30 AM',
      stylist: 'Susheela Muthyalu (Owner & Lead Beautician)',
      status: 'Confirmed',
      paymentMethod: 'Demo UPI Token',
      demoAdvanceAmount: 200,
      paymentState: 'Demo Advance Paid',
      notes: 'Sensitive skin, prefers gentle massage.',
      isTodayDemo: true,
    },
    {
      id: 'RL-2402',
      customerName: 'Demo Guest — Meghana S.',
      phone: '98480 00202',
      services: ['Women’s Haircut & Layer Styling', 'Nourishing Hair Spa & Conditioning'],
      date: new Date().toISOString().slice(0, 10),
      timeSlot: '03:30 PM',
      stylist: 'Any Available Beautician',
      status: 'Pending',
      paymentMethod: 'Pay at Salon',
      demoAdvanceAmount: 0,
      paymentState: 'Pay at Reception (UPI / Cash)',
      notes: 'Long hair trim — keep length.',
      isTodayDemo: true,
    },
    {
      id: 'RL-2403',
      customerName: 'Demo Guest — Divya P.',
      phone: '98480 00303',
      services: ['Spa Pedicure & Foot Massage', 'Cleanup & D-Tan Treatment'],
      date: '2026-12-01',
      timeSlot: '05:00 PM',
      stylist: 'Skin & Bridal Artist (Placeholder)',
      status: 'Completed',
      paymentMethod: 'Demo Card / UPI',
      demoAdvanceAmount: 500,
      paymentState: 'Demo Token Settled',
      notes: 'Regular monthly visit.',
      isTodayDemo: false,
    },
    {
      id: 'RL-2404',
      customerName: 'Demo Guest — Anjali M.',
      phone: '98480 00404',
      services: ['Bridal Makeup & Wedding Preparation'],
      date: '2026-12-06',
      timeSlot: '10:30 AM',
      stylist: 'Susheela Muthyalu (Owner & Lead Beautician)',
      status: 'Confirmed',
      paymentMethod: 'Demo UPI Token',
      demoAdvanceAmount: 1000,
      paymentState: 'Demo Consultation Hold',
      notes: 'Bridal trial & saree draping discussion.',
      isTodayDemo: false,
    },
  ],
};
