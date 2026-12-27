/**
 * SINGLE SOURCE OF TRUTH — src/data/site.ts
 *
 * Edit owner details, prices, packages, process steps, FAQs,
 * videos, trust chips, and page titles ONLY in this file.
 * Components read everything from here — never hardcode them elsewhere.
 *
 * Remaining placeholders in [SQUARE_BRACKETS] must be filled by the owner
 * before publishing.
 */

export interface OwnerInfo {
  name: string;
  city: string;
  whatsapp: string;
  whatsappDisplay: string;
  instagram: string;
  instagramUrl: string;
  email: string;
  gstStatus: string;
  replyWindow: string;
  photo: {
    src: string;
    alt: string;
  };
}

export interface PackageItem {
  id: string;
  name: string;
  priceInr: number;
  priceDisplay: string;
  videoCount: string;
  duration: string;
  format: string;
  captions: string;
  scriptApproval: string;
  revisions: string;
  deliveryDays: string;
  includes: string[];
  notIncluded: string;
  whatsappMessage: string;
  isHighlighted: boolean;
  badge?: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface VideoSample {
  id: string;
  title: string;
  niche: string;
  hookLine: string;
  hookVariants?: string[];
  scriptStructure: string;
  captionsNote: string;
  mappedPackageId: string;
  isFictional: boolean;
  specLabel: string;
  aiLabel: string;
  durationSec: number;
  posterSrc: string;
  videoSrc: string;
  videoChunkBase?: string;
  videoChunks?: number;
  captionTrackSrc?: string;
  alt: string;
  summary: string;
}

export interface TrustChip {
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface PageMeta {
  title: string;
  description: string;
}

export interface SiteData {
  domain: string;
  tagline: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  defaultWhatsAppMessage: string;
  honestyLine: string;
  proofStripText: string;
  specLabel: string;
  aiLabel: string;
  notIncludedNote: string;
  finalCtaTitle: string;
  legalDraftNotice: string;
  owner: OwnerInfo;
  navLinks: NavLink[];
  trustChips: TrustChip[];
  problemOffer: {
    title: string;
    cards: { title: string; description: string }[];
    offerText: string;
  };
  packages: PackageItem[];
  processSteps: ProcessStep[];
  faqs: FaqItem[];
  videos: VideoSample[];
  about: {
    heading: string;
    introLines: string[];
    learningNote: string;
    rules: string[];
    ctaText: string;
  };
  startForm: {
    heading: string;
    intro: string;
    businessTypes: string[];
    fallbackText: string;
  };
  seoDefaults: {
    defaultTitle: string;
    defaultDescription: string;
    ogImage: string;
  };
  pagesMeta: Record<
    'home' | 'work' | 'packages' | 'about' | 'start' | 'privacy' | 'terms' | 'notFound',
    PageMeta
  >;
}

export const site: SiteData = {
  domain: 'https://mukulanandbharti.in',
  tagline: 'Hindi/Hinglish AI UGC Ad Videos — Hook, Script & Edit',

  heroEyebrow: 'Hindi-first AI UGC Ads - Coaching & Local Businesses',
  heroTitle:
    'Aapke institute/business ke liye Hindi ad video - hook, script, edit, sab ek jagah.',
  heroSubtitle:
    'Main Mukul hoon. Camera-shy owners ke liye bina shoot ke, AI UGC-style reels banata hoon. Spec work labelled hai, AI content labelled hai - pehle sample dekho, phir trial lo.',
  heroPrimaryCta: 'trial - WhatsApp',
  heroSecondaryCta: 'Sample videos dekho',
  defaultWhatsAppMessage:
    'Hi Mukul, mujhe AI UGC ad video ke baare mein jaanna hai. Mera business: ___ City: ___',

  honestyLine: 'Har AI video par label hoga. Fake testimonial nahi banata.',
  proofStripText:
    'Abhi building-in-public phase hai: koi paid client claim ya fake review nahi. Sirf honest labelled samples aur clear scope.',
  specLabel: 'SPEC / SAMPLE - kisi client ke liye nahi banaya gaya',
  aiLabel: 'AI-GENERATED VISUAL / VOICE',
  notIncludedNote:
    'Ad chalana (Meta/Google) included nahi hai - video banana included hai.',
  finalCtaTitle: 'Ek video se shuru karo. Pasand aaye toh pack lo.',
  legalDraftNotice:
    'Yeh page jaankari ke liye hai — final terms WhatsApp par confirm honge.',

  owner: {
    name: 'Mukul Anand Bharti',
    city: 'Jehanabad',
    whatsapp: '917739800821',
    whatsappDisplay: '+91 77398 00821',
    instagram: '@iam_mukulanandbharti',
    instagramUrl: 'https://instagram.com/iam_mukulanandbharti',
    email: 'mukulkumarjhd@gmail.com',
    gstStatus: 'GST registered nahi hai abhi — invoice/terms WhatsApp par clear honge',
    replyWindow: 'Shaam ko reply — 24 ghante ke andar.',
    photo: {
      src: '/images/owner-civilian.jpg',
      alt: 'Mukul Anand Bharti — portrait photo',
    },
  },

  navLinks: [
    { label: 'Work', href: '/work' },
    { label: 'Packages', href: '/packages' },
    { label: 'About', href: '/about' },
    { label: 'Start', href: '/start' },
  ],

  trustChips: [
    { label: 'Script approval pehle' },
    { label: 'AI label har video par' },
    { label: '3-4 din delivery' },
  ],

  problemOffer: {
    title: 'Poster se admission nahi aata. Parents/students pehle reel dekhte hain.',
    cards: [
      {
        title: 'Hook (pehle 3 second)',
        description:
          'Scroll rokne wali seedhi Hindi/Hinglish line taaki parents ya local customers video dekhein.',
      },
      {
        title: 'Script (Hindi/Hinglish)',
        description:
          'Aapke offer ke hisaab se simple script. Production se pehle WhatsApp par approval milta hai.',
      },
      {
        title: 'Edit (captions, CTA, 9:16)',
        description:
          '20–30 second vertical reel, burned-in captions, aur clear WhatsApp/call CTA ke saath.',
      },
    ],
    offerText:
      'Pehle script aapko WhatsApp par approve ke liye bhejunga. Approval ke baad hi video production shuru hoga.',
  },

  packages: [
    {
      id: 'trial',
      name: 'Trial Pack',
      priceInr: 1499,
      priceDisplay: '₹1,499',
      videoCount: '1 video',
      duration: '20–30s',
      format: '9:16 vertical',
      captions: 'Captions included',
      scriptApproval: 'Script approval first',
      revisions: '1 revision',
      deliveryDays: '3–4 din (script approval ke baad)',
      includes: [
        '1 Hindi/Hinglish AI UGC ad video (20–30s)',
        '9:16 vertical format (Reels/Shorts ready)',
        'Hook + script + edit + captions + thumbnail',
        'Script approval production se pehle',
        '1 revision included',
        'Honest AI label har video par',
      ],
      notIncluded: 'Ad chalana (Meta/Google) included nahi hai - video banana included hai.',
      whatsappMessage:
        'Hi Mukul, mujhe Trial Pack (₹1,499 - 1 video) chahiye. Mera business: ___ City: ___',
      isHighlighted: false,
    },
    {
      id: 'starter',
      name: 'Starter Pack',
      priceInr: 4999,
      priceDisplay: '₹4,999',
      videoCount: '3 videos',
      duration: '20–30s each',
      format: '9:16 vertical',
      captions: 'Captions included',
      scriptApproval: 'Script approval first',
      revisions: '1 revision per video',
      deliveryDays: '5–7 din (script approval ke baad)',
      includes: [
        '3 Hindi/Hinglish AI UGC ad videos (20–30s each)',
        '9:16 vertical format (Reels/Shorts ready)',
        'Alag hooks test karne ke liye 3 scripts + edits',
        'Captions + thumbnail har video ke saath',
        'Script approval production se pehle',
        '1 revision per video included',
      ],
      notIncluded: 'Ad chalana (Meta/Google) included nahi hai - video banana included hai.',
      whatsappMessage:
        'Hi Mukul, mujhe Starter Pack (₹4,999 - 3 videos) chahiye. Mera business: ___ City: ___',
      isHighlighted: false,
    },
    {
      id: 'monthly-8',
      name: 'Monthly 8 Pack',
      priceInr: 9999,
      priceDisplay: '₹9,999',
      videoCount: '8 videos',
      duration: '20–30s each',
      format: '9:16 vertical',
      captions: 'Captions included',
      scriptApproval: 'Script approval first',
      revisions: '1 revision per video',
      deliveryDays: 'Batch schedule WhatsApp par fix hoga',
      includes: [
        '8 Hindi/Hinglish AI UGC ad videos / month (20–30s each)',
        '9:16 vertical format (Reels/Shorts ready)',
        'Hooks + scripts + edits + captions + thumbnails',
        'Script approval har batch se pehle',
        '1 revision per video included',
        'Honest AI label har video par',
      ],
      notIncluded: 'Ad management (Meta/Google ads chalana) included nahi hai. Sirf video banana included hai.',
      whatsappMessage:
        'Hi Mukul, mujhe ₹9,999 Monthly Pack (8 videos) chahiye. Mera business: ___ City: ___',
      isHighlighted: true,
      badge: 'Sabse zyada value',
    },
    {
      id: 'monthly-12',
      name: 'Monthly 12 Pack',
      priceInr: 14999,
      priceDisplay: '₹14,999',
      videoCount: '12 videos',
      duration: '20–30s each',
      format: '9:16 vertical',
      captions: 'Captions included',
      scriptApproval: 'Script approval first',
      revisions: '1 revision per video',
      deliveryDays: 'Batch schedule WhatsApp par fix hoga',
      includes: [
        '12 Hindi/Hinglish AI UGC ad videos / month (20–30s each)',
        '9:16 vertical format (Reels/Shorts ready)',
        'Hooks + scripts + edits + captions + thumbnails',
        'Script approval har batch se pehle',
        '1 revision per video included',
        'Honest AI label har video par',
      ],
      notIncluded: 'Ad management (Meta/Google ads chalana) included nahi hai. Sirf video banana included hai.',
      whatsappMessage:
        'Hi Mukul, mujhe ₹14,999 Monthly Pack (12 videos) chahiye. Mera business: ___ City: ___',
      isHighlighted: false,
    },
  ],

  processSteps: [
    {
      stepNumber: '01',
      title: 'WhatsApp brief (10 min)',
      description: 'Apna business type, city, offer, aur jo pack chahiye woh WhatsApp par 10 minute mein bata dein.',
    },
    {
      stepNumber: '02',
      title: 'Script approval',
      description: 'Main hook aur Hinglish script bhejunga. Aapke OK karne ke baad hi video production shuru hoga.',
    },
    {
      stepNumber: '03',
      title: 'Video + 1 revision',
      description: '20–30s AI UGC video edit karke bhejunga. Zaroorat ho toh 1 revision included hai.',
    },
    {
      stepNumber: '04',
      title: 'Delivery (9:16 + captions + thumbnail)',
      description: 'Final compressed 9:16 MP4 video, burned-in captions, aur thumbnail WhatsApp/Drive se bhejunga.',
    },
  ],

  faqs: [
    {
      question: 'AI video chalega kya? Label lagega?',
      answer:
        'Haan, hook testing aur clear offer samjhane ke liye AI video useful format hai. Har AI video par saaf AI label hoga. Fake testimonial nahi banata.',
    },
    {
      question: 'Meri photo ya voice use hogi kya?',
      answer:
        'Aapki photo, brand naam, ya voice sirf aapki clear permission ke baad hi use hoti hai. Default mein AI visual/voice label ke saath banaya jata hai.',
    },
    {
      question: 'Kitne din lagenge?',
      answer:
        'Trial video script approval ke 3–4 din mein milta hai. Starter Pack 5–7 din mein. Monthly packs ka batch schedule WhatsApp par fix hota hai.',
    },
    {
      question: 'Revision kaise hoga?',
      answer:
        'Har video mein 1 revision included hai. Pehle script approve hoti hai, phir video dekh kar aap chhote edits (text/hook timing) bata sakte hain.',
    },
    {
      question: 'Payment kaise hoga?',
      answer:
        'UPI / bank transfer details WhatsApp par share ki jayengi. Kaam shuru karne se pehle payment terms WhatsApp par clear rakhe jaate hain.',
    },
    {
      question: 'Admission ya sales ki guarantee milegi kya?',
      answer:
        'No — guarantee nahi, hook testing hai. Koi bhi imandaar creator admission, sales, ya viral hone ki guarantee nahi de sakta. Main alag hooks test karne ke liye saaf script aur video banata hoon.',
    },
  ],

  videos: [
    {
      id: 'sample-1',
      title: 'Coaching Demo Class — Sample Reel',
      niche: 'Coaching Institute',
      hookLine: 'Class 10 mein Maths weak hai?',
      hookVariants: [
        'Variant A: "Class 10 mein Maths weak hai?"',
        'Variant B: "Problem padhai nahi hai. Concept samajh hi nahi aaya."',
        'Variant C: "Pehle ek demo class lo. Phir decide karo."',
      ],
      scriptStructure: 'Hook -> Problem -> Classroom B-roll -> Demo class CTA',
      captionsNote: 'Cinematic B-roll, Hindi voiceover aur SFX ke saath.',
      mappedPackageId: 'trial',
      isFictional: true,
      specLabel: 'SAMPLE REEL - fictional coaching ke liye banaya gaya',
      aiLabel: 'Sample Reel',
      durationSec: 26,
      posterSrc: 'data:image/webp;base64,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',
      videoSrc: '',
      videoChunkBase: '/videos/khali-bench-coaching-sample',
      videoChunks: 5,
      alt: 'Sample reel poster: fictional coaching classroom, khali bench par roshni',
      summary:
        'Fictional coaching institute ke liye cinematic sample reel. Kisi real client ke liye nahi banaya gaya.',
    },
    {
      id: 'sample-2',
      title: 'Local Gym Offer Hook — Spec Sample',
      niche: 'Local Gym / Fitness',
      hookLine: 'Is mahine gym join karne ka soch rahe ho?',
      scriptStructure: 'Hook -> Problem -> Proof/demo -> CTA',
      captionsNote: 'Burned-in Hindi/Hinglish captions included.',
      mappedPackageId: 'starter',
      isFictional: true,
      specLabel: 'SPEC / SAMPLE - kisi client ke liye nahi banaya gaya',
      aiLabel: 'AI-generated visual/voice',
      durationSec: 24,
      posterSrc: '/images/posters/sample-2.jpg',
      videoSrc: '/videos/sample-2.mp4',
      alt: 'SPEC sample poster: Fictional local gym Hindi/Hinglish AI UGC ad video',
      summary:
        'Fictional local gym ke liye 9:16 reel ad sample. Captions included.',
    },
    {
      id: 'sample-3',
      title: 'Local Shop / Clinic Info Ad — Spec Sample',
      niche: 'Local Business',
      hookLine: 'Apne area mein trusted service dhundh rahe ho?',
      scriptStructure: 'Hook -> Problem -> Proof/demo -> CTA',
      captionsNote: 'Burned-in Hindi/Hinglish captions included.',
      mappedPackageId: 'trial',
      isFictional: true,
      specLabel: 'SPEC / SAMPLE - kisi client ke liye nahi banaya gaya',
      aiLabel: 'AI-generated visual/voice',
      durationSec: 26,
      posterSrc: '/images/posters/sample-3.jpg',
      videoSrc: '/videos/sample-3.mp4',
      alt: 'SPEC sample poster: Fictional local business Hindi/Hinglish AI UGC ad video',
      summary:
        'Fictional local business ke liye script-first sample video. Sirf style aur format dikhane ke liye.',
    },
  ],

  about: {
    heading: 'Main Kaun Hoon — Seedhi Baat',
    introLines: [
      'Mera naam Mukul Anand Bharti hai. Main abhi AI video editing aur ad hooks seekh raha hoon.',
      'Mere paas abhi koi paid client claim ya fake case study nahi hai. Is site par jitne samples hain, woh sab fictional SPEC samples hain.',
      'Main sirf itna vaada karta hoon: clear Hinglish script, honest AI label, aur waqt par reply (shaam ko, 24 ghante ke andar).',
    ],
    learningNote:
      'Beginner-friendly pricing rakhi hai taaki aap Trial pack se kaam test kar sakein.',
    rules: [
      'हर AI वीडियो पर साफ़ AI लेबल होगा। फ़ेक टेस्टिमोनियल नहीं बनाता।',
      'Koi guaranteed admission, sale, lead, ya "viral hoga" jaisa vaada nahi karta.',
      'Aapka brand naam ya photo bina permission ke use nahi hota.',
      'Sirf video banana included hai — Meta/Google ad management alag kaam hai.',
    ],
    ctaText: 'WhatsApp par Baat Karein',
  },

  startForm: {
    heading: 'Ya form bhar kar bhejein (backup)',
    intro: '6 simple details bhariye. Form submit hone ke baad bhi WhatsApp option hamesha available hai.',
    businessTypes: [
      'Coaching',
      'Salon',
      'Kirana-Cafe',
      'Gym',
      'Shop',
      'Other',
    ],
    fallbackText: 'Form use nahi karna? Seedhe WhatsApp par message bhej dein:',
  },

  seoDefaults: {
    defaultTitle: 'Hindi AI UGC Ad Videos for Coaching Institutes - Mukul Anand Bharti',
    defaultDescription:
      'Coaching institutes aur local businesses ke liye honest Hindi/Hinglish AI UGC ad videos (hook + script + edit). WhatsApp-first. Fake testimonials nahi.',
    ogImage: '/og-default.png',
  },

  pagesMeta: {
    home: {
      title: 'Hindi AI UGC Ad Videos for Coaching Institutes - Mukul Anand Bharti',
      description:
        'Coaching aur local business ke liye Hindi/Hinglish AI UGC ad videos — hook, script aur edit. Honest AI label, script approval pehle.',
    },
    work: {
      title: 'Hindi AI UGC Spec Samples & Reels - Mukul Anand Bharti',
      description:
        'Fictional SPEC / SAMPLE Hindi/Hinglish AI UGC ad videos. Kisi real client ke liye nahi banaye gaye — style, hook aur format dekhne ke liye.',
    },
    packages: {
      title: 'AI UGC Video Ad Packages & Pricing - Mukul Anand Bharti',
      description:
        '20–30s, 9:16 Hindi/Hinglish reels with captions, script approval first, aur 1 revision. Ad management included nahi hai.',
    },
    about: {
      title: 'About Mukul Anand Bharti - Hindi AI UGC Ad Videos',
      description:
        'Jehanabad se building-in-public creator making honest Hindi/Hinglish AI UGC ad videos for local businesses. No fake testimonials or claims.',
    },
    start: {
      title: 'Start Your Hindi AI UGC Ad Video - Mukul Anand Bharti',
      description:
        'Ek video se shuru karo. WhatsApp-first ya 6-field brief form. Shaam ko reply, 24 ghante ke andar.',
    },
    privacy: {
      title: 'Privacy Policy (Draft) - Mukul Anand Bharti',
      description: 'Draft privacy policy for mukulanandbharti.in — owner review before publish.',
    },
    terms: {
      title: 'Terms of Service (Draft) - Mukul Anand Bharti',
      description: 'Draft terms of service for mukulanandbharti.in — owner review before publish.',
    },
    notFound: {
      title: 'Page Not Found (404) - Mukul Anand Bharti',
      description: 'Yeh page nahi mila. Home ya WhatsApp par wapas jayein.',
    },
  },
};
