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
    'REVIEW BEFORE PUBLISH — Yeh draft page hai. Publish karne se pehle owner check karein.',

  owner: {
    name: 'Mukul Anand Bharti',
    city: 'Jehanabad',
    whatsapp: '917739800821',
    whatsappDisplay: '+91 77398 00821',
    instagram: '@mukulanadbharti',
    instagramUrl: 'https://instagram.com/mukulanadbharti',
    email: 'mukulkumarjhd@gmail.com',
    gstStatus: '[GST_STATUS — e.g. GST not registered yet]',
    replyWindow: 'Shaam ko reply — 24 ghante ke andar.',
    photo: {
      src: '/images/owner-civilian.jpg',
      alt: 'Mukul Anand Bharti — civilian clothes mein portrait photo [OWNER_PHOTO]',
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
      isHighlighted: true,
      badge: 'Sabse zyada value',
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
      isHighlighted: false,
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
        '[PAYMENT_METHOD — e.g. UPI / bank transfer details WhatsApp par share ki jayengi]. Kaam shuru karne se pehle payment terms WhatsApp par clear rakhe jaate hain.',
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
      title: 'Coaching Batch Reminder (Placeholder)',
      niche: 'Coaching Institute',
      hookLine: '[HOOK_LINE_1 — e.g. Board exams se pehle sirf 60 din bache hain?]',
      hookVariants: [
        'Variant A: "Board exams se pehle sirf 60 din bache hain — revision shuru hua?"',
        'Variant B: "Parents poochh rahe hain ki batch timing kya hai? Seedha jawaab suno."',
        'Variant C: "Mock test ke bina prep adhoori hai — naya batch open hai."',
      ],
      scriptStructure: 'Hook -> Problem -> Proof/demo -> CTA',
      captionsNote: 'Burned-in Hindi/Hinglish captions included.',
      mappedPackageId: 'trial',
      isFictional: true,
      specLabel: 'SPEC / SAMPLE - kisi client ke liye nahi banaya gaya',
      aiLabel: 'AI-generated visual/voice',
      durationSec: 25,
      posterSrc: '/images/posters/sample-1.jpg',
      videoSrc: '/videos/sample-1.mp4',
      alt: 'SPEC sample poster: Fictional coaching institute Hindi/Hinglish AI UGC ad video',
      summary:
        'Fictional coaching institute ke liye hook-testing sample. Kisi real client ke liye nahi banaya gaya.',
    },
    {
      id: 'sample-2',
      title: 'Local Gym Offer Hook (Placeholder)',
      niche: 'Local Gym / Fitness',
      hookLine: '[HOOK_LINE_2 — e.g. Is mahine gym join karne ka soch rahe ho?]',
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
      title: 'Local Shop / Clinic Info Ad (Placeholder)',
      niche: 'Local Business',
      hookLine: '[HOOK_LINE_3 — e.g. Apne area mein trusted service dhundh rahe ho?]',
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
