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
  serviceSections: {
    heading: string;
    intro: string;
    cards: { title: string; description: string }[];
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
  tagline: 'Hindi AI UGC Video Ad Service for Local Businesses in India — Hook, Script & Edit',

  heroEyebrow: 'Hindi AI UGC Video Ad Service — Coaching, Gym & Local Businesses, India',
  heroTitle:
    'Customer scroll kar raha hai. Aapka ad pehle 3 second mein rukna chahiye.',
  heroSubtitle:
    'Coaching, gym, cafe aur local business ke liye Hindi reels jo customer ki apni bhasha mein baat karein — hook, script, cinematic edit, captions, sab included. Bina shoot, bina camera ke saamne aaye. Pehle labelled samples dekho, phir sirf ₹1,499 mein ek trial reel se test karo.',
  heroPrimaryCta: 'trial shuru karo — WhatsApp par START bhejo',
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
      alt: 'Mukul Anand Bharti — Hindi AI UGC video ad creator for local businesses in India',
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
    { label: '1 revision included' },
    { label: 'Script pasand na aaye toh production nahi' },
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

  serviceSections: {
    heading: 'Kis business ke liye Hindi video ad ban sakta hai?',
    intro:
      'AI UGC ad matlab: bina camera shoot ke, AI visual/voice ke saath bana short ad video jo real customer ki language — Hindi ya Hinglish — mein baat karta hai. Presenter real customer nahi hota aur har video par AI label lagta hai; fake testimonial kabhi nahi. Yeh done-for-you video ad service hai, koi DIY ads creation tool nahi — script main likhta hoon, aap approve karte hain, phir video banta hai.',
    cards: [
      {
        title: 'Coaching institute admission ad video',
        description:
          'Demo class, batch start ya subject-wise problem par Hindi ad reel jo parents aur students ko pehle 3 second mein roke. Rank ya result ki koi guarantee wala claim nahi — sirf saaf offer aur demo-class CTA.',
      },
      {
        title: 'Gym trial offer ad reel',
        description:
          'Beginner ke pehle din, trial workout aur equipment/space dikhane wali cinematic gym reel. Transformation ya weight-loss ka jhootha claim nahi — jo facility sach hai, wahi dikhega.',
      },
      {
        title: 'Cafe, salon aur restaurant promo video',
        description:
          'Menu item, offer ya nayi service ke liye craving/feeling wali short promo reel — Instagram aur WhatsApp Status dono par chalegi. Photo se video ad banana bhi possible hai.',
      },
      {
        title: 'Local shop aur clinic ke liye Instagram reel ad',
        description:
          'Dukaan ke liye video ad, clinic ki service info reel, ya WhatsApp par bhejne layak offer video. Business ka naam, city aur offer batao — Hinglish script approval ke baad video ready.',
      },
    ],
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
        'Best for: pehli baar test karne wale business',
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
        'Best for: 3 alag hooks test karke winner chunna',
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
      badge: 'Sabse zyada value — ₹1,250/video',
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
      question: 'AI UGC ad kya hota hai? Kya presenter real customer hai?',
      answer:
        'AI UGC ad ek short ad video hai jo bina shoot ke AI visual/voice se banta hai, Hindi ya Hinglish mein. Presenter real customer nahi hota, isliye har video par saaf AI label lagta hai. Fake testimonial ya fake review kabhi nahi banata — sirf aapke offer ko saaf tareeke se samjhaya jata hai.',
    },
    {
      question: 'Ek Hindi video ad ki price kitni hai? ₹1,499 mein kya milega?',
      answer:
        'Trial Pack ₹1,499 mein 1 Hindi/Hinglish AI UGC ad video (20–30 second, 9:16) milta hai — hook, script, edit, captions aur thumbnail ke saath. Script pehle aap approve karte hain, 1 revision included hai. Starter Pack ₹4,999 mein 3 videos aur Monthly Pack ₹9,999 mein 8 videos hain.',
    },
    {
      question: 'Video banwane ke liye mujhe kya bhejna hoga?',
      answer:
        'Bas business type, city, offer aur WhatsApp number. Agar hai toh shop ki photo, logo ya menu/price list bhej dein — photo se video ad bhi ban sakta hai. Script main likhunga; aapko camera ke saamne aane ki zaroorat nahi hai.',
    },
    {
      question: 'Kya aap ad chalate (run/manage) bhi ho, ya sirf video banate ho?',
      answer:
        'Sirf video banana included hai — hook, script, edit, captions, thumbnail. Meta/Google par ad chalana (media buying/ad management) included nahi hai. Video Instagram Reels, Meta ad creative, YouTube Shorts aur WhatsApp Status — sab par use ho sakta hai.',
    },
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
      title: 'Gym Trial Workout — Sample Reel',
      niche: 'Local Gym / Fitness',
      hookLine: 'Best gym likhne se member nahi aata',
      hookVariants: [
        'Variant A: "Best gym likhne se member nahi aata"',
        'Variant B: "Beginner ho? Pehla din sabse mushkil hota hai."',
        'Variant C: "Pehle ek trial workout lo. Phir decide karo."',
      ],
      scriptStructure: 'Sky zoom -> Reception -> Equipment B-roll -> Workout floor -> Trial CTA',
      captionsNote: 'Cinematic B-roll, Hindi voiceover aur SFX ke saath.',
      mappedPackageId: 'starter',
      isFictional: true,
      specLabel: 'SAMPLE REEL - fictional gym ke liye banaya gaya',
      aiLabel: 'Sample Reel',
      durationSec: 30,
      posterSrc: 'data:image/webp;base64,UklGRnaaAABXRUJQVlA4IGqaAADwXgOdASocAsADPpVGnkulo7OvJHHbOnASiWVt5604aph7vuCjns+S2FKR6T97scIl9WO+886/z3TEY1SB7ODcUyzEfdu6WXvRjg+cHNc6szd/au9z/5PXb/WPSC6TP+C9Ivmn+an0z/rq+kb03v9/yD/3B51fln3a8Z/zLy3vjKxr/K91r5t8bfz61Jvc3++9UeVF1NoP/Tv8b5hn7nol+9/vH7hH5r+yHj5/jf/H7CX9X/znrCf8v/49MP2X7D/TT9F4sNAa080iF1gqM5iVTqPTM1wKeM7n8X1qITCAYe8YH59GeleIyF7hbCXvV66tp/jj/zhAxbQTzmWPnqqsQRjPHFeDCiQue+nGjQcQhUP+7R97WQ2r/vY17D+5s07K5hXcQ4n28bckDkK6IoSgds1i71lx9pY+AnVrUTFvjSuV7LKaczIlODLZHyhftlcDk5eqrsBAqPKRmst1SXKKsbtCOEtlDurjX4IKaRRhTf92Z/J3ZNywAqKMBfdmCYC+jQlGtcXDt/zu+xgO4tg652PRfhqICo4yBMOy7UiUbSW9rj8VPbwecuTv8XuobA8AEr6EIAD037RCDPxXRiSCNH6A/2wy/MqBLAYvIeo/6nlLctjfYDA3TFv1jefSEQ/1JVefTDkQPlKNMkIzTIi8EtsJVlcVby1Atg77uvmVxk1gqFcV80f1U/dBrbjEEbKRdwXglXjvuSl1AP4wOn8m+U9j7gA057x9K7ZtFnxw94fGjgNLVgTQHi7oKdIa8f1fXYq8Uw/d/9vZtKusicxXGYGkDFK/Jt1XiEsMPhXSTQp1XubTca1pnPW/TAqfN3IXtrTdnY1K2JSM6KS472dkwoqOprWLzRDmVQYpdx/SzIWdHfSyOMFpNcNzoGS7pVAeBEazS1pXOj4JWFdyw08Xy9cYsEAeqayenZnj058JlYIUGJ/QvfP3gnwwNMbl+uiSvf80wLinNFmrziWAsn68ehEavJfOxL28JMoRKudaPm54DBKP0K9Cid2ZLrKzlxi2aPa25L3SZTspD1CXNnAl2hm4Ycee0Yk4r/dVvPW67XDc5tTK7EIZClBz9Zy4LjTcqlaJYiB4/x9//KwcHQhv6GYYDhBxV6SElzE9Kb9kvOctwqeunxoVGyQ3NRSk2/jOK7QGlEIH4qOnBPNQBBzLFGotSt+PKTfdai+B/XQMqdGHv+DF9EYAVkxgm2+oalBTn6M4jiA/OQFK1aM/gy3FpepV+v1DpGcpJjxVT/nI95T3vw1VXnBnwmRwDAx2n31t/DTBegDjyVBwx6N/cdRj0FUKar8WzngnWQzlsMhJtlBy30c67vWa3rDBIqfwWpUpk9HG0Blfb6Z1LCe+d4RzQx5r0pnuiZJRg9Ul+Nou9Dn9BwPM7AzYfqm1y8dLHT6oSovficwj0kZQpMvJ5gOizT3xYh8AZSFvGARopXK0NJHxT5AgxuqWsQp2DvOiUmmcryh23Z8Y+8EhodmUcwj50aU11G1mI0VOFJrSQOoYBKp7kIW4F0booC+LQtUqiUn437OvstdkbPlju5Gg2URG4r1ItPrH0ieRIM29HqkUlkcMFqrU8p2X6NEOyudIKOCnePPV8+kpx4y+gdgO/yeGtVZQX8smBVkfRQwoRNvF7QxmOKj1jEvMsXsUaakWkuQadPFdLhV0kKE6wACrsO/IrFK5zvtSTM+9uczk5HXwRcUZZ0Ey6ZrxDgoZLRGb1VecsvEgnKWCqau35Nez9/DjqJHLBeXwg5UiQXutRUX+hzlYRQra3IKOab+15iWbUqH6evktaZPoH9G3KZU9m7+T4x93ZjURJoux3Zr2ODXfimgxBfWkSsiWryiWQEkXPzCtpgKt86q/wk3QR0uCav7V3pOg5LZBBmJAp8bSSg74t/f4xELsA87q5ze+NV2b8dPextwyG267WqUEXvZf0gDnFwi4cinqLve0/zMDQAie8Fm/aM7wRnOnPAmLTT56rAA/BFAIhh50HKbozDrCMSaqCpVyqFh1pg+i4HGggYgAyxtn4riafTQsDerITboaHWh3XWhuc8U6sY2FadqT8WvHTuBD6QbXlh0BN2vEjLffYMkP3btDooPI4sS/4w4zQfwln8oAU2Kw5oTKJWHUguYFD2spT7TmJb8C1jjeyvOReW+OcW4wEC3x74hJcCZB+cfdBa/oMPCqJTSUJoRBxrRlWm+9TMfptX2+SHD211gh3veqbg2WNWSTiDOxTKOYNgi6GoIdrFYXZJ6ZTFkbeFU5sZUafg99OVtmpufBprKhtS4nl/szUC5NijE0XzP7xJM7CI2XPSuy0IZEyqAnoVH+X7N+c/cbbpi2x1J5QfLpXq8OyfN6pb7VF26HPTUSpeJa8T6a6wXM7CfiedRsJsDoWPjGlMx7FafNXPVTagouSLN9zu9+p3y6Kia7zF9iNtOOS3itYA5Bi8yJeM7ceBJerouxVxIpZFjdHwOsLSkv6YQOnjpV4ajd/SowT6MYealyK7XAYpdCXg2/rbFgf0DWgTFQL9AWBrCM/pRoDCIy9RA8t+cfZYPW9Ljlu6VmkTNd64+hRPo6j8xHpVaWffvKTyMFNELeZMpcVU3+Lon2g7KYI1/K9lBUBcoufLx7FKf9AYGNQGa8JEPvqaSiMD2XWJ5ObWL1bkZZjP7YUi4vaukBGthhvIDX6iq/1WWwOUWcg62KbVhsXnHbF9IAd4camyvniD7R/RG6BwA4PJzY6TQPD29/miaVAXdGeeW/7p8IFpy7jWhsakDVvrsg+w4eQ0wJHo7nXWWYIRstmGRy08Bgl7y1+yN4YsXsZ66FOFcjXD6DMRNwo1fZTYRJTR1uM9rYHjA/3X7SDC5H6UuWVm8fbZP2GDxIiZbvQwbGXx/8xj/NrS0V6MTYEsKOr35c7w0rfxUumQYXb1gJRqkp09UPniINglC2n+y3fUmf+kICCnHKk6YVEpRh6CCTJd7WfaPySOgjb94dctUpRitLyN2Kwbd1g4YxRw5Z8Wl7qXKK2oR4O5LOD2R7DlXNLP3EC08ip2WYP1p74Bws9Jg2drGZp91164O1pswAt1DCOpD5/zTIv3VUWJ7u6gv0u2VxwY1gHC3csitK8FLKW+OrEYx6sVrZlrYipsxHKylHpRnsQjSMU7yOJ2XuOgFgPFAJ8afJUXLLF4x/Mg0d7fWZMF8uQ56W/TcLtuBiERqLZw6EGfCikZbk1bM5+q7r+oUCTT2u2S7z49j2NaUB/et3VsoA1E6DphTg7Rrz7mh1d/n2k5fkaTZXY5dZCP2B3/fSdx8Ni3GCqwC0Xy5uNeo/mCf3raUQLx0cBDyAPgVSEmOHgTBaK9PrY0zFxU0v6vqkhcryKQh4fFUfNxAIHL6nITzY0OgIBshdbmWZDe04pSTzte3KLphci1VMXz87RNFMK2oC0RQ1tg1ZPd28vP68v2PMawwywgBhzUbfl5NHcYFHXiLKM2lGnytMgcqzaOe21CdQzhshlaMi3sLfNEn2FNPUhlA3lLflKdYcjtzVWNHF8Xm+f+axRfOYI9SNtZxKYtLLW/BJlfYyWCTU0dO062O2GSrwwcR2/wnMCPGuBFC+bNe5ewB64XbHZ/QkVDC9CDF4yS33w9bvYIwnV6VE5U05F7UHFA9CgTK5yGhFd+suYarF1KCjL94RV/KkLjeoU+MmY5EJHsm6dxhD98F2z8JNDgrNl7ldeR4dI1AF5uKkzbmbASQ8Z+j9jPsnFnqEQBZoBc71BrWrr4UWqeJThK2/aHhOE0r1fp/hiIYp9geM4PDZoHtSC+I7boT1u7WSicKi+jETJen9tH3es+KcMK2+cALivqtHwsyv7eIKb89mbqew60Y7U8LxYBNCRWGJHn/MulelXZoMOMMK31CJjCcrKiteXwd6vU3y5hyx43r1w/YPT8Oj4hRY8zyCj0Toq6dKeKw75GqYJ6SbYDCp7n00rDXzEgCsRgbd7kpqwEUkHlWhoGOHCr5RXDNm4guM3j+xDXip1lT9FhU5B83j9b+e1lDAxzJaByADQYCiyIuDGsZ07wvk5cqSLF89WgGDdeH2pGApRikC3amNI5HQ+U+NFoaDq7BkhS9euMhJf/VEhIGa4TOh3w1NR7/AD87vf0wWgmhLv4aHndqbFBP5XUuZZG1mluXMRJAAW+AdB6YOkSW1PM3gJwMndAoTHLOCFfSUvzWpNBw7M/7RK7+B8J1tGDLMziFxZZ4KcsnI/p2VA3wMeT5Zn1FxqgjxATGW/iOZgIbSNH9a0h6setDtvVaKsflUPTkvVb6P6P5MiKQNLa+eznOR3MJ9sGaOlg0cFB0UtY5H03FPl9lza/UTyajB3yG1n11U7T5R0yyjBBEvIjzJcOJbadJlB1YbXAvujMOOD6o4pZSBRA8bDz1vVPuI+gtp+38k/qU3cpXHRao6tfQTH90w4JkjDI4unQa9qIUCeU9hxJ94/zt0zDgkeMVMNnaV1HuoOYDAVS99AKrtDL4jDXkjXkOWubgf45tUWnvNOpvV/W+APhVOZcR84aGbdE/6H8PO46w2xgQT/bXQaWGZKPebZyQVSTUbvqAVwmjSeb9oV8+7f9BbsqxIzOzgz1wRsipnXRUEhfiZ3ZYDMAPi73cF7uIAU/ziu6EG67KhnzTN+uZNimWUqHkJC6g3TCvgKWtz9hERCWimGdlM+GHuDpAsIn8VaIaclHZoGJQjHbpeDM/3u1utLaekVoOvPl/iNS75QcEbhLSlvE6XRVddMAx676UhaK9r9u+2bX2QEDFmkebvadVfqi2nVa2wnXeF+CO6YiVi55cqDxXvLxwsuKK/1Hrxz3hqW57qE0mMQzvSxZSqWUbz2SyyNrp838hy/KuTsB3UGIxkSZlpiURJBn15zrecaDFFrfocT9wL3a0p/zD7zNPIvSe4pxpI2u3R/ms6gKtmZltMHbjUIkw9tfs4dDfukbkrmd5kQqZCQyYOCLTkp/Ai6Vsu0o205xsmmFi4w2kIBviav8yOVSQaGMq7u2JPq5QRrSF4o8ZMNg8MRSRcKV+X5GSmZhwaCHQwoiswTRsL1E0rdWbKHH9tSlt4T+hDwuPyevOIbzn7K4DHQlz4ZIuDa3Pfd0UtWhScWnIJfs1WO8X//SARxsSZLshnHXuwlf50GTY4hMtrSbfA3C4cynL7kmmVrJ6n/eBjU4UhCKu1wuodjjBo//TJdm/UEqNFIyZW1cN5NvT0wl8wmUfEVVPBoRVzamZsbRty+LoXvYcmaYz0qRVZr3Ed/pTEOU9TzXSDX3PJuSeVBs6AFW5+c6giTJ/zae8AVjLFV7J9MzgWCtadfSmoHexPmZROTce80+Pd5mgmY/9k2yTJrMyOrviPAyHHwkwV5mn92eXQcVdrZpcjTuIcAlBh9fJrZoD97wI6pF4op17GuMvTE3hlo7TJPariz175+/9ELltFVk4NSoV9PassSQWhWs8Ep/9IhZGprWBLGPgGCu+po3yI+GIKOCc5udvVFS6w0hJjk8p2N9/bMKlzfayQ+JjqJtoJC+WYlDRn/X+JphPEEEyX49Rzl1+gqBTMz15kml+jqk2f1du68juwAkHYkytP6bj/C6MPH9pvcmC3ATW2zWwzWdzj1i/cKEQIT+ef6TeyzGMbdgxx7FuoW9Z71LgDtsthPpSDJiDPdJiSxL7ChJcrk7AIUyNiRuiNlrY3mLX+geyuKXOPCGN1+Pt2Gc7NA4NbqJPCtx/5tMePFNVaTSgvf2CwEwLvxHm+ZCMVyNviHUxfrAzFg1wgA8KLtE8IHacHqHisn0gx5PRlJfZPr6N2zJMB4RhxkRTggvADUtzVwmE3hvHzODV2aXu5lkxAiRhWqD8WOd5EYEwIuKR/3sYVu4dMt2xojoHPXS70jO+Ol9Izt8oeNxq0P86wsgtOOzRGy2UyqGpAqazbUFFah7Op3nwO1iarNArnIz1/PFHJ2YQSnMZ6gbzJuSg2RuP3fJ17cJmwkLrLz/XFkS+dlUIvdjIEMK0LOAlXYfyNNh9EPWW/9vjOjxqx7+rKSmL7RfE95tcVOHCu+tR+SOEdY9kKN4JwiRkLNjvLHEKUgzCuMktDuITFNFvz0TUo7HnNklGgWSgS2gRIFWumVXN1vf/k/z9Im2sMBuYP/V70t6QIAmUpD59/uXzSvQl/wAAF3nPB6qn0u4CYwfirQroyV6jcF1vswpE+9A91+SkN0M9USk9U3UEgj0IgfRpFMq6aKwWL0xkdH4gd/IGOIPipurjAG/Q2eG/uEyrVJEhRucM90VtdQBLDdVijwG7Zmq/XeYIMrPgPp8XAkml4Iink5/E78rQr/IEUCBUkpLC19B61+hxv/JD+d5EzVjfyIQKduILbrkteeOv8wrsCBlhUwzu3Esg1zUXI+OlC9e0FH44+aiF4SmdARuc7/hSOVFlkJ1kCdAWkdKVwWjTrGQ+nPjznK5qU5MN331oe6koTZ0a5rUNeYG0RTuDRBxrtw1D08XntYR1h37qzVN7IwzFr2y+3qtYTi6wULSJQKpOSgtz1ZywxmbQ3OGTFkBBpZHu5eJy/nNQOBdwkD9Rl++VCNOZIatOYQlsF/QUEf1xAjMLpreOygIU1vG+phQFofXOuRaILjkPpFuC0YnMGwRWQTqFdmjUxnfXTOAFn8+egtDpifNPeUKEovtYNuBwpggtc5LsPsnhh/FD/XPtFSiX6w2f7weondfS35bbhfSv0edBWfhEG6MgTJq2/5NpCmfsIKRNPV06ZOid0PZPtMGVDqP3VAy4gDP1aXmGnIoSx384tovnpoxuRErWVC3l0O5OXaIVBvvv5gAUd53k2VzK8ub08vZiINjmeRIET4jHABdk5wbYSITHcRG3A48tfRz1+5l3RhNSttXNKQqPaYL0ZHbtzHK62gANhV5RG+df29E90fcK/z2JMBSLT7E9hAxfgZFAlQvXnBKy9YBwubt0KvBVbDRlFu2xb1oX6zrb0dMYMrjkKnb6XHBPTM0w3nDvFQxNKAQ3qIbqSE2exW9YroFKstaUFFVV+iwVBrh1nMQ2HyZ2AbwoS/4VQCN98xkiNSq5WnB/a1+UXRnWKIZJ2UgGemTUicfRMasqWCreZgrd7KtkX3j2sDML+7aSOIipGNM1ZCSyG9HvA8INWMblBsKk+C/56PhFdCss/RV2SR0eP0EGpbo/IWCaSkEdh9Pm7Ix69eWGH9A1/M1IVqfytcbGTsO3OiZ6J/mdqNElHnffl8ExeSawZMlYxYBfp9lORGu0LbTiEXfdlgevfOssBA3H9kErTj9gkhI9+gTjYzDUme37o8sG/YCAPjCNBymcrIrDmNXDh+9zUlt0Lh4ehNauCfZArgBtbrCtzrLwdumqfZW750vGp0lLMGAuMtNHM+Wnn+QSu5Wvw6vWeG5WQV1zE20WMjUjUZeAyq1lARI2JbQOzB8CE9CTd9GgjBnm6lKWiPZJbT3PyquBteV6gql7Dmv2DpKINopjE66PegklU1XWENl1IeBtD6hQ0Bi/8u/GnYDEWcN/76ensIX/n2wJRZQPgc5Jl8TQzGDxIUyTMACZUpQGhfgsDZVmfK4kJkhXrbDVwIQGn2jwUZ3xPwTecwGZ6HIC+5LZx69q9W/kv3ijS7+YMpeDxRgPhtSVyYg4KaLE4DfMe2LZoY4U1dZHUB3v4dFnCWgk0EfUx64DnclAxtXDJ9eO/acAdAd4rbC1l9BNkl+XfHnhdgaG3bPF3Y+ZAw3k2cUjDQ0uZmolXzoKuqDV/CO/bx2H4wSjCaC83NDN4C1ecsk6/bSQOvuSf1i7s1+HVU/FlaxnPeCdnzhvfLRkaY2LxaKj/ON/gXPQX86wEobE/QAxiuBuXczMEaq/d0ir0F4lO0kT+O84mvQLJ+NttyvQxvsDALAwZ3NZytIOTKERASBJUCagQuzS2JG8uZqgH7aAj1vXmjXBSzBG5V/CgDzgqMV2w6byisW9NAOCvSV8uM2QHVvhMcsDCItb9aZ3ngkv/9shMLr45ennFo2dcKlF/tNvMcllWxAg8CDYIeScr2uIiL8q0YTdcT7CV0gEM8Ht1ZCjWY7ad5/kV8szq1UbJk87CPy26bwdWyopxJ72Xd0soLcVQxbHaLofp0hWveUGXuLJt3oDNduygrkdDOBTkOQJm2Qn7Bev+BXZCHItVvURfYf9qengdVKp/4aKXiSQIk7pb1coItxOAt7rmnHdjBRqehu15nz1fhFPS2f/VERqvVa/tyJBzA0Y2z6riwrCGVbvnFvFnBNOMY/g1iHVEStIAXWd3dGE8U0jEzBy/WdU3wnq7R5Fp2FVtG40vEpckRdLJGGw0+ghfevMze69dOzOPBMuPO597CVSl/TlMUY/dJnmS5FnK2gXB9BevMYN291rfjlQu7o2jnH//MKmR293yKnMg/WftNuQK3xQY/TXoUbhdDqj/SKb+J+XejA2dq3Yd5kiUHLMLciBxd0+HunLHhHRF4eeqbxD3LhPlQKJyfGeYZg7XvbLJDAyvTmj92OmuI77YccGfWMu+iv0f8pfwj8X4Q6BohaIwVeYpdUrRlhU9WGXxpMShkKTBvBGb4OPTPZWaEVtv6921L3zy9uhUb4VS0mWw7HwRt67cRRRR/ep7YF5I+qh5BG7x1s/5P2QxkmLIk5iCWKGKSCY6jW8mXEAuO4GQRXRzrDIxGsulaWIUhHNL3pxZ3MEZsRScRXvIoNAf57P7a7Qvmr7TwNCG0pl06XHE7hlymDSxWHCHKLsxIBV8QSGQlK9ddWTiVZi4+uw4WgzYLNjRqX8o4NNnLTNUy2WiDB5zce3XMiGsLd7Y94C+LV24hY2Xy5sZt0fSvYL2a4JSrp8T0OZG7Au+3exQf27a5qXsP+LzZunqivNJh9hmcyDyprMm6h1ZzpZfBgNotWT1uKsWjWTilu2sljE8bJZvqhhFHN062UoGwz1OYsR/Bre2EMyNrkBiTYk0cF+KSM5eSGhIBtknbzlASHFHcluZRvcubMhcCG8upygrUGiRCtYWlJs7HUAE1CnjNh3KyeqJMJhMciIVTorAyjZ/SSmczFbbZ3NG3qayb2fNcjOZZwfd3is8x56FhVm3xanM02ByFHE4lUPfaCm39saKtS/LyxI6cX93U1iuYpfs3UMOkdRPWBMEqSHp4aQOHOD+3I3P5gQ+XY6+LNLKw5hWXxUTvrWm8lG8oLcWjNcm7f+RYaun9zwW5W/bzQ6yXScBftYxdsZuKAAA/vI6QdsDM9Biw+VD/0xQkbNI+Y2+VTuLC2j5x3cEEkRREdig/AKFDrlflYdXxJcEzxcdBX94QNBORIumRWKZ/hUzH9VZwxaqIhdiLXbsrQ+0QtRXluSS0T4yvlkr4J1Gjxp4merbgoDncnODwgPnBg7fFIdgDqADJipcrWIp47IqVeec1qLBYjOb7rCDV28L4NvPoeUi++GUnjh9BW3CYY9oFFSJfC319N69aSU4RE9PohGvEFUwfCKiamCH/GjB7ER+rBuXPYTY/eZ853c1osHtuDjM4uiMepz0Lo7o7uPxGj6YN26LArvG+L8WZh7gRJa4XqdsnpTudv9LCMRdv1cvOFPbu5vMz4n8+jLqhSch2OySaN7II/j1sGeC8nQhRfFrcHaVrCIyKm/mLBgdUQGHENZnEt2d47Rc4ldtCivvdVTVRx+tNNB6SmJYQHOwbfeKMSPyAM2s6aYCneQ9+SB9tndDxKu+UdE1iYHlORxaLssYgtWfMZRomAggRYYkaXZUURlSjRMW8QnU7sU9i4p0a+u2N6ukDvv4XwsldgSux2KdC1R+r8G4ZzmX7aL9v907BCGzjS+F/Z6PbBDnVEyDBVzO0/itn/1t/fX0Z55/96yKPjq+GP2gkoKrQpRkOXlVYAtkJFvkNaYrK8kjgWw1oPTMPd9fThsvwfjkRMOge1BTSIqtqB6LVCyZfGD1+dcRw50HvzO6ke+Nop35MwV1JpKbxsWH3zm8QSz5tcYypUJ6hlG8cGM/7Bk4BfHANwTW0norC9NMlCJRwCQ+N4DhA3W7GJ/HS+uLdFYztITmYLnteSb7h5f3FHCUNdS5lfKwd3VvQJFPtF2ZJyz5QcCsObkyZXxc0TaaVUTt23/QGjRptauYSZsC1GPwCl9NOh95L+CX3qNZ7NF6XdnmjiETT1WmCmZwLiD4LJ6en6byZ/HvVbOrPUOUaUryDVL3HOFq3QWIa6okICndF9j0vmMkGsp+eGVuP4GQR6vk+UvdCoyDvI/1RpC1Jx9nOAD2g3Aw4qZryLF6NeJznAgVUr/fRhdAIEjdGr/A4+DxD7l3At/HpzCcFRTsjxSmF3yd1LBU9nYrkVL/naNUYEqA+pi9qdKEfa5z5ce5YVY3Ol4psZyH7A1gQG1j5bIZHaC2M/iUZ2Xldbh01GlZUSgCtSzoN+GnHasizvGpWrLrV2IH/m01d/nwtC55NkNb2wn+U4Nb6yoPAtt/+HKsWZXmpkvXOIH2ljVmPk+DD1b4TSHI5Uhx/ywGfYRQynfOv/zOj0yY/Uv416oX8JOErtnV+++d6kLCmebAfuQV+qdbrks2Geo8qvovpwlX9mahbwBvBc9AANiPffqU0VR4IMj2dyf5JJXXslM1BuWOXsu/tPvSM7MHHtteY9h5vfhj/V7r7KGG0e/+PEXqlaZXpK4sh/7l8Fr/rTXkdGCMhwLqFRXUft41faYSKgFojOTntdsM34/GmK1TVoIUngRTkJhjrjpZnemkuoEov/UYK1vuWyh1OwZO5ZBtSiXCysw9PjNJ0xP7acY9Fg3bJau7aq83iGXDijM4pu3aeBpf8j7ev86QBGySlkeTLAP73MnSA8bo2XyeXAEATb7U8XRnzq15IUUHuu7XLnmnKry/eTbSd0RRXlk4TjBCZDOtU9TkIkJzoT1NbbPMtHNVfN5bO7zQyG9rOaVtIpMx0XNWId7SF82lKR9wmNUqioFq8RcxuR/Z+Q699uXMS1BcG+vd3u+fqe3KUFpMh5fMQymLfEpbv0MDo6BncNcKj5zoSqFD6jaj+w0EjXeRZDEOWzIQ7crdVoMbbT4D+gKNcQmFkUe/sLPDjh4CNO/VFzuI6xp76lzDiZEGgqzI7q0B6zkqVT7BIrHVm98GpDO8CzpdQnEQR4n6wa7SjeE7ctUBOa/9JLP+/60rLysgf6JoMV6vW+1dFUF62LHhg4qDE8ErlXHd9KREaW6Bkad2nwqP0atsX6AliVDv450+v4YHrQdMhwUxmBv/5OP5fOFAfrUH6EMnB8zHzGlSXH/BNSo+1vPFrzTBT3g862veuMa9QDropuvt2XDZv30QxR1bxVTc04qPWE2IWHkLDdguwTCpKdNMIxCOVVzyV2xqvCoKBlOI3fdzmnxhhXzpoCt5epEuG8drMyKEWtjOM+bUymsNJ+KLVvsDRi47T3CMcfwQVBzzvC+vjke0SyjobA2no9PCLYI3cfuNmQXBcRrtDclRYopGHsYXBr6eb/DD7Hu+qkpdzvM5tNA4/dFMpe86KioSBiWw0O5gKuMrYDJo/bwjzddMHAXObTnzTo7q/ty7XIXGlcZqK+b1sX/fodRdashAN++3ktrqvqjtPOqLRhJk/qFw92bYaBZbtc8aAU9jYHB2e6k9KMMcsJQlgbb5cv1CbhWjKu7r7Pzv0r7Py6+1korcIS1N9kcDXqpAfJ3H3etW98rGBQD+UFEArkeSbizLUltqagWXt+xI+QvuqLRcZ5YhV5HUIFw2qqOFBQYWAYf1jd8JkD9vK+6PWOK5jfC+vYH5OO6kRwV3k6Y7oRaiAX4qBSr7v7B9ZfD67Yl/8KbaTU5Oqw0gI+zfRIZwi4IE+TGBE9uOhkwKzXjuLtAT8HO6jKkKzwnrDqRFO4s91GhSSeZBdmY99LCvNxe4aNLew5mNvUrhjKQ6j3n0ZtG1yL7gI0tBLBFGP0rDZfFav0UCq7aWZ6a1Gjp9UyJvhDp1sJM2QV6j56tclNUfee19VebxtOSqhkPh6XaSNpgf4OWIZcV4sXChFeSsld2y6htS/HsXrDRcQnQaVzkWRWIk57LzFnnS7CUb7tCC0HMldn1gOtYpeTqa947nVv1V+RxFdhRfvef515uSDzr6d1HFyf3fkEViOnb5iwv+9A7XKhh0J83AlyYAIcLy7LpWlYczHSU0vkQC7N8CNyBc88+kROxTFwVOMzjohGrQP1/6gPhD0C6QDXfTTEHKt/5lIaEJq/0MKAALVnFmFpeBj1OTlZ7pLWgD8GjhFd3qfY2dqduSlyjBgbvNL0tNZ2HlOBPwuXc9VrzdOzHfIbJxoTi6wu20d/AhWijNF6d+CWHHm26ORtcoe6FVZjT6sNoyVV3ePMYhUO6+Cw7e2fiyjkkAGlNRZ+Tl0g2XvQbmxxqLC1qYiutaWnggyE8SmAgK+2X5ONkzIoWrGabXfbRe0siH4nFDneBUQHx53AOadN2r7CwgMATIBS6t8NwBy+DXeW2nxKqxsoWJK7O8hj01Lw8EgKN6nHnwlrwT4DQUV8lYxBFc581NMEQdOD3o1OmcOVEDJNTiLpmwUNi6JEy18wfxXLRTXQ15zyOH1A5bBbk7eE6uBAPxmrXty6THOVvpPYGSSjojuO1L2QqwNw5RZ3IMvIOGI3jcuq6n4XlLMzCB+celUfjOdHO8xYT8p/5haxW7MQc8Xjc2zkPX9iMCe/R+I8XLSY7k5jnB6WJk6Iq5J1wtZvcp/IqUCrfTlb0kqFnLj73E0khs00QCsoGxJLp1jhdEVWqCp66mdF4Bl2t9TFC5P0GCxvN7KvFt5oOZDEh8GVIlMKX1fuCve88FbU6A0zMokZ8o5WEp7JKBoWBMnu/SNXHB+Gls3JhnzWY5hJgjEgVeDgk3aMJSU73AfJ6/bbjJIz8Zn6qakosetPsm5fMujMv6IommgUkmqb3jkUlDidlEuoDz0QoJGtgyw6Vi+/jT9NJR5tj8ZUgCizKZQtv78dQ4kyHsDUTdKpBU8EAUmTI+eimijyRp35OR0+wVi1TDfvq6Tzme7q1vtv/9kWI8lQHDRKMqxqNVtagpYjpDEMCZy9+2HYD0xT8y/WMtbzqUr3Tmy8fH4NJY0G3OeN8Y8gAL8sdk+Dcu6CkXsmdUwji5T13faUBnEt5mMxn7apjE+9CriS/hYh7PJLJD3PbENZL49KFANl+svNpO6Xv6XYp6mXXiFcLXRB93Ca23HKvRsz3m+kco+ZNFybafCwJ7QzUUq1j3zAoz6mZWi5NpWefu0LFdXzUH8Kuefddd5FoExjz10a6ZRZF0fjtMpx1qFxxQM3K4BMl/vcvRuGOUr4pagyBC+vtIavkm6NCctyi4IJqU531BthaXPn7I2M5y66ip7uxdDLFMZkXlaktR0GpWhW31xrjXGBDCYQ7DQrUSNVOiWRBghalYfeixnozOMz7YLihuMGdDrzs8QIbhxhpmctePmrJ3q4jcOjvi1vWzTX6uQy8y5rTPstXhthP3axRYAU4VE/Dnji9yk9swuaEc2FEDTmKjmwvJPnKqdMRLSDd6N1j7EkY7GDve1NOXN3PBhxP7bHD9hmGKmWgCuGvDLV2nJ1fwhY33PjExD6hlVTvSXrDt4RvjboGjwSMdc2xB4pyy+L2FCfVVqRyTMRWigFp4/+YzRmovDN8R5KgGhuojIqcVBk9Zu4e5MOqeLo6+Az1jSbZ/tlv1VVjM8meUexJ3yEcFhmaUnZKE1WHDdjh5X3tdGXFuIdqTA/jvYxqCv4x7br6tj3mQfhvQVR1oJ0SADUIeO3jUPHhBwtfeQ8OYGHgASXryGzyk6nvoB4HBvRt+PhoAfdNIwJgGJoZo3xJwru9w8RRJFdvWufCuq0u62YIPMNNwy+uqnDk5NCe37GmKpv2sTD/R3Aih/r9x3XXOkt5zU0Q64VSPrGQmGgYfLskmbt69WvYY3SV6dUEPSuVyYr09Ryz4LD4gSUvZ/06RPaC+gSbqETJ+EU5eiO/zqYUi3eOTqv2n1d0ZhNLdN71zY2XYuw4NS6FEGVYPf+QCcJJ6onOaf+8jz9o4SyzI6xv3zBKEw4AAAqj7yXRCqMi5P0AyoRNZWwIve+JTsPWSK6IaTQ2I72f0IiAECSCw2PPEDK/h93hkIE7m/NfT7Gwc9H1O3Vfhdz5+iEUcBovuitfJlQ+zSo5bchA/DbW23DoJ6DcPuAx8Ul3mHPmy7RWuBVEDwSt3YPONXtfekbPL/WiEeK2gF++8xGYyiIXZ3byRlFEE6j8R2nNjqWgQqNlBNL9a9agJRqDLesAMqZxVqbWzZdPnBnPIEna1T8SHMTE0FB/+mmZUS5zpNMlJR8CCVUWWSZP3oR9oYDWf2/mWS2eAfPa5OCxIsucvXpJOdoApJr7RG3PenW/WD9OXLubUazm4Iq3ay5ovAbUwobtxJkQqWLVE4EL3aSmrosNnD1oXJ6ICtm127+bWqx3gJ5pkz4HlQpzdx5YLGBNuc3c5EgdwH2I5KiJGWT4iDPwJ/ezz12gxW1vllikSXwVUQloV0/cpm3YPRgXcmtxcifW5KGi+XrXBeqCjYKmeM+aPUTtON7ikyQuyqa3SYazolYymgv50W5Px7QSEw7WwKbpZHzcT963YKlNUWr7DAA0AooRrpKJT0szvxCxoF62v9YU22jojOv3StMpXeh0fb3Ew/ehBAWYwTiAyn62/LX66M+LiUZL7BtVK/ir6rsxRIituZ2itPLEC7krTt4rf/2+LRuZ/4Iackb2IRD4IBMs8ba6o6kCnTb1RNaKkVGAdfR+BaehfjoInmRwwpdFiC9fNkNuu2xUfyOe/yw99X+JyejqywCBfA+gbK8euOdZEQgBt6EX4jUGNPbcdpMHI3APQBFzL4aXhGZQoY8Re+uaSeLLRBOJW87M1YuVieo3MeoswZnrBmm/vIn+eIZqHzZK44qsm1Aw+p4xI/uWMJv1hC6o6olmZ0u6rsVyGVVXHrI48Emg1Z61ciX1DSjs1AYHay+xxEoEsyxRhrX5hwsjW6PzjzXPvJ9FC7Likuo98h3K9eDJcSGphLVZclwg5ilv1M0ZgU5IcPlSE4Rd2LzNA2EC3hsxrfT04kjmfjFo9X25u3rG1TAvZOK6ln3DUwLLacc2bvoMuGT8AvcCYa2DzM/U+8AQ8xGqjwuvTpxQREAMcgY11Fre+YCIac9ZIZnUw4hw+0ZzGbviQOB5NoCQyy85URbMLrxKW67NtO2rfWauz1a5r/rLcGcU4Z7x2JZ4M1CvlzwfN//RF+Jy084PL6e8JaWo3Csl72y7//2pN95eX4Up/DMq00HKOZfR0b4OpCPM2iUGk9sFzUiVRFpnWVhF9dpt6za6L4ZU//MH3j5NX9E5kLVAORR4PL/MEGOSloCovX55aXAjiB9ENXZW1xM8aOvaqJmZ0DbOvQAwk24Jmly8KCZquoOlPFYR6cW8sWPhV48BJ/NuApKvjVOWw0Q7HvDGiO9QFbivycANKRmEBwd0BBwnRgKdmIGcw93DnD4hA5QfIJuDQ8ziN6Vzuqg/GvjxN9FPfbowph8xiictnnVW/7+MKRC3iGMutx0eRU6GTmV3DoYIxPG/ve2yEJKisGOeiUoLggb3uyC+9yCcyIMGnOzBcT3iLK6QSdoLyS1ctMc7QbwqUNmtm0dWLWHOD/WvC1ACxpro5TDPo8Nc6DjSF7hLXKgJYiBrwxhZoyWEzZNRTt/jpJnn56vO+V9FsrZp2nBgiFF/aJuB4VTVNWdi0OfakbBW/o5FPYsKx6LMc3Kt2xAjKtP1unbKvyd24L9QgrWbjYSjDAG+0wls0vaRYcbKoTu2n9CN6doeyLPOjFCAv3SEPNuxPzgceT+pIKmss2ac3mSbDWHxc93Hbgs65YPBL8ElqmKuV3ovKB0KqervUyPIeAxBB+F5c2EBRqzsbaOaA6P5RVYj8ryFU0dpyVJAd0GTeQtrSXkRGBAnP/k9ffoU/TWealCUHBvFc1bVJ8IF2NV1AxTKxhPnz0tHeZjp9rVb+GHGjKlpSO9i3H550idLhTv2g0qsgPCq/V7uCe+p3ZIFC8dsEYtW72pS1wq34MsEQ0vhJb6Cn/qe7opGeaK1fNYaXFFdOvfw3GClUSS3o1Rh2nqdSHCl49j6ydG8D3SDLDik4XLcObZLArwRxwsYag1/tWdJlYI1l1Bs6QJ333ToTlL+Fd+hjqAMmEHSR2XpiTX+LwozC2fbD0053UKFOz+/Mv2d/c/4wo+ZF3DgTFKF5x1jnx4JReKVl2OPVjaiP+KQxBmmmiu1r1Tor4gGHkKx7f92oMDLbOomNKaN/giYWgwXEY0djw0TNVQgLoV+HVDDhcgFgkCTzqI/PEgw7+xj8sedlwjNYx9mZ8p7jRqQMS4BNrSC1WZVRQzJJtJFU8vHDFXO54YZffjRc+icmcKdEPrCMRRz0Z3dG+QGSBwTSFevhXhBvJpfB/s3y+C9rv44y4E2Be44qEpCrep0EikNqThu6Nn6hjgTRTTCZzsmozUrR3FNA/QiAvGbACq29RQuG8FKe9HxUMn4ubsJYDp9mGeEO617Dknbt431aEwfy3dmG6Oj1ZWZCGH7GUsVB8pz5Chu9Bc3Mr7TaTuY5eayM6raDZkb/7LPJbxASESfuEp1FNgs6GNaWhKZQr7AabPwCaeETmGxgH0GGe1KX31S4n7nr8mxUCYw20zKtqcgVRuCIvXCvG9cdTO+3bhR+UORixdEdyoRLkn1CKQJK7D0mvOeNbfmRQ7CWbVsyUJAAvWYg3AUGapRzy0eGHpS3bScv/euXBRs/EMMYPfv8tJ8+WUU/TpG1/6gawPB+ZmSAayrSWg886RW2cN2C8EhJZENxK3weIPVGqHkR2kwHqup26d8rZCKksdywGfluauq3PMihQjIYJy0gVu2CxKnvw/AyOuY8hGXQkycmabgxnQeT2yaKhF6qId+3EjecmvbpQMO6ND3KqbfdA2M1v+O35hTGV2g+QrYrgNsyV91i1BDMRl9egATPJ73gP26vV6jAHIlISS4LBnRgxejAMwQ5iHEvcQsMp5MN5Q0N6yMvVRcyhHxZG+ybFb5ILYOOSufxS+toErsuXT/CO6AX9PhFcCmSYYOPmvUJ5Gs8Lb9wiP3Pm9LDGvEPC+wToHsxuo5Fb2MSHsMe4r1r+FC/T5/NvjBQrP1BfTVkdzRofDowSd7MT56nhuDEMqlHMoqXlyJXhM6obm39CatBehI7fzSs+/duz4FbWg46jG6gAd14oq2s0+WtA6FneCUbe5Z3mxTPPvNL3lp/Vdk9IzOP7glx2KqBnslTBDUTCl2J2IS4Di3l4wxJLXihqFvbS5Gj+2fN9CueggaVpMU0P5YF5NM7QOeRktQr6ug1Htrt+ee3Ihke7R/ixZ5uD753259UzUw3SZmln0WOa1o15wYxR1gyz7aO7pxlEUkpL5nbi3Et6beOk84olOfP/+qd+ZGhf5rowr26dFZ8WijVMpDkDEtcqAyuwDZ2DqfK7Z/KQIQuKGHDUQZgjMbWjgUx9X+6tRSM1xRCONF7ufihv24zdRJR/h7pR5fvW8JUCKRuc7ukrAexAKcj6iMgMtPZOIG35Tb9GYvBjk1GoAvwf1meLyGf0QlNccgGZhgXmCdTRbrXApNQduxbDUnScskkuwpWAbwchQKIojZG87VZyWCCmoi9iZPZ5KhlNE92Fhu1a6dO0bb/V82PEV1rswJIfXyKLLBs5Ty0viohAPRSCJIHd89gNGRaJuq6ydtA5lZUhSQ6kEBmPFoRySFnkwFJI82nntcWI65f44TNCtfo1BgZ88jYg/jTaL0DB3BMnDBC58Y38IUN3ptgNoOfeDFLr21O+OSf6cRNPmwFW6ad6zWc7GuR0PpwGg5fhilxkkgQ0yLN9hLleXB6p9PIrx5tolCp68p+6a5Bv6pYqILUzZFD0UnMOiZfPf5cBo9T3fjvnxdQA/tiFIGdvn+H/actV0skaUv4bzZegDs17vs4Wvm0LeMrax5zg9/hbzRpRRv74D2enybz2cTRwCaSnt3qUBV6/Aua04xuVzYizoqNbKpWOVvLJzkddWCGWfVs33Vz49BBWN3q7b3d0gPU4roqKD/zaZiYx55r2s67qZAzFrrLo05DW6wJvmC04dmW6RkjxViJ3Kdxlxih8zgy93e2nqpR/u7emkdWXdFoIdTGEeQC8LZiN4dK4kW2eV6uxj+H6LIcRysLs9tA0bK+7K2EIldLTgdCIdFP/cupKCl/g7Q0nljZ/uuyKHV2HkBBf9ICcGlCwZVDMZ/GODYAKhURIyKdwEGs0Ep2fNFctEGZJ5xnQ1Q9v4/NlXyMKWBoPiVYEFKr+VEg0uf/KwkKKSBmKk2Q8KT1DqLB9Bss+ztYvA9JCjRl/PDWId63NO+hT0pznBdNIXxadHcGu50f6ywF7wAk0rW8C//CMUxdX8tkHz+dJmHpVsgZivvmNw7lF5UevHskeg4e5ZG5SjuA3QlYTLL1CpK6YCAsUGxHRV7gAzFSixJkMWsKEh9W8PSnYsgixwSSbCDflEnSJaZj4XGyvBSOWsdCcJ2mU3N9muEuQHKKg7QFy60vC8ZPnjzMqqF/GUKVqPzFw2aQsUZA69HUYL5JTeQpptsbwaoOlzBru11jgU7lDt9OZI2bvrYQ1yEuhT8S0wGxpQOrumqSSyblSURZOO5eSx5qo6OgmllAVILPZjtUQF/Ic1eo4kZeMgDy1wLHM3U9KikreDPWLmYDxkcBU9u34pghobI8ewDzEKrTij1HsKxiRjAiyGKzZZhQpBOV4mPsQzbBZOlmzF9DodZ68/DMHHIoJ8S7D41PpWta3csdpP5dyWrA3DAhfgPn6MlKE8HKd+/av9BkLBwyKxph05pCmsMYUx27ByLMiVT0hRKNC2p/r3TzRzxXjFwDf5SOi+F1oPp1qPefYTbkv3rQK/xxAa5bUJ+PEv9yIm//yB/s5SDExfgwfGFE2niomPCx1WAevWBe8DodF4/bEqKyBbgmIXc/xvbqO/EOMvwFXkdLS+KKnpfp3ylJ7/LBv2GIFNbwtAdBra4KuqsxsweONzdrytMzSH6kiQ82NMLfurWK4PZPlRhH2ChRI11nH7lL8WFZ7jTcGQ1C+yztS/A1b9G/nmF2WjnezMNyRlyIZUUZOVputhVCjQ3UPsPwikTurOW4mihjIvXuLIfXcOdtCSoIYESAy4MeEr2QeemEKnxIY0bsZkB4rtsUXFnHmDXYyQm0v5VACBJdZHffOjxWy7T+vpfiOb5HOlvnQrK2B9FSz+K7nA9RodC7fjJrntaILPbZLP56O+O7GU7fb/GFQ3QbK5Eh6DLjf/ibFglIpuY0HDjrRnQ3L9Mzuq4ygzdB3ShoZxfTdKcnKiWPcVMJxZV1Uon7Ak6fOdozfF9supoRc8xfjDrQTw55OCX2cW/Np6iGz3jQapSgLXskq9b+66MGsI5z7qDx+ZMNrmkgvkyFfee7kGeUWLPecZhLj0z1tIM4hht1gDHNjjVN6vkyhzMIAiKAxqeHlq7OvPcM+Hu+vzKsPZkN8F+eLcNmU9VlCfpe0/8ZcfLioL0pC9mEeF4rRQtpOxdC1wdEdrSP0uLxUg4AEPeBOY7IkV65I00MADqQ48brSjkztLWJ1rWFgGoSBlT+2my44H810Vq6LATK0MGW1Kc03m0rH7SUVDdwy/XS2cgIHYAcyvUdbfnPR/j+8C/EPmMliKOwgSpD02eK38qCLWX5eoXQxylRAP1xl58H2LB0CwIbT0Br47K/7+zpOzEr+JBwit/TIoztSaGbk11I+cT5mNiKTh3fcjrVMKTBFjZ7XYM4t71CsVhWMuh0ePA4kmIDR7dRipoG1Rq63rG0M6DsxrmHuI70TJRPwzxKizIwPVWQ+2iN22Z/a47DnhMAO3uvlr0Uu6u7VzMUMiyzOUEHTAwx/cMBE3jPKzjf42ohxk0eQNbLGs0x20Gz5bt06qdQKBB4+L9Xm6ZhMULWiDQ8/ZuFHYw4+SxLYKBYi7cf8HkD0oIjseG/DHTrQ2jRFykOfR7s0oRZYQ9MMr+wpzVtWRGvNIIz2RvOaI/2y2OG+cpeAibyJT5bsyuvPNbuf6mYkWcw9zQcjrg+RERDZKO8IgGilbSObh6dn10mptaA5CGV2NyWMyq33A2WNtgXCOS/3xNDU1pH3cYaVWWtyjspwKVvlXrBtPXnd9IEqEWuRzhsOM2jp4lSdSW7J00E6+vYHrsQvEcIBVkBUTSKhNgmJCXKmx3fmj8eEn/7TO6otQZxzHrk3VItoaJc1QrzMp3jPeLaNtDbVLAOFSpFEGw5gOTyq3D3fgpjx8CKjrfKI9AptJ9F+j3WqO/TSBJwEsrQgZN2coe518/TpibBDkUdRyoW8Gb9SnuhVwk+AEiiaNe0W44oW5oiWL5sLZ8OIcV3K/x4esbNjQfeXwGQGo7qMLuPurHWkQU6rafita+xG8IghYmzLp/K2hsUw5D5EOVaHHR+a7GaxnHiVbZbaKQ1YfIgncTcDO9jcMn8FVM8bKZTw7Q6jJCsR2U7+DjcyMqivj+TdXAbyr2pnRydEDGvFWrRFGo5EEXLmGSsEdAUZyaYuBhDKIAAlYHczIOkm62E4DrE0vsiOJE9VXqSii5rp/FpftUWE8WQwsRhszRxI48tI3Jid8HHSkXYiwRwYNs5JkrvRI9eHf7n68bErMbXKSAHBELfQ0GPAsG7G1WKsEQgmMMCd/HPrVTXXGJOyTIHpDEL0JZMDaZkuIRuPe2j99qxQt8XPAa73szyMyrCAoWhX9DW6IumTRa7pRAb8HPaWJ9neRFCLT0BV2nZHW61FJYxXGNaAJNeQ3e+GoBscuZHv8s+hzs6aIFFuaAXRr+DpalVrgE57SC4vqORrjCU7jQRNioxlN8OFJaCq4kClhLXHRHP6ibmFAbLKQz9bX7xPSiLj/k4jmg5EGW6zQF7I50aeaXrv6xAph8QTTBxTURyULkxR5NV02AqDJVp1dVuZLII9Pwpd3JheXGmkNlCnpChrovx+BhUeyE6qzyj3MU2W9t3nPgwqpLTsy+Zkrg7A5vKMZirEnqabQrRRtz6YUvqK8HA0nqrlHcSdz1eiVUhqbrlnRdcKMAI9QSHXrs26Nl73sPjK/vU1XaFEvpbY4Qc7XTguOCvvLOJ1Fy4Df/+cb5oOF8ppZwCAogfZRSjXap9ZHL5TXRBhtWWudwof6jAQkSCnZc2Fs3VfEVBGQRlza4mvYLeQR7LwVorT3WJwOl2aw7tX21krc8+eAPhKCytwG44tELZTKhDzw6d5n/XAWuRnCo/7fgsX4d0v/tPIWtTiVHrsT1iLuB7WWWnMoPIqFU8nZJU4Iet7qslYUGoes1ikRemMKndA5fBdxPI143pgmQMdB7SvgxLacvVlJLbZ17iQghoqfRLs62PVKzmRZoVAZj0G4vTyOvEamVG/4g2HrhJphhcUaxcTkjOdA22SZDSxcg3A3vjW8eTdeH2Fqcxjlmf365uEVu+l7zjOHU8iQfWxbL51gyn/yTYZM0FnoJ9d1BZeXxxX5HPXqvZjUDdymQ35eu6GvPV98z/Co5Ev9XSPDOo1RJqb/B4cJAxDptvu0XybY72c5yNFCPx8dREqYKZChO5CJJgmn33gAtHhG0jvnby2AUI9gdGTwSKztKJZjU2rgJcfTwV5p67lOY2nGcfYUBxFNEsLhfYcgXPUeJOQgo+HSvKZunpLmwTho2dUDiwZnmgXNkN+rlpkIlzCFkQrKKRHD9Q7aCZt8eXJn+XdqzvtE2no5Gmjitmnr7FuqsfI/SAJ6WMaJDRkZs3brqRdFX6ZGjFpNAX/NLUpFwf37/m9Qx+SIsWBt4npQhPSM7vpikQWWu3T/xbBidOCUryneKIBy3CSEa87reKlXzXWSVo3hao1UOYD5XUkLUxJgRTHhTO9hZqUIGmif2nzmibIQdXzBBWxglysPqZPGBJBV+3TW7gyFwuOQ5uTVRrhkirzWnXNNScr8QGcTl5BCdUuB7RiegxC6tUrLUddiI2vJRllStdlgjtbCJbbzBmxnUX4XpXLgEbpnVaBAef7Hq5Omnfl1UF7JTxgkGFhy6Ga25vsJ6MvAIZ9uDL4qGkjzVCZavAVfFvfyfYoAJAtirSMBD0z5cnbdeFGEh6zHd9oF0ey3v8jQOKRNPjIjGEgDDJbc+a70N+D2z1zH6QjvtprKhAYiC8XWlqtByUPQaXDnl8ygnKHTlkcUQCJDQipC/Jme1QndA61z8jH2rJTb1kpvwtaVT09kO5hcdy7yJQXJM2ky7qYtISyvoN6zcBbygQG7dBLkvCbNyQUvfCU6Y1EEaU1s1O47URjbjuXLyqbmZq1Wc8qToFLRvY5u/dqgc5VXXp7DkJmH074m9t1CC+LqfnYsnSfqnNdYPCfZCXSXMoflQzAUfEoO5zxHQouDdY0OSsOEtg9sLMTQsfdBwxyUUur1GSt2IF7jpEdSd8AUksyrpYOispgyiwxfFwf7SQ816uDJQ9K/UulnpGbiPgqxfscT4WUc/yyTIDAWlPGbS4QUvQMKq89bqqRSxjKKuk9PVP4Xj9+yRsxyPS7kBHz/iahReom7gmr+aMT0SP3D9Ds3nsEM+QaDaqquyFNFIe3tUokC3RURKm3GBH5fapahsk0r5ze8yjniK/Qjr8h31rKJl79trx2kyezoM0cvPbATipac5YkQS83x+McpmIPlOPWdh7C8ab0cEZK6ckUUmMqW46hyGdTQcQZikZprC3vH2zIkqYm6qDWE6fpqXraw/OKIjgVC6FjqTmkNRdJlgH6kqRL/eU1+tJjHybg8TD6WdmzNr9EPL5uuF5Et0yT+X47bwfoffAOMF8QHGxPwzGzFAxWRO65ZnZif/QLpw7WSWkg+tOMnzap5lrYThEH61yVxEYaGeczG28wXSm82wG2K8By4J/4/PVbyQbTXKy8b8F0qcJ8qCrhqBgO2vpjekYjn3+uufucuR819jboAh1XZppf8dW5DGI9AwKLFQDBjW2ByJF62fjzaRpZ4MQIC//nYUJlt+jIbJfsYuehJLRhQUX6co9qnZCB8jjsArWpBHueGXqCuddKoolIWfp1m4ZgULxOu+ozD6nnWVKFuvL4mDI5jrePf2gyEjYtxjcJ9lt+ghH85AdzliKCJQ5TWOXKKRWkqhpSGmX2TzV1976i1RCRAVRiXzciurBYZqPARSZgHtk0yBbXk3nK+Z9XvCxljHunB/OPr8jGpL1fYXT9x81IkNwbE8WEFcIlA8KisgO472urTl9qtomJF43mlLT3mxt8mlLyTjwlRC5o/rfAAptsrWv4oBuD8mJWs1TB5Q7x0/+1nhMEyYs278V/9s7/IgTFm8As/Af7/LVZgHLEIo1EsQMTxSLzGczDg8xpQqW5Fs94kOflwsKd5kYiu6hXztbFwrI8oeCDeZVIGeDsY5F6VVzMTfnEZ5pjRLhTgMJle6nqaMpPOiwAWXfoZxYM/EG1bTuiSasIychpy9B0fu/fv+FX+4bGNcRtkheGGjBCU6n37TNmum/d9UPI0bO7Ct9B8YfLgr1FZ+hVz26SXgRgbsr4nm7msKH0Y+AhT14amI6ID4Fq5gqKo6YfmIzUWZW929dHe6++KsnY4ASb6eBKD0VPB/8oe5ecj+OYuxUn2wBw7kYlFhq4DLuIPFixhPojrF5eLUW1uDWlpfasDKQ0lVIVTz7AvdkB4AdlvHifA0shLLj+PGBsrWo4JMeFZUf6nqUsOqdt3NFqZgsqxu84Ar2v9snTXlYD5bFsFCnamRuOcB4wsZQe0O5iAHbRTe3skL64W+HBtdkUmaXfTAcOQe8jEywTPniuKY6y2hPXfUOnJoIY/NUt4ZPuLIjrR70nSZhUoxksmYoQ8sMRbuR8tWENXF05fOCmCh2Pl0rfJGxbsI8NvRaP2E2qhXxLosvZWyia/RrszzSfAS9SKQSKzvxNA57rqywcuod89l8HQZPKlo1t7L/S+Bkv3TRE+GfMX71KJ/l5iC+XKmbba+2lTWjiTQ2mQEj1GM3eRkUIU5AIKIzeBIRK0EDJaMhS4yaA25oneYQllfwyw9KZw28l3r5P1Trj6+7945a6fINRSRbk+xY0oSoFRNeAXDJVM+F63FCDbg6Lntodr4VdUhcQ9hNPZkFdvhsX7gA8Fy6v63lxifkQ2M9hYW3OLKHIMVeeT0v2anUpkbtaNEwKb7ZJYtthWOIErZ8Oe0dVFyP6Ng2gUnp+VALaZxLwCL7f+uYXlCxpvoUA6o+zbmwm2GLwaP7JOrPsInGtPDxBl2QlC2WAih71pTuxvqLml8AYb0310e1AhcZPqnBDmCv2qc5u86on22I6Jg0ODX+G0QvMo32FxHGUD1iVcGA6bB746RQ7iD2q9gMufHnBGM82S4DF+n5/399YIKeA4xWzWFfA/9/aZ4MsTutzU8jZLeIx5fj79KwVJ+mB4AjsnbnMOBJAB65ZeCW4R4MS4pF4Ssryuqo94L3iEcHkGNfwEOAcZFgbKPEnCie03AlUOg82+t6WHVtmk8EFaBY0LZ+ZekWzQSHKyC+Bv+jd2Vj8CHE8MkIqT29RIOO9Lj0opikgJUB0KH1zJjyZqaDn+XhKf4hyma7WtyExhcWZj6HMidSqYSHjf82tMnFNFnZUA1+6riYCLSX4F3aSIIKxcxSl73VOJkqevQ9vffhhJ6juuDWDbEnv1CoLcoHLCJKBiZfSCn+1oGRfzgQd18xvZKb8uSFxXSeMt5oxlQmCIOytl5xC5zpb3Ky+MdooGaWphm9jB5f2DZK3kQSz3dmtFxjVCjwxtGoagInCkCTwuuwV2ehcD0a7grteVVgrsUKWhNwQlfObIs6xO59pP/XPE2p2+Nh1TPnAquvesmtIbwEmzQZRZ0UA87Sjm8RDCTgZobRX44FHtB6AkxW5A64S8o8dwSLT84iBa/jUvADAm4OFiG6OTY+nImwYapVr9nOXS2Hp/rucF72RThxVcUGAJ6Dt33YSOCDUSDKP4y+iwzaf2TAtzEEXBXbcLfAmtuCJYV8ReJofwr3EOiLmPaP3nQxUHOijgrhl7Hhcn3edaqtaQA/R++14WzkFOfqWR11l5b2nBeDkgsUsHDbSY73xPFok7McHjy6GE4Yl5le7Ad2xBLev0VPBNdiFZmy9U7TF3hqbqsaj7NNkO4421MBXibf5cyXONobKSodo2rlf0vsidmVeUQ1DlZoWLcO3FsJYJKfmglmR8fQSAYyjHKyltLLDWlUWMsQp7TqJGj82sTqDdmlhy/ZSYIfK6nzDHbXVw6rXcWEcNpr11StJCCQWQvC2Rh9xTlxinXmbDzsdmN8bp6yg+JlcioszPPILSBd84YrDTnL6zrXA45JJAEWWLK/iSS0Vh4ne7ettG42spvXka1A7EOSlkAuEk1V0q4GWHWbBba/Qc+I0XjZkbysBuC9EfyEIfpZjTNMWFo7WThkvUu6ihv5z9HBu5P5Y9V9641kIu8nTl8AfX7IxSlAPRKs3COEWSMGo/c7zoaaoQWtVmkg5y8pXQOVPW0uKxT+01+7hLUiCMAqrwgL+sCHl0F6QQumNkA2xv4ZLVL8HOE84m16S0/XmmUSeGUhvCnUjRcRmLM087iw0NpG7J5KdBEoEEU7HzV7f8GUzaGDHdPw6nRgFlb8YVtXxM44YH39CwmCi0kncBUbkbhnraZgAuhO6K4VAYMEFyBUC1mTtuQggBQorYZpG0H+cxIxFIc8Vc0MldkKGyugaoULcdqDizkJL8qndZjvQKb3Ej0ny+EHuMuYBKPa4GOgJXMCHHuWNTWAc3VozQ8sq+ahZ9opDg6vOqjiIwhgRTAS3fXyG3PP6FAULUJrkCy7E72kIb27NMlS8UGiVXIOrxGiMqzV96UprNhVH29TnvB9qmHtMExwJVledqoEKjueZZ7DaPah6++YMrIAQUH4+IPCytDaJ4Q76QZP1qPoMwXhg7BlN0Y3Z/ICzwgvPlC/Cj8h8ywQV/5isjgivxAZWuYe6XcaD5L6o8ydIjOKDXZ4x7iwee8h1ZnySyErUI1RQDCZp1s/C8HzD7Kv0za8QLz/stUciBwIMm4S+brdtgBehrbdoyJWAG2WCY4FFbUfnLkh8oZcSeijVkR78+ZIvBxtJLJG2qnP2WTMfftyq2fYs6A9ktiTDmSSQCi1ZyPk9EKDgb3Y8ySBP2HKbYaa9eSSKX5zaP33p6guz7WZrwgy2x9h316WHzPfrM4rRzAwiblfchtGs1f5jZ+WlZm3MRyICEh512xTDEigep13E7aQn/wXkHng9hqWeXGfoiT9K3R9a3w/U1WnUzr4O3S+EwPLBBWRDW96Ac9aDWhP78zy+9QMt4G26k5zVb2ODdxxZ/1MHuq5oFglGSIASMiJ0VsPRkKwsbysYoXH4uKyLiYFgGSkwePJPiWOchgHWlYu1ViagTftCNJ9B2p30v+rmk0cmQXiR/Zz1k475eEQCSkhzbKN+3l3ykG3kQnYhAWO+bBJy8fyXqvuYfLRYq+kydD8DmrQ/zBN87IEKeiC5zmQBygoP6MlSTBiFF4P0rJU3tbnNtDrTZHHJ7JSfxSrBj5dY4ei+Bx3velLOOfZqbWzYxJ9brITD/fBBVp0giSh8dqZFl7r4iJsl6Qkr/hwXR01mLd7KKMMy+5NWQEklub+yEV/EnJXkJGp6x9d9IWN7T5T5+ZE8SUspCe2y1qZjp//FsK2H7I7FJTOMBDorpVZLp4PlnDL1yo8JgO9KzKNDEhusgTNA99EEaMBoMOs9hXs+ig8UQYasQWuTz1uXk1yTacRyHtiwGZfsiR5QiATjbN5f0qsPs25M36ujXkx+t2rSXJzWybY10N/EhcqVP9nGxniexvKeau5ZNPPwy4JvE8ttxN7GpUDtfHaL36EwcQWvHXGQlA8pdYpbwfp3Nvk6/sYx9iaUM6tt6RKv8pM+gTXPzRN8HQ+RG7xyJv/bHTH/XPlb6Ba41gwn2BiW/t8bcQiup8mItsNx29gpESOGvUVG72IaaWi0+cDcWYf8Si6Vx4xJhZ9GNVp3xtfq1HYo7mEJ9SaAwo7N25Yg+jPxVzaSkws/5hTsLLnYbwo1xCBXSl9A7HR+dzw+LT4fOlNadGdGdD2+uYPvWvN7RZ8Kk/FSOa+UnvYhZ5LKR/72ckiTCjOX1Y/ayuaLQlw0Bc8urCEb9d9rZt6QY0cN6nWofyI9Kg2QuoGl9QjcVhVsJVwa5YWHi5hYBeH3rGwRxjDjhuwbdsgPv2+oD3l8yeoYWZE7xUHNpTacjbm6JyltMxpkwkNjMklWS2SZeufVL5/IPVSD5QfXg0//sdHvZdu7IjqG+n8DCQyG1P8TEdqnmHDdptvMN7HeEorjhQg54wZz1s+SoPRsHIgbtBDSpI0ailX6Es7Ol0etwvWBXx8d8g0wF6bbQogkauvKIIUnKJ/72ZmfHuQTg5P9cJlo8iL/Goh/vUwJLnXGPXAmFtRSzWocA8ftxEL9o72881e7BKXUhruFMl9jCH2APgwDSoHEVBxEURdjcuROpW6n2JTUJUrpILca/0suNvEWdxevgZ0aygGzev6QdAsQZjDjUHpmf5iGreYqJSyBNDIPIWBNTQzV/8btjb3F+hOR3Kx2gkxxm2K6uh9IM4BPSvxEJ4dYO3ZPO5tClsTRwRbUmHqIl3Ex2ekv6Qovo/liPuIt/5My7B42CUvGLyyEYU0pmAfFV6mLWQPvqotR0eqbmOeUkOOdMz9y3qx9oFNkQ1bZwmhfZI0ZS10zxAO5+Zpu4xKk/9s8Wu9mNaZZ5xRQvNWIs2xGb/EyE7+r+60ZKQ2tRgc/FUw0XbmXyumBpAi0qbOyAc6yJ1uLhkS37TvGdS6U5lBKh8/bavTeVXXXVo/GbT9xd2dpb4Ck/iLxVl68zRMpDm3CgvEDCUQBO6slU/u1hs8xwKPs0OpTfJMZtZJL+EKH6oZyq6ZIRKLCOVk2QD+Ck6KQE/PERUgPeN6Zk8iP7pDHPEMbOcOFaekXTqEGSj41GEDfxtGjXuDEyyBaIP2JMFr76hqr6k534Q+rFDeuKAxKD8fZoiXqusMvufdkUcZk4LOGR1q4/EMfD1wpxI5VQssnyj5eZjpdUAXV7tdE2CJZbxJlr7sJ54AxN0BdYlpPFWpk/ouZliMKkbnEHIgdOdWQduVCmjmnJQ7qX+OG0WCYLuRbeT5wqFusKLLdEGVFb5oGB28CmJnoJzXsBC3Cl3Uc1+AGaiUwJDZVbK3deE3IVxcL2ZmbMinNgCCYtQQlf2+z3gvSHjwSA+GrgznxAQHH3QFXMxzXzN9SELMeQy4FcxmhGvrBMOeU/8Sv/dmARRWqzWArDEK1sl3XlGR3fLHsSxeOr/KmPCzA5Plj6Y+fi0NBZeCsn+NocnY0XiOtYn3H8e2PprZlb/PBXh+v5ekG4tjxbeQ+TE1HnpPFFwUQP7Fg0WVGwOk9wmhxjSO6BM808NwtQe673343PdqnZ5k9o1qgzDYEX/wPqpBI8jp48WW8V1PiQAI33G8ESM6KxySyRNKASV+yCJ3Z8O0bLnSQjm/kfvwvvIu4KK1upl1Vmd2brYmC2XT0nCaalxoRZpE7h3tYjnTUA8ckEO09oZDrE3yZDKOSxJmdn4VwTYkutBGIRJe3HfJiMYcGUv2lR3Rd7F1RXfQHGT4gh+tPdodOi4hTObIYFKDSRmoxBXKF6EcElBWfWRv4nZFO+52fCJMvJBtLcBB0LnKeebqHM8oowUFN2BMntNmGP1LWrG8a1oa3B6xR6d/v0aSuNcqjmjdxTBPQYs1BrZkDT/iHv0bpdKZiQpwj3O8RdfvW9+PeR80stT6KJTDqujhsvdwKIraDPWzXOKBRC4wzOE+2aFe5t6ZSerWetKO/vbRWod6vpiZbg3gM5iNIQn7qlxmF+5wiOee1t9jirGMJ+Ss610aXc6jhZLiHDXW14O895D4h1T+FAGBNiBf/kSNWDmINsk5NIHsBcsx64BwnlXp/pUU8FrcENDxCls6xJFMmki6aAWt8dZ0KzLf9hW9nu1xI0JjM4CEsJIUKTI2AI5wGzlFlk4bDI7KyszxcRWbSkcRhiw1wS3thJaIY5juY+trCx0Z59yWWcAJxrlplb1opvcTRY+NIDp0QW52HN+Jmw+RcCEr3wiFgW97YWph41ky8tS0ypwPfNgK1orbHpeqiSklxIyNOPbbvdDL1gs2HGeKwzjlWBbl741sgkrI2/jywfNMw86qXE6unlYnWJ/rX9Qct6d/TEm+XF+/795pZNx3XdcL4iE6qcEJ0I8qk7jDQ1InUeS+BMYD+A+Zrp8c230fAHF2Ci4xvJhk10F4Z0v5PZW6CDdBiVrEx8Vcm1+LcD3ud+wOVkT0jpKXIOpIzK2V9QF5UmZMb2+MpHu50vJutdZeTCm0XGV9uF+vnoXdWHwdTS9Fux5Z6c07X6UlnyqdZHJ52A/lX/ufhSSAzbA0MQJWdBQMXEVvha4iixhM9u4dKCjZDgg+94sJzUtaJMsE7LRs5FasQ+/v7oC6OS9JVWxamIHXtdLYX03RF+tlSinsU2PwuJH3xC57nrlBugZ+Ub2zCSOoKUqu/ndBZytkMMY7vETDxM8hkW7KiCwDr0vJb1yiSgP1FyP3WVgEwEMORvE28qnShZU6uZwNSt2jzXcZ5qRvHGFzUh9GzEftm+RjzoHzAwM8d8CfEvisqsZT1sAeNXs5hXCzKacRsB+1Jj/NWIlMEq4OYlqmSD19AfK0pqtcRN2TzntAz0zw6L3DVfAlZ0Ei1v1kshqwoLNhnKXtGGQCcOBuDBpV3+x6mh0y4tVmDzc0PHSTBvdhSxi+kgemBnne1TPn2v9y2lGzvsgMqH+57WBIVWXE952nSpDrkptqAXcwGIe0FKvdUDGAXNPeHnrvNdeWGx+G24ohjkEZKPAJVxK5ECZGBoj5QXAZkI4Zt6ooOSue4e088OLKxlBX2Y70mD1LEDoxGide90wsx1iAtD47S8NGThWJAqdis6DKcavUevnkXW93hhGdAjDzpHuYPfW51Pw2upiHL8gld3Qh3F+KoFym1WXw+U+hhnvvO3nUBbkUB9lx3n8W8OTSOGwtPoHdQzpI+688uegWo8WsT2I5+bmLicrSlA4qKV3B5ZwmoZUAiAGmLl25gaP5ubtXq4wibkK9E7izVRf4r6kvBFrjz0hdkBYcFAaTZRquZQigLstkZp8PcM/bMBUEfILGQpaAK0adSafeWTGE+3pCDBdarE/+fN97MzqXPPu3muk6RSXhfRLeCBqMwh+gy7nPtle1e/jldtHUp5Dxy3v4rDxH0k0FV9u+1IkBN9hdtyojhdlKa22EIME70ELETDjAKMiZP7V3xmTBYnChD5t7ceeDXOMLEvRAyQTVvg+w1/uOOd7ebwsXq+KN8hYeCvCS759lRwJ893JgvXAuqfjoBcQgaS4/btXw6lZyAuZ9WRWr9hC3PAZpu8Z2lDnbEAPZYm7wPlGi/SnWs0JjvdZEljuJ8vBgqvpi3y+Lfc/eCFW5vfd4fwJWEMl/JHjQ1r3NQEZ9JsUhZsi6FckV6UujRm/90m7KHcaKB7JVIT9/80/Jxg3VrAAsyDp9o125i+mfN5UGMrNbv8eyUfiwCNP2ziinHQHm06WAvvbksBo5dwrkHto+7qkP1erUxLB8bRd/J/GeFTo7m6EYLTPTM4zHw2f266s96CT05Btgm2Payz52H/qVUZbwLpfzHyMxsialt02+SNe7BgkcNElFlQ4E4hMUgtgycEIrRo/+aLeYovM9miElHJxA0Pd/bKnKWErbbO1gF8948/us7zUrY2Wb5Lvz9y3oSIVKUbwHvzKKoczevBv2zfag9Yj3QbhM7cO4N9muVaVk2De484mbZGmvyUBAOpCwgZqKef5LBeviIQfdZTJU/XajWw7arq4Nzb2e4mwLc2nXHmMz6xzKAFFRqTUh/9iMo7qlCnO9BxdRrYxELj9Mqj4OIM50MxNsqL1u5mONBtTtMWCQxMWrdUbJMb9MH3NDhMj1xfrzqZj2YsT1Q2wyyN/WszW9kOfxqu0gXiL4GqtHhCOvmx6tXE6aKyFKno5hG8rAt9jL/7QvBjb29ZbgQb1ONJkWW9mj46zC3nVQ9P9S/Qyl1u6G0FA/p1dvz2FXiR15nSwD6ncmxk9DcFdOA1qW62NQ2qZIDuYMAJ/mSkhZqvlgqiDSDrnaZErl5lsznhacG21TdcAwAoGHhFpO2D1rTNBXpkoCMKmIlP0MQm42clyG7ICUjCvWv6t+OL+E+cuhC5z6LgTUi4XVR8vA2Rqv/R8s9rZHYLRzYDS1qeEs6uwHVWdunv2pIba3DtX7Uk4LW1GYlcYmj/a/29fpetxRWWYr+ae9K34Ijp+5/N2bKJatnej+T98CcQUhV9t3bDArG4DmgbIEpFTKRg+zRmusUedfQ0p2PSBW4HecBByl87ikYWxBFgMmx5u974AOxIAQFwkyRqOcrC/pGodIOmv5z/TkGGGX6NDqq2aUCM3eElT+gFf4XDABLVGgluKk1BcihINbJfY/XXZGOTTRIisr3NxxWhJSsyLEnSPpk0WinU08Ipr3em5rH038KyZ6uj0tOipE8IhDjruPRIUHykLOxrRFZ7wRfDK99wqgQmWdkO8SAvzPKE6YG6LJ0PrCXqClh2UwTYFiEqJH2OsCI4RNcAeyBN3Q8pAWdDzvvxpFE5nPRVguTEps/CQYu51jmIWDAfe6YHGu/h1qwurVllbcF5Ssgux3bxV9LRtcljBlsJ+MzZwYZwiDDdy5sW08nAnMTVEJoQKN7kHmakafl6Q5EqvqrZgZmlwMaGYpSGD4v3xZTjNdwreplFs323IJLyr+ih4q9TjevPA7UXcpqKZKMX8vOwXulQEY8oJY5mb08Llfu8vrNg19CcyFME3cGyzohX/iMgmt2e5u2b0exHEw0iNGmYe79A0SqkQkGLChBYKZ+/3OhZGB9sGNk/pIr/i+2X9aV5el/rNGi93JY0GOlhIXXR23ZCJLaYKZuFFHz6bi4kYlmR7jsJZtY5rwCLFDvugvzZ/jO8nrQzYG8+lTg3lq1mAiHgQ7DNIvi1xH2wlnfGBmMw+M8EntPOfLaZvEu8ChOHZSaMWKMYXoKl4MS5Nj1urlEaey1TVOFtup23e9V1CFP10JBwO4VEmO4GxrbOJ0LCN2HowChybreHRrVOW7b1ZVUYsHMR3TgA7DAPLOZDoPnnqRtWdLeXeFJlzsx2RPA7cWX/G1/csOcTH4LKEdq500q5mFpEefexcUojI/QoIKw6XTvHYxjhU4eWHGDNTGbF3AG8S8Dz0inAOtdEOKZkJpQFfhpef/l6oFsep6IfqclK/oVmPvUdxq8xcPcF8TYMO96Qvwac46+2PdLH73QF4+nnEP/xn8TsItz8Nty30XspRIQ/TrLZzM4tGPwtBtwNFSamWzU83WuwV1PUyqSp1jUFJ/9juWa8IiajVDpFCXrQ++vSlWa6sYIWWTFKMzlMEk21f17XxkBtkiDEoaB5xX4lVH254tI2JaZxVFI4K4PIy+zcWas2IGrA36L5bcXB6W14+yWcZ0n7mPhvVL5W8yyjMHIMgM0yV7nMvPhV5s52Df0MpoN5IxsmrjwxNYp/fjAj9E/2CT0drU2iZ1QpzmMLGNzBvgPUvZM5qQpvufgHMSQMasCrAuqbgoYh46LbUIFUkaVur9EHQMb3s4UD6AUKEYPIDwcjJerfTbFhjT6TB7MpqDgMl/1rSUH1Nd4yKsetAdPpLBsQbcYDhwXgHucpvk2gB/rH8UvtfZFOXQNMvGC+efa8V8JpwHoF/Ol7zpne8AeFh5W1LG74I3UCp/M6wDtGUM5m8oUsFP7JkNG9Q4rBaircOL3im0DKDRnbZhTAAY9LV3emtLvJ6ljDtDPGsXvapN7osHNcLrgYET30F5b+oi70+IFAV6e9kCn9sk1Dr2ibzfxQ2OyvO663gjnOiiG90DLPp3imozohC04svC1bS4fNPlhmgUPrqsfydNbpBuDFLYpU3vbnEhaOVxqzHqof4hS+D0sMXae8oxKJ08HV3vevV0IuJml1Eet+60v9gl3SBO+ZA69Q5yHLc03ge+CNRz23c6nndBYpFijFS64bf5ydpsbBGaa5BhganEd4zzzJt1IQ52ikdnegMpfQakZw/lxoDN98e4EuJzG2HigiTGbj3mWngI0f0NLpT+gAQcdwwvggYwBAqm31BJ3mgFcI9LJAGAx2uYHALsXn5jM3OaGPvrJ6G9/GNwS0NB0xw0rKHHsVnkPKVs0mg7toXOwuu6yZjYY2a3tC/PedeCG1eyUKtf4kXro68eAG5aeRWDd175vWYJkhzYy+sL+bNf1tIMpeVkaHe1767v12TapOyDowdiHkf3TSJKzC5088VpoX2KZMLBUi8I3rJznR/SOkbANRndLWxeazwXqgzyzpFCK3iWBCVkaBQ7FTt9vlSzsGkmBKt3oI35hV+iLX+cfxWZeh9MQ4dLwht4JlXDZCMaQ/9Ak8Gb8G/hnfXlJD/ogXYZuZkPkbwrp3n7hNoMRDoQDgZz5OPVuVCnQ2e82CKBNPD9w5dG3jU3/z99gakvKdnn+5qRUHQfcjRmn6I+P7jJLgu1B00mKEJuyEpH8uFoxqt6JOdE3bIo715+IJTwcLd+sB5D17EYxnV3JO38t40AzSs4ez6CsQCMUKZ1waPvh4NkjddD4l6SU7c+95e2x+rUIbEauBpfeAUo8KvfTj95UMFjE5ujb5+Z83zV3PhBiMJMOs2E2oSEI5niGqzIzy3CE2BHNFuWGrsyHTsiWGjnuYHIjBSMZEP9DM4NLq7zUgBrBYf+0+1Q0khZlrROUyLOd7Sl96FHxHA+h8djAjmFFXMlDuuiw2wLJkk08WJo9fejl2SFhLnfkUmttFZFSietuGIs9rOpLMlo+fb4s6RENOjOZ/Re3p/8XjkUpep0Z0YeRjkTSkmWWlWq0a9HlJ5BnHa6pUYrgvdK4m5e75z9qgTvH52zQ5oyfWwCWu9wnSmfeBgK087ztUEiJqNn7CRcOYT9I+aJelAzeingCOEBs48HVHOExXZ3t8vd1/7d29rqtGhlpfzj5dkX80T/VmLgjsg7Itp5FhNJWc28rc6vYMKuoAHVLK0RTxl0+KYQzefItuhAj5X3ElUNdWyso9JZBLQPVNI1CzJHgu2JbA+PmJR/XScKw3iURCfgX/zpf/a+fTnuR6vtti9G3e3q5zdqihioDgTTGZOHKri20Fa+TcgRp5HtpoPAY1JzMI/SyzMmW8MCDseDDCjzRrzX/WiShaXgjCyjLE1huxudi2omD3yuFoCuWy5ALFc+UbASUqwd+tSaU4/B7AMnI/Yba8u1NjdQ1X/AMZc4K+AU3OfPrdm9xtiaWhUfqKpKe+E1/Ew/B7Ge0uSiDgWVmGKTr0no+4JZQthOJlwed749y73zK3oY9SBxkzCxQ7ap/W1orhspzd/fTRcc0BKNLBHR4b7nrjnpBBTyUKcwybAST1U96X1MbO9d2oUqYIc0NJzFR9VIMhWLiFKZJ53ftDvWBIUuxX2hfnJVwpn00RkBxXmlajzgSDzAmZwOolYiSpGa2AKIS2avTy1AvJ1WNUODrwKT1oTeSCnKDRJ35zcXADQTq4tilKij9FowUZvTFtcQBDBdISi33v3jD6VecMDj+/nC0kNxGQsZqZYTqtVqQrYNyz5jAn+/E+i4gvY9fnx6OkciYyoVQpjewr3JlUtIO2qKvdnbTiu5OqDnO6ia9q8mZfoMrnw1jb+7+/VVHWlkgdMNyKKthIFmVYcLKRwgIb5Bo4gQGf1izvan9d8yKz2Yz4JAhVMqpz233Wv8vatRncF1IfcxATh3l+ufLYr+5Yz/HPgjr0+ZpZzlgjqPwQz/TX9uPB0u/v+Apo8RsC1XValoWQvNxKhQFmYyB525fQe3zErGuEq5tui9o15l05Cnp+Jz+XwiyOFTGSgRsPFFLOIHjkDL+2gFDSnBUPHCqcI+pBMreQnm9GyCA/+BpuC/x5Jz8a6UnxDS6yjacOTPkQLPQX8pODZVJ7JpDY0Tj5eEKgXqgN6oZJrvFayy4pYr9rGQApI8ntZ5QM6rjwScHeB63ESHT6VNcrmbBQaP5/fbjEApmA+WijBUHT85esEJNKazcC9MgmGtUWfhzj/pkceywynXjGaRX6sP/2wJTIcDvQ8HXfEYy0t4K5LiCZz1SmiQrePppf78SCN5ZQ99KefPF6UdqRE9yqGIMLRycI5dPyRqqdJCUQA6kyQfehzeSYm1PgLlBQ1G5LdOCIRH4azYRuic4/UBWVKfeZe8a6wvRllUYJTn1D+vs7CPxcdL1vLAqxlcIPrxltLboQE9JoSO9aFHeLzC02vkD1FD7HW94FUEAgatkbXbe6QLk+tFwfHXk7bGRwtf4hR9890Og4Lr3lGuw6k+5kQ5YoQWBa0AbFpwbmID22wPxPsMj4gyvQ8rdF2jpmXj4ihC80VLbH874N2JnDht20tvyhS99SuKg3wdSyE0N+l4eiS3cR+7H+9YydUl/r1c1Ji90ujQOpShLovmZ+IR6bqqfq2nXiD2rx+eE5g1yxbS32WsuJ/Dl+oMUkqcMRNKVlE/wJXuqWwkXq5BIQWWU7zV8q6XGBMp9i2Apho8hyVPy9al3TyI/6ruqCScyey9N5+Iqk73h0Y/3o9b4kL6y4zsCegrLnQPCM8PyE7Am07sAV4Oi8+ZgNniQQ+HBTzv4IUYvohgciQEUJ7nfH0KJDpoQO+IJ3j+/kc+BD7TRwEHia7fWuM8iRz9hh0WcC5+qqdCsFYRIapxSHVpVazPhUlUlK65yZVjUEaBNqbOkA1lIFGgHORc2JXyRNjp7b2rNmzPgvQ54cStMTxyF2NBT9s9mWWgz29UxuppkxKpxlNxJPW84zfbU0zUx9q9ZiI3fELK4hxjmurpdCsGRURF9gSuEu+/zNtd/iBz4j6m1hC0HgoUmrpkaGwCHu4JUf7X0sYcdZ/ZybxR21RANhLO4xZ57zfXi9avT13YUdf9oy63vXcbGPhY2dIbmXEFfWAdONq10yqOAQ46MMo+qXrI7GbU4OLhOQWsmgrgcOQlYsn8/HvREaA5eOq04iNovnvjFO8PT7q/kE7jcqe4cb+qVc1AmNISS42g84g6UwV9W4ytRTiFvnFga3KXMIRPNtDDzvhOG2hQiFR3pkT5pjdbzzi7iYFJS/pGfVqNUsF4HPtsHxTyQSPjqjok4MNtEYwLx/n6dUEHecdylkT14Yyx4Jn9lI8hBBru2eXUcAm1dYDxjcoLDeUJyAF5HDY8XifrGGIoqYut+SfE5S5l6e0tslI2Vg1tAkZyNflBXCk7LYxTZ9GU86Ps91HrvmlGo5D+SLzsmQE9n4E6Vw4jkp+q2bndXb1iHViF7U7L37FRSN/ifLMMiibIovzuEcMsH1VZg3s8ibUJTulhUvSaeT9cFrFT3Jtt5b3AGz0V9H0LqlNpQDRPMznLzHjGrC3onYNC5gMTvEDAUN91Hf4y+IUfU0eLHwqheOHeU4SG4WNBL9xgO5tgV72xjug5a+X75aNsLK8vzHI/5i3tQLgnMMNDrQWsEVNzLTq4W8y1rk36WAULT92CjexW9x2mqxOxHTZHNdnIPsbT1Tpa8M0jbpHnSkU6tP8zBRhamwUUFEfRxPYkmqK5/ZRzHlYQ44FILja4DrXr19IW5orloT5/+6nmpaFJak7X4TCwP2CLU0lIX4Nd4n0LMg5ttjr2uEuunxoQg4BvXzXDhLtgSei8l2gd/HUvdvYqvzbscqYHHaHV6GBhCPa0VLd5MLartn7OSieriLA1LJSxtWS++sMgw9H+tCfxjEBZMuRKPI/c9NOJYH7Mwt8cSsYJl++pAzTs19HNHcfYK2PdH2YEZVlVonAK65bFxZkH4iDpGZP97X4Tfn6KD7bzLBPDRfG1pcC1g7PqOIJruO0B91AxmaHo16EUVVjt29SJyEhncfEu5m0K4jsgoIMPmYo6sKPrpDUtSPeizL8qzh3PK8mEc6BkhuklXktHAX4a/22x9ORudybC8LIH9FWQE+1yNZovYCvJ8P2ave7DpRMHumbEljP7JwDE7XtQejhBU+zWx1f1BSDLbnYOWWUKXk44taNXskpcdBckRRynElKKKvOhBcEDY4g4A5rL1Q8SK1rSrrxefhK00o4rRDGiHnzaHqdfWi5qfCqSwF3l5X4ZLp/yFmubr4ebk3eJ95JPiUUri2yu/kn967ZoRB/IjwO+dTrhbOM/AkDdIL43l6F2214S22QQO3jaxf7onOdz5kEgyIt8NK2dyaaT17/lzqRf/z3doQf+sV+Hz3nhqBX4teQao1MOfgs28f7JM0GFEBY6hLdyzCWo9cV1qqawP49sVBqAUf/jTV3uoBXUsGJ6JjQ+yxX44/XZawhfPf/1YMwwjZ17zGv1RkJFF5ZroFgu9Sj6fHmLUsDNuom+qPp8NtkeiM2dBYyrNCE0r5gI9MadKZhadJoYGompAEYmUKch3CQoDcqIGDlzT2jkEaYNhorM73mco7prm+ghvD2pkne3nq77FXCRp0z9Le+0P85Vx6JDamLMw2oCaleodwchp+Egl5ekuwVK68oY8ubjzurX9pRzsFLQ5K70TINi9OB9LGtMPgsby4tka6V7JGnSAwy769RVBZEKQ3ohW9wZhRs+KPe2uG0kBqUGO2C4cKZ7Y003Xr5+RQ/hCqS8+eHR2+60oXXL0/HjTFHu6uxaQ3pq6donW6jF5JxJ6UATVQMtbd2T2q9XQamlyriapiRSovCTPf4/D8ay4cqLOJuxp9WdO2E8dr7cORPbQr5my9F9Ve1/ASUtrtF1hu6dk44F4Fdmbj6xkvi0sIg6QTtbaUoo5FEdNcAnf6njkzk4QbZnD/i3lPwk8cF1Ya0dYTv+6AzOp7/bDR4kco0izB4MAqygfyOXFP+V+h9HlMZcrOZgK0kUg9W3bVCAbzhUkHhGaoqWiXsu5QUMnoUOx714qk1BnJ1/4qBABEi4Lto1nXukNeKfw39tvZE75B4e3GPfOeM5z4D+zUHqM6gAbo0EtolGr9lSYbB9AZy8xtdG2ldUtoK2UXwmSgOyohSBR15F+NmXE2P/Q87SnQriL/7xtQAJ9XdVP9see3KKdq17r4HoehXhl0CQxBDV8LIfIZU7cnPlIgK63FsxGjAo5FlzVWR0kNfNARkBJpbFY3nq18lqrd+APiARG744zP9PNwXwzNOPb5ke/gxft5fs4axftUyxRDhaa6xYxYRa4DMWkwKpBwHMSRS87dOi/2rFaBa2yZhKDZiuRaAtQuUVKOua41+NENrraJus+rC2Oq+OzD/RNjhQjivel6eVsfQevf8VOK/fzfufmF/e/35VOgYYIU6HvXn3iK4jwxj69KXT/eTwXLtlmmTyI/MlS5fv6NaTopcPS8woW5VgwwEwGYFTvflqJA+fuYJB8i6/2O5deGKbE19IrJjtxZcf5Woe61rdesXtK2pPODKqv7H2FnS8h2STy/snod5cwB0kpVhadCvpVPQR+yOU+zVwGwGO7Xk3rkX2CpHMI0zED64HEK+Ofh9J+I/fihRhpDISGPiCmcbQUEZzXHCauBUBX3RgoGKK9fc/XIn6UDiTicE7SrL8+JIDx9i/ZT1SkQ6CD0tNLe6UMdZjK8QzWznJgqefU40D5VZJVPPwHMoMegH6DTRKNs5RexgkRSWpe+3dn7cEP1XdN4GgyEgLbXC76DFzupDOxSKpkKYIygt7N3UsWlvATQMRQbgFtm2mETbfkPGVxBiMJea6SSvGdITF2RATjurCOg6GUuJ+xHAiWFALWE9oY0WsNN/aY7EiR5vTDYkYUyTlBb/0pSO2jjeAwyXDXJnIlN69c6xZqAEENM+TkEaFjBoahc3MUwXAQ6U2F/3nFQj5PrbBBJraJVVgCYuVSZqPrKt83G24i6floeI+XHx+qXowJIDttfxxTMckUFvSy5jlupvWegeD9rj5QfN0tpUtpQNWeDeZAgAcl/ueBjBuS7Qv1kbINmSmotUWdwsYHP/xm2cFY3w1LSfwEe0pcBfJK93ODYUeddtz+4hgiV3AscrS/AwMxeHB+NvjLG8PM6ITSZh35ygXXP/lLFciNmmvp0eTPsAkUcyHnPHDVo7yNID8I8Oi+SgJCyCuta05jrJh40s45u16qu3JSJ5crrtTLxQ1pYNvbXbseWagby2Q4gCWDCOgcpFEuZUprZYon1ySI0pp+fHoWBYO5SerWXNjv44MLA9ZTNA7bmP4NEOcXeCP34t+jmjZtMXHpmKuB3OtxtefVqpCkwA4t8g0CYQ4Ew4sgEaXVIIc6dN+/wN7Yq+9SFO22nBFi101x/xl2oBFV1Bex7qUQq23j67tkfpGsr1YPsX6cnK5hvDbjFTO/vIVu6cH/v0r8SGalCgMM/fm38NaCteK1+EoofdrJwhmukNj2Hs3UmFE+TOQejw7Z5FTZPMyAAB8w5RREk/s+tiym+wYeRgE/az6TY0WckAv9UxuISST123efK9iAmW6KMQa9f+IYW9u75FvnHaifeoDwtbu5XkPFxOhCC1AEg34HXzJyfbYKygnv1m1FhHKtGTHKtnFI71nD14fJHGHd5VwCbI1vtM5CpaJuXgcxKMuIBivHfNsW+AYZ4kKla+DMRmIo1qLfwwqBydzZr2PJWGaVND6XjdZMDZSKqPnVyDMscKK3TXhZMhomHpmjj8lFUSsU7wN1gb0g0W+hpJH5t9hqeCN5qP7gkrBsHLh80adtdsniQlcNmQ+2P04aregpVtfBPFHWnsQHIb+dHm9L6lTiA0SVdeTZKV6KtjKZE4QFnIuozn5/E6TitZ/itq/pHpzXDGOmqBYyevhcJIeyG0LWYyju5bXOp4x+FZ6Sv+QXIliwpFAQOR8U1I6ya0aFHB1C0vFxkcW3pTl+Zb6kr+dHjXr1pmefrs4+UstI43tCf339Vb5i1HbuB2RN00KMBiTiz+6L2dPg3e3VsZL9KjTDJm+nmOKM8E2LlnoN1Zv6pTmDPZmvqRyEG3N/iPzSfMYwgBVtzH9HRvgekZOBY0SOVihmso81Zs1wWABrTE8Vd+CZJwPR5zliFrMOCemJ8FWzF/CFW5zEn1jsL2HF1GaVfDA3XBpRQiIOSmQVkERq1bWWX7/yT3uF3IamwhadIWILfhmgrLJxc3IgqV3GM7vXkA18w1lff515t2y7XsEMqLWzXKad1dYU90nbJxwSxuexO0DMLxv6o2YVesNujUDAQ8nd592vifG8jB2u16LlWCKSHb7VuCzeCXrnbTbJRN9TqVD7vauPFf+dhCQVXxZmpYTUpC07Tc2X15EUqtKKdgMWhj9z0PNoLHEL08Ng+bj7xJjuO9msZdlHCii3aOsunU6moGMm+3TfaOt/363aLPeXBLSkeZ11xpej0nqV1KzmwtjiTpmyUXL8G1tSgBg8NL119T8mSWoo8r77K2lNS4c+k/CY3q6RwTn4wlqb7mlvRW0q+0iPOczZmtFaeGiUWzDzf9yIK/Y9UjborxnkqfAfA02o26lsP9z/yi0yNv6XnaFL0b1R3harblMmSQuYpbZhR1rIXQt/PLtFC9UqHC1sPX773HLPD5ejU+RNoUB7UT3cGY5rP4pkB9Ke2BoWptlo3DW5JWc07ob0nDdfwsEI5ZMQW95jptHQYSS5RpfVdQR8iNyEZPPaKcJE0sP1R9DcRhaBti4bIc4tV9xWW/BXQWMnrgrFQupiZifP5JoyEhgrCfkfXH5+LqxLDZPVTGdBDabvVFNACi/0PddzcAReNAMU9Htp/4QWXZNKFqtJuoq35pfzENiITu4OKjHV8ZIXWWGr9mhg7TFEy6xgGtxB60OSHAmpAvvJHN3FLHCjR6KOonzZx6+v/kjyapd8IQDV4tQaZfFavqSooC/uji+fewwx4A4W3bdfa1bKRN3cIF4W/DPHMKOZUOowcH6suVmL0r0Kb7Z4yhKDfGZNh5ztXVZhtZ2oqVlw6KxVge49ZQ4Nr/lX7lHaZUBXLq5DquVX+3RP7R/oETsyMACyEk//8Uesr/QbKxy7E/3iGqGlKYAaAh2xhAwwyuznRbfmiOIfWMJ/2ftDlIFVFhCmtxAPTZjvB6yc00wixgsiLgpypR3poziLueR9Wo+5M00NHaBwPF4kMnYvtR5mL/GU1riv6vpv2ldHaADknYQZM6udmQvTe8dp4Y/YeL9C7XWakuahO7YTNwGMfJkFH7pHt//Qq83/N/Ih0muP/NBLPxboUO5CgcYXBqj1ac6dm/4ftBnypQ8krYKjZT5CXGqDZAjkbH8F7Hx+BI9z+p3PxlJ+goR0nHK5tZ1BssR1lebF2SLbpNakW90Wv6eei3pB3ayojHhB6muzurkWnL5ed1iLxoIEUYkT4DhmEut0DZP6hWKcNwTOqltVl45sfJ+k8KR9efgIjpjFeHMRD31OYnaarkyEcynUmc+y5RnFvY7xRlMfgaV7PNtpdv3aWbNACbi8+vxAt2xv8lCXxVcvFS0voEY2gmg1lgBqOQUfDvnG/aRY4+/iyj+dcZTXog4lv7iDAKw2ep/cZWnERp3t0kIknIN3Yw9SqGrJXqpvW5vu/LC1C/RJSSDEaTVMDFGK4XH0cUh63nfjgLggMKB/M7ZakxXqfiqLUf5qThwuNNndOJ2Fmz1Pd4oMHb+nEQT4eDY51QzDvZw7inXcc8QNUqB3hksdge13uGlz6JC8TA8WBJoVRyKDoBaogyIIFz1bivkNsqfHrHbaoiuITE2uzflMoRuEm4T/pJA7XQ9Dnv/eYee/z9CEsCbvmJDMd24LDFHGC5imADvGqEAzmQe4avV40NumwFlQE1CbIO26CyzyYFf1zxjG5VgeIDgK0ArAhY+NZSBAVzdX98Q5CBgwgzAjl7BaZf/CwyQ8ri5B3U9zhi5dybf7iDFO/Ah0fB+Pbin0ACK9XjnRxFiYWjEXKF14DU28aKaZP6WOieuSl642+ylsc0VVzBEVnUb6Rxzi77vl/O576JN6tQ3deVv6j0VtueUFO87mXJNz8ocRP9CZZbQBNv5eV+7x/YDMf/Wx+4Pa69Gf6Y0tJkGdbTOZE1s/zeqfDTBY4EMZ9qUxMoIUcsg8Gi6k2vFdlwGTy1Vx6U8bWsLxUO6jzBwTekk6yAviZ/dHGRI1Nv4lWBeHGr9M3YFEKEz0cJtAr0jjQgOm913VV2oOAWXsSFsA/Sz/GtieH3lKVCjBbhjL3w4THusi4MyTont7TlygWKVRwwh1MDkzeIQ8SoCBQBZb7GpvAIXq4JdFczaX5gjkaPopoqMf1ZkEiOUbdaUkL3f7tL3/k14h0PaVnLOokA0P3VIRN29S/la5r1z7Zjn2CMNWMV2LQwcc4wIChAhRg2NRM+oVQnS4GYnPO/eLnJ6DLOXScb2U/CeEppLBE0RiVt8z5m/RUTH9QX8Gwyj5dcyYljd3v+4sM2Nz3Fhh7vDkGRxPrWBdK+B/I/3zM/sjyoCIwfkI7cHr4oRmXPm+WseI1WmkCP4trfAomYZLTFSMQqWVm6muc021S0LQsr+D0zh6kJX610jzvdTH8o3SWcvQH6DtOQ76EIxcW038ey9dtjW2vZbSTOWeJc11lggqAyoSRPDY8qgqe6+wWT0H8z/z9xVsBwY0WaBC0/VxlMp9C8tFAJaR0l1p/N6UfJ+UMsRd3YlrfJBu+7c4cbNA8bFH8mmjtFoV+ZP127+4ibifQtGzf0nMjrumLyS/P3zIwS5kMTXAYvFQN4SWGXIcJHnx8a8g53sFf8okFXFuarYS9xSIaPACy6yQPLenvmngYFTKCmbWUJn9dKCN/JfAgJyhzXF6SoxXBjv88Ii3zKSWC8exZh36GqnbuTJaQlDEz6UFl87XUW8Lctq734CQq3g3CIizrxiD63hG47GYsajTKlbb5/Jqub997VeeuWSVRc2sf/H9FJF1zMsGMBoEzyfnR6JDssxjhkyReJojHpQe6DrcGKwlNUuuZ+b3TE12pvyjM7/6B/MIpNbYC7djGLTJu3aioqM7pN3hZm0x/Gz4GKvgWCUxxFiWjEv8rOt8oVPrtmFpk9voetOIsNxAypiv7qYJIJlviggWve5IJiMGA9HdWp7dxXTob0/gPyv4l7iUdeAeZD9vetxzQy7w/nuEh6fqVEpgykJqaVuCtolX3BiKUhvZyjxkeK6ACXvxtbGhavkw4hiX/lrdK2hx/ZO3mCqLVnvt4qUwx4hkH1TCkFq3PAPt1/TfTeOZYlQchtgG3Fs4L1k77qn+l+otfAzj36m+UrL+nzZcdTxD21Z8ZYPDhBScUk9vgvP10G9pqYcDvG6OVcyGI77qccwYp2FpfAq2PzkKH08LyltiP8KFH+0uLpvO+4sTqGSQsJ/wsCVe9hCI4x3oS832JcLsn/37urYv1IXnJp1FU/Id9Elv40rv1/QTFHfXtTiQlyarf4qAk4nmkalN+qdKcJt3qNDlgtt/OFoxoJlgoV/NDHjLhpvMP5VJNdiyYUmyvtSk6+8/Cxlx9xJngbw3iFIA8frovACmowWevnZju4dGlnqjV1QhXsmZDGie8x/8Hy67XeKCXWpQwb6BM3YPb6GxSE70J98Awq/h0PYeHiWZMEueO3gXS0uT+xMaADkdF2azoR3yvHmvCWqw8H3U6PUUF1f/9qJ2ekkw3lpRF1SnrkHVcbtpHZ+HMen/fw+h7w3r0XBpn+eh9jpNcz82kEkVdx/z8Is7jKs2QM4x9JNiAQL2+CY3kXq6uF+ykYQNFygRHxPSanCw3Ozum70gKgM3J3N6eMU+TmL2vQlWShOZhIuA5LEqqZWIx8BHr6EMJj25ykaU6tW/nH1Aex/fKrTgOKvx6/PWNdRh+eQskgRtgFCxYVHY2oFj3G6rrFafVnimXWOMxx+C+HiZ/9GEpTccoHti2wWNjh4p26hmNEMG8nVH2IABBF0xYQnC48vct1vIomhLouDWBD9PBsvzHvjX9K1faZncCAtEH8IB846jJH9W07d8mNm97qj5jI0WrAxp5FTKGEbls/42YHbNu+ABxSXxv+DuedcuG6JvXI5Grkfm7CYaalY3xQ7ksu8TkYPZuKlD57IXqPlNyywP86FSRhpoSrqs7tbjw+j/uf0nCNJ5l+/tomKvZwaeau6TKvbb0xgt+vqFlrsWM+f/isQFQwuk8Uk9C/03ShjiMqs4HeYTM8v7S80egxfzvM/rGnCXkTZG9Th3yzUf911HvdwjMwH9LcMcealy6PPfeaxxcnFwVHGLKOlNcRpJGIKViM+CeGxz7GYyAO5jpPd3WsIiY2dpMs4AA4mnCb/oehSoQeYLbIQlr6P5ZLEHDlduFt2XpSdbZkE5mLB7DJLLbR32AH/xFhsPEr+nBMBkwRW8r8h5I2SNtTDQ5jPzY8P70G5d83TceowrwqSaFB8t9eDOlWInOKGaLuvfd/MEPGSwD8RgaUCAaJ3QFNoi1JHCE0V/MAeEb8Pt7FxWyTu1ARVOX8o4pCAspM5RdzJ2h+r//H79jC8RXWj92viBsN3X2CwZXNfORZAyEZagySxB53qBxDD2w4HfMu9J6MM53HaTUEcEVgwdYhM2EjZ9MTAXPdi3/DqCDcTGu1QXejt8lDElYr/Bklf9/9Cjy1FOHsY9viEJIdPTH4cvKhlxoWBJddRKPhV2Z5B/Z2K+MGLBKVswn2AuW6whw+wZIxRkgAvPcuJl4wFtsVc6vH9P9UAb9RznDYWf98oPm/Ont8N3TZJxNAjLax/0h/4H0AyTmO6y2QBjlhCq0N1hupy+9aMwgso0uqKa5YxfITET+OKAAvU6xkGUJml7ARdD9OnnbJGXzVG91hZ3llBrEPnDPu9GYFHwVCRrMzlgdlTJffWJj+DpSJRhJnYcpjYTqP3nAKS+jgNbPvnYYjraVwLRcQfZViGARV8bw/Hey7j6RriLNDsNyd80fTk0/w7H2j/KOUGjn60wiKD7P766Jza/MPp3Dg0qagkmJhdf7/Onf7I1aJzLwlvwkc1MjFjW9onGCJQTHDSfv0TEUbXz3Sj+0Y9YpmrY9nukqrWLCZ7mKIt/+mq38Kp2ICHolGElsPiwzRyZb/VwmrESe0cdjvt0iOvnM1/Fzn8+f/um0cYMjgyWcMeX1c0hrGQksQ363fe9jB89v1BONX9bZICIBb3L8ObiUIChCAGN8kn8hbOq7B3PQ5uaHCfUyi+MRql24WyAC780CT2aXXNgx9vptbvHayeIFeGTgm24VBnWV1XNc2S07GpN1rJCA56kJsVdGb957VGwsp5RYLu6pVSOFZSgiR2X9aFlmv9kaHayivOKCV8il0o+xIXJBD3++BaNqn4/n6DR8PRfhuY1p7KjowJNboGnHmlxLDcKs7O/zxqtJVJK2QX0u4tm3zB/biMhoGc2EDANin4NS40XZ5xwC3LKxfNhSk+a7OehEKbZFDgm18BT9kK+WsqhCijfNT3mnSuDAwBApTDhTGxCNLqzcS+ezMW2tkTsf5HtEyB+jnYpC58tpRg4DB7ogQ63YhgAppA+f7QOgacunf2uSKz2dp1twz0EEIxSXpkBgrTOHjqf6d0aOZjidMe4co5CaEmLatnCaMY/8e5R87P7lbNp5dwP/HyPZITy/qVV1fkOSVj7scM7PYV+iHk3aeojNqvw3DF7Rk/j+X1VDkM+EgC/1Kv/N/UV1bkg4a7cvY6+3ROVpB5QummkySzGpzGSHtBk1BlmuRVEqTjSJGfiY+xfzPCMkuawVXIYFaLFJpCQ0JEEWeus2Wm4Z+N1f2p3ktdU/Tl5NDgOps4Rk+vwCashe273Sx1NM2tNi6A1bnxC+osG3gFF35KsjfzwVWb960KVzCbqNgf6p5CXQN6RBQ1n+LfnPWxEqdnop3woseE3h0pDGPD4/uhyX0LRSolieYCxOX9okGTYCSWQtjrE6XnGaBLMECRsSHxnkrAAAyJ/0BYbr4Zt944yl9DNM4bYpENugbB6rSjBPbY8UEsHfF4P1GtylshX11nJ5GniTGuiv+gxlXntdhGldk/wmbP+oMCJO9+ePmJxv6N39q1a+Lmtn5/DdZOqyBmvuY6t85ZaVrRFO5xVIBPkqp9Jc+BO+3j+KCHsd09RR8iZ7BB71HOoUuQyF2aLmrIyM+uEJsSybPPKn5vaAT9nIU+ivlsa/1Kqwb//cpbznAVz5nGp//63QrRTgYNhoIUVziD2P0nbKG8GkyCDRugPmQE3G+op6gbxbEH1SMDmYaGKirParWqrBfQpK35k+2jMsZeGo3c3MI7DPlSWUKH1oyVi86c0kEj7Yh6MP1+dXJCp2Wy4+L4daHPZcPVmtAtotxVr2h0fLzZESWQEERG3FjszeUVryLwqgqnimnVygkvUJyRiY6CCIJZEvJ+VzJMhcGjLGZXk4w6eOygLPpqKNfVNJINVsaUXM9WcZtPnvo+lg5KXUSHUphDKRg8JmiNAFO9Om9SYJQzzsuLYDXSsqZBVyetKx7SMKljMP6RJLExWrsQgXaKbkCtoX+S8S38wEmxxWV8//Bg1BhmB+udlrOlbYiU4It6qdvgUil/nHoJ0cUjabGTIUSGhyy/pkARmKhDNc++kA/xm2L7P50+6O0VvqL13TKmNOV+f3utQgiXqWhHTQtBZ7/ph17OcO04WqWXwp2gTWTCFBNz6jNrp2jeiZ6zpW05CWJEf9qghMK5JUxrp1vL9pOp9ildRNf+g/Vg9HtmOLkq26c7RRt5ZO3i2HsY2f0tNPOho/9SV/4GzU/6lTgl2tPLHMN2g+7p4woUDjfLxcbDya9cz52qGk7ve1W1rB2kHiU8Uls6OcqI/h/8HIpivBrIwNaG95mtZaLOckTmBDDdkqbZoNPm0hD9pPw5NgzY/Hhuu0LbdJUotSXVu2+uN9tQTGfs9NOdpymjhHEwK6woarpOJTKCk/YvFwkRNJhCBlH3D8KrrLh/c/wu0q4hPlvSa2rEjeDbbAUmFetrlm2BfZjIXpOL7kOPXoeER23D8er1zJH+ojIivo4kIUEWrA+ESN5wUEtbsm83iFCOa3d6q86Y5uh+EcxgBPS80nb5xuf5BlJZQCr+7QPw60eoWg6cvAZ6I6UG+ol9mFF3QmMiht3xNU+0GqazGXXt8iugHr6Atk/cxZUs3SSFlNJ/G89K2HQpG5eN9GA+YuGhJdUvW79QeQuHVlEmOgrKjhG7/a/akKl8OaXIf1m3mxFGNqV1B6/8vA3Z03S5YbICQ7ltdLVpUzASZiSEyNch8N7t0MGmQRVgN2+Wb1JBvt7ew+174zSr7zdMzI+MqwEYZ/RrvyuarFkjhALXw1Zo9vKm+AoNaNGQ2pV8BDl0iZC/Gs9nbx/mamPy5kOeUaeb2pbjNQ2f2mcIakua23a0+0URQd9Ql+VenRid2ao6CylbWQJIaboouYmzFbBwscz9GDsusVeTRqqnt8ubfKHJbkzXzHLIoY/vQsKSb0di4grWXpgtGuZuGd7I3NqeAsXdRnP8pVtZs1cTLDVVI9ch5P5hpXjotIPMzbAFWkoNK7FuRf93Pwty08LfFVPlqIAHuXDJ/e2newjDdO8JtRbaAg/eXgSZpd/fxaI15SQ8w8rqC3Ti61rEUt+Qe6tJFpmrR/s9oz1PVG4VuzEhnBL4gaax+Mkwhyllx1JyjGQicyeh1iBnOsSXZCaJnYd8Vx9HHHVFHJV/CW0/8jwd39ry7P20hXaDArxoKJ1KQsLpbVm/DOEiZR4yDHUKTP7EdJ53qOxp6C4iQsizHV2Emwur0BMcvu2Jl0BU7lPJLp8aggTRYAmpqzQTDXebOQL7KPuCNedJVCSYlhGU7JFt+trBGY+4uBSzkr6B/dnXjlygOjBGsg7WtqbF5m+UzsKb+ANKmZgnS8BEU+EdLow1Rp2zfyyrsPl1XbvS720Rgf8hHclqkH7E/LIVvSgFh1KuxvDWs8O/ze0cyA0tyWjhVKH+6HXQTBz5WStBBsTf9oIsV5hJbIpBjFJg0eBx2IvozzU46/GcoS0qA8tE/5/+ZQW8FwtwLvPZoLd6a9oIXrUXr+p3G4nUrNSt5eHbjO983pvMfSgOFfh3wgMPFhlC47XOLfmZlTp2QUQIncrSkND9tUiIwPwly1OLHrvj7R5uAwlTr64HJUHS4l3YJrIOAdQgUMYncB3RdF+YmYQ4+ICAylaKt9qTo7CqQmJuQh7J9JAPEOBn5dUG61UTBRWRGRBYremgOxeXmAscMZ6f5ch+K00rhmcL+YqSx397HxUxKmEa+T3lrrLbsdluAK58YitTnvMrIdvRiX/mL0ki6qSoDv/sHmpo6sHBRh2bwInu/0wDXZoPQTbBSfJWDvQa0PTozmNx1COIAKdkaqiRaGJ7xg/VC3ZcZBBBuBfnNE294AXTwkn2aBIhUPq9a6thkBC9kg74LpnOGVlQWqKVViuZSaa7N/4tvk/AZWZuhI8TZ0pzMP1jVFUFMfDvFxxUxeJ2yNWb+p9v6vFXTszkRc+yHlscNRC1JYDeTgyBcKpH3wA4DX6fmMRU1HPjTm29nrJYqq+VRBbIki3c9hI6Q4XEvXXCB1rYFQsJI9O6ZedEY0f7ttK2nHBmUhHjfO95cDCbpOpbRSgEQukLbOeE7TJxVKuDl+ksSRAUJJvE6DoFOAPHdY0heixoqZlkvmlmusg15VU3xkMSiXtPWl3vrObwasRXZ0yRpFK97j9T+d+Z6qRCWlvI3AWGxp/MhIM40fKCDYMccGvtSxYV6oD56i/NMHWz4CaBzQFtHx492XJNwWCg2kZ7+dZSsm5ZVIuZLeRPQ4XV7h3nQ+yOSPHRQPLcWw9wLqUIKesFyXN6i51aG+8Ioc9HZUaci8fraTOnhXSEk66zoP/fqPiCd4PeVD/ngasiK4uAvyv/3iN6HFPsT+bNo2GuVmgtMKMxi0cv41JIWy60p24pbK/UItFszs9420p/i4kDmNRxGR6ZoamYpJDDxtjoZc45ime7nwxq0pjv9vyp12XUa4uitqDGXe7+cdUyYaWgSrgSvCrYuhfxFOhYiRlO0jQEYfoJCd6AkV4ZrC/unkUHeoMvlrGHI0ZGPI+G1DjH+o4JaJa579GBSFA9S0StkExsVdMDO36Tpl+sVv4Ar/HIzh6HU75Ku4lMA6auqL5NHFh0uPWRObAq7tUu7+KD/OjEfv63s4GwlCi9GzlbHNiN5IJRKot0tZe+9miYBsgpsrBzdommNRjdd38/V+b3jLXfTls0o3fzTIm3f4L87w0YO8PtlgnzxYsnYAJuPnZ2jAz7qrWePL4rlsOAnZHWpyx063KuHyOsJAIpoox0RCHd2hz1G0gfvoNXWsaidIyhavke9GKw978WydFjXtrmlt5SVuXF9HkODqAT2fuBUvqjeuBLEVWfHmQa53xtiUTAberHC0E/hfu7nFz3fMpP65/OMjvYXpkD+VOHHea+sFztkfssjT0Gxi7TWP1Kkxub+53iPn7mLe4+msnsfiIhW8sjzFofW7hZ5lue0vErFUBknCgln0Fe2fE0nSyAFgM7WG9aDY5WNoMjmE1AlvQ9VV6Ba19tywqZ0CfLPus9zj1UT0N9DgtSaru41rbb4keTcMxV6QJUGiy9Xv6UzKWATLIFK6SFUWvARalnCK/ODTg1PTpYRmgjJAOeGxNb677Zu2wwdPDKkCRGj4jRV3uLEBjQKCnmbePn8dPFDccXRKKyq7g3/KOxCvfBdu0PUUnOW+oLhwRJGlwRALlhASYRUnUawDSjvMmAAJm2YwQMAYAtZssEAzksLLZVlb0XkEldHkMO0dRezfSXDMHIRuFCvW2pI5o+wyTduTwTjfPIWMpR8quOAmoTBxpttSXZY5Fa1dlTE/nTK+udIgKRsWmIhD0JZCRfvMVVzK3OdxpcZTEEOJ14Xh+QndaoYMHV9DHy9QydL0GaBb0AczpwBXYr8Zr9Q0kmzfo2A0aiBvL/LF9St2YetxetHRp+LPJp4SISXgL0U3zDC76IQIMEBcy7dopNoHeW3fK3xYI4BCquYD0cbTg0Xz/m4sBKdi0KoH8tue4415hVsDLp8n4SrnCIlHrJteiCBalpfWMuP0xf/OwXOth1K6MRty5XhdY3QrRqlM3amI5BUGFo2IqHDux3UCYBEDWek5BKz2uPTOuHp7i8z0G3aG4YHRZGEi57za/xkWm1H8SxiA/jm0LfRzhFk+a46hJzgf+bwYw+BP94dehvsUEqLjsCpiBg5SO11O/2OIWPEcsMDnXcknZlHINAZrH3QISTrRVS7AzCgwH3g+rxjhIK4NwklybbkJ/953YAnkfHd19YS1SGpbK7OxsLxs4rXhUX8ufcnwUP1gTPjOZKxP8OFmzG/ljjzE+qZeVbfaugUoi24P8lSL3I1f2bVtGXLbcFMCzIdr5wRM/r9aczp/zVd23Wh1ctOEYkv07IDr++lR0qYbFAVCNps01GsNtDhOvfHcstOIZhYaTKc1IQQ5pMa4iRfiull+lcbkuLtvHvgAn+1rAl1mbX4sZ8yR7fVtVx6sOgRYUZ+b3vMOmBXFo7wZ1YoPiJ8s2xJUBlkJFDIN1YJgf541TIeiQorOveKO5dGZvEuCMHmTTpAPW0dkK02GaSkdZCh6R19TpYiKjXOqkES5SPgHFJl0Zx6qDreBZeFu7Ppq3kAmpS9lwU8c2tSmtV5TUTmKMGU0WkSj8v7Ws2IkPrshpaiwns4lVsQB/6iYJv9EUM5FUo14+T4EdVdB7InU/Zf9IUfKfW+gYMAaIBCfq5pQwql4fFtCMp4666r9S4851G434xOPy1tCIXVd/QUBU2ELoOvbg3a8wE8bOACZaqdgRqbbDM4WCbq/26iI+AkXarGYBiT6tMF9+L3y/5FRPKxuL2p+L+xekgjb/YvInlNE17zBUD45pAzuC8kRr3NljA7yHI744TxJ2AkW/rAB17BNknZ12oCLYwYIg7Kj8xFTbjYmfsgUeEYzHe+4BqCKU21kbf6els9zIRCebPscv0DYeDqtgEokLBB2AqhfWZ3fyKdRkqLVoT8jmutzEFnx3BadaorUKhfHX8tTQNjy515zAYk8zLl6MwhNf5cI7LTseSHlBsFm/CByuyKORwJ9vy2bpscN/aCUI84wP96/f0nLxj6owmFaHql35bdYUPCFeWKJVMFi+P4FG8TuL/hemqAVRCRypTjmEqFtPZtILWxof54NqN1Eslbserr1hYIcOGUoiFA2LIHI8PnesrNZdbQa9Ohu6GhAdCPYxcgtD0z5HHTki4GajdNehz3Wo/KrLkmY5bmUs73YMgef/HLak4Vc3MshADmVxQnvnH/C7CcS24CKd2M82dZE2DVRD1EVoUyph1ym3dvSVnvGxtFOJ8S6uIxQpj1B6JASurmoJEjyI9+r6NyrgiwnYa3ubiGkrP3QgRBT9KKUwBLFs2lePyavHpHreozyjiCeC1+hBrfZBKHuetJZsGGtjZiccWVLg1GuGnIaUezh4gva2nZvezdvetHfeMhHdhJkHlxuvK1thAXwCQl3jaUDHmyygIT1ky2LBTzlL+hSxeCfdpewKDD1vOEYxsBMU+89pB6RCaWJWd+GJaLmkfhWqs7Rp9gvuuQHmozIIiJ1Ir4OZIlSIvHNKhjo7gQNinPsQV3CSggqYddfufXjYrOAP1RfGv7u+8QL5oPhLYp3val4n8bMKydPckDpjT96hOYqhm9w1h5CQjgw0ImlcaOJzXcz7siSWp/CZIkpTPLQC1mf48WERsCRlNGKAHB2lZnQTlARgo4hPvulfzqOz5ptU+ARQEmJrc6MNwdDQQGE4y/VyImMaQaEpifYIf5qTZ62u4dICiAZEt5QHnNKWAfhHNd3D/L177tyD2htiDt8DDA41C/LTuQzVozl6Rlc7160h0lUTlGo8Gl1FwnGJr36Z0khqw/UqDV1a2KtJaUK8IVf4CAAOwazxGQRIu3sg/Lgsjx/rrQMCs5gAHIwFEvBppEftQ4Jb3YHdgZj5wSs06RSC/E0ejcB3iE6eZljm3T7tRH0c6tdWwjBEiJNCZUOmEiMKrC/S1GrqtHCSxucA3MStieAm4QG7ugkHTEwXCE5C63vy9GZrbhqyP2mdcqOllhMcl+xeIeqFMbGTRCFstQolsxlU/W9ArZe+gBF6jsvW/5WKlMgoYMhefNxRJ6kixAV/swc6Q1UFqWQFBumLGXlfNXaCBi4apsrpgpSGj8Og6e7ynERGZkX8wYrM52u1Hanas5OqOOpCTQgMyOnw8IWgX30WIWsIdVxLjNhBJv+Ai/y1187uSh0CENva18i2x8Hoj08puApFceiS4YT7RFAxHDvy2Ipb8bUiIVQGAkUCJVQKn3IeABKhiwAUhm4764dlI7u6A8VH6Vqg+d+pgiq7PSRaqhCaqAnPDwYrbQTb+aNo8TnqbH8/jIG/Hog997UMjpkBl7XASlg9ngvYjjJTdr2jpUvXfd9Y8wdXAAuHmeGvRX8OKXMYIV5PFHtkQX6+ItCLKylEz68+uo/Yf/S4Ti0zmCDNEDAUfN9R814D+iWP7AABEcAd2wASII7tYsi2Mm+Wjwr9ZlKXDchQUsGQzpggYyBEN4TIAzTNQAwQEevP7AweWiLpgGh4hEKTKW/IIyvT56NQaJr/w7f1Ak2v1SYhngoiitB1GX+4cgUpXJEvqc5aBK2zZCO6ukRpQBbQlMhuD9+KsOrPFVPViofQPSOgJPDBODXPZgAIjnYPBm4bqAFePANQ386WlhAAAAA==',
      videoSrc: '',
      videoChunkBase: '/videos/sky-se-gym-tak-sample',
      videoChunks: 9,
      alt: 'Sample reel poster: fictional gym interior, equipment aur workout space',
      summary:
        'Fictional local gym ke liye cinematic sample reel. Kisi real client ke liye nahi banaya gaya.',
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
    defaultTitle: 'Hindi AI UGC Video Ad Service for Local Businesses in India | Mukul Anand Bharti',
    defaultDescription:
      'Coaching, gym, cafe aur local shop ke liye Hindi AI UGC video ads — hook, script, edit. Trial ₹1,499 se. Honest AI label, fake testimonial nahi.',
    ogImage: '/og-default.svg',
  },

  pagesMeta: {
    home: {
      title: 'Hindi AI UGC Video Ad Service for Local Businesses in India | Mukul Anand Bharti',
      description:
        'Coaching institute, gym, cafe aur dukaan ke liye Hindi/Hinglish AI UGC ad videos — hook, script, edit, captions. Trial video ₹1,499, script approval pehle, honest AI label.',
    },
    work: {
      title: 'Hindi AI UGC Ad Video Samples — Coaching, Gym & Local Business | Mukul Anand Bharti',
      description:
        'Coaching demo class aur gym trial workout ke labelled sample reels dekho. Fictional businesses ke liye banaye gaye Hindi AI UGC ad samples — hook, script aur 9:16 format samajhne ke liye.',
    },
    packages: {
      title: 'Hindi Video Ad Packages & Price — ₹1,499 Trial se Shuru | Mukul Anand Bharti',
      description:
        'AI UGC ad price in India: Trial ₹1,499 (1 video), Starter ₹4,999 (3 videos), Monthly ₹9,999 (8 videos). 20–30s Hindi/Hinglish reels, captions, script approval, 1 revision.',
    },
    about: {
      title: 'About Mukul Anand Bharti — Hindi AI UGC Video Ad Creator, India',
      description:
        'Mukul Anand Bharti — Jehanabad, Bihar se building-in-public creator jo India ke local businesses ke liye honest Hindi/Hinglish AI UGC ad videos banata hai. No fake testimonials, no fake claims.',
    },
    start: {
      title: 'Apna Hindi Video Ad Shuru Karo — WhatsApp Brief | Mukul Anand Bharti',
      description:
        'Business ke liye reel banwana hai? WhatsApp par business type, city aur offer batao — ya chhota brief form bharo. Shaam ko reply, 24 ghante ke andar.',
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
