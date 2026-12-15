import heroPrinterLogoImg from '../assets/images/hero_printer_sinan_logo_1797326073764.jpg';
import cardEmblemCleanImg from '../assets/images/sinan_card_emblem_clean_1797321055788.jpg';

export const HERO_PRINTER_IMAGE = heroPrinterLogoImg;

export type Lang = 'en' | 'am';

export type ServiceId =
  | 'graphic-design'
  | 'document-prep'
  | 'printing-services'
  | 'banner-design'
  | 'remote-design';

export type PortfolioCategory = 'all' | 'branding' | 'print' | 'banners';

export interface ServiceItem {
  id: ServiceId;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  description: Record<Lang, string>;
  turnaround: Record<Lang, string>;
  specs: Record<Lang, string[]>;
}

export interface PortfolioItem {
  id: string;
  title: Record<Lang, string>;
  category: Exclude<PortfolioCategory, 'all'>;
  categoryLabel: Record<Lang, string>;
  client: Record<Lang, string>;
  specs: Record<Lang, string>;
  image: string;
  fit?: 'cover' | 'contain';
  featured: boolean;
  serviceId: ServiceId;
}

export interface HeroSlide {
  id: number;
  eyebrow: Record<Lang, string>;
  headline: Record<Lang, string>;
  description: Record<Lang, string>;
  imageAlt: Record<Lang, string>;
}

export const SITE_COPY = {
  brand: {
    name: 'SINAN GRAPHICS',
    sub: 'GRAPHICS & PRINTING PRESS',
    motto: 'CREATIVITY • QUALITY • EXCELLENCE',
    footerTagline: {
      en: ['Your Vision, Our Creativity.', "Let's Bring Your Ideas to Life!"],
      am: ['ራዕይዎ፣ ፈጠራችን።', 'ሃሳብዎን ወደ ህይወት እናምጣ!'],
    },
  },
  nav: {
    home: { en: 'Home', am: 'መነሻ' },
    services: { en: 'Services', am: 'አገልግሎቶች' },
    portfolio: { en: 'Portfolio', am: 'ስራዎቻችን' },
    about: { en: 'About Us', am: 'ስለ እኛ' },
    contact: { en: 'Contact', am: 'ያግኙን' },
  },
  hero: {
    getQuote: { en: 'Get a Quote', am: 'ዋጋ ይጠይቁ' },
    exploreWork: { en: 'Explore Our Work', am: 'ስራዎቻችንን ይመልከቱ' },
  },
  sections: {
    ourServices: { en: 'Our Services', am: 'አገልግሎቶቻችን' },
    ourPortfolio: { en: 'Our Portfolio', am: 'የስራዎቻችን ናሙና' },
    portfolioSub: {
      en: 'A glimpse of our creative work',
      am: 'ከፈጠራ እና ከህትመት ስራዎቻችን በከፊል',
    },
    viewMore: { en: 'View More', am: 'ተጨማሪ ይመልከቱ' },
    aboutTitle: { en: 'About Sinan Graphics', am: 'ስለ ሲናን ግራፊክስ' },
    aboutBody: {
      en: 'SINAN GRAPHICS is a cooperative graphics design and printing press based in Dilla, Ethiopia. Open seven days a week (7:30 AM – 8:00 PM), we combine creative design, modern printing equipment, and remote digital delivery to serve individuals, businesses, schools, and organizations.',
      am: 'ሲናን ግራፊክስ በዲላ፣ ኢትዮጵያ የሚገኝ የህብረት ስራ የግራፊክስ ዲዛይን እና ማተሚያ ቤት ነው። በሳምንት ሰባት ቀናት (ከጠዋቱ 1:30 – ምሽቱ 2:00) በመስራት ለግለሰቦች፣ ለንግድ ተቋማት፣ ለትምህርት ቤቶች እና ለድርጅቶች ዘመናዊ የህትመት እና የርቀት ዲዛይን አገልግሎት ይሰጣል።',
    },
    learnMore: { en: 'Company Profile', am: 'የድርጅቱ መግለጫ' },
    workTogetherTitle: { en: "Let's Work Together!", am: 'አብረን እንስራ!' },
    workTogetherBody: {
      en: "Let's bring your ideas to life! Reach us in Dilla or remotely via Telegram @sinan500.",
      am: 'ሃሳብዎን ወደ ህይወት እናምጣ! በዲላ ወይም በቴሌግራም @sinan500 ያግኙን።',
    },
    contactUs: { en: 'Contact Us', am: 'ያግኙን' },
  },
  contactInfo: {
    location: { en: 'Dilla, Ethiopia', am: 'ዲላ፣ ኢትዮጵያ' },
    phones: ['+251 936 133 997', '+251 904 795 337'],
    hours: {
      en: 'Mon – Sun · 7:30 AM – 8:00 PM (7 Days)',
      am: 'ሰኞ – እሁድ · 7:30 AM – 8:00 PM (በሳምንት 7 ቀናት)',
    },
    socials: {
      telegram: '@sinan500',
      whatsapp: '@sinan_graphics1',
      facebook: 'Sinan Graphics',
      tiktok: 'sinan_graphics',
      youtube: 'Sinan_graphics',
    },
  },
  companyProfile: {
    visionTitle: { en: 'Vision Statement', am: 'ራዕይ' },
    vision: {
      en: 'To become a recognized, trusted, and competitive graphics design and printing service provider in Ethiopia, distinguished by creativity, professional quality, technological improvement, and customer satisfaction.',
      am: 'በኢትዮጵያ ውስጥ በፈጠራ፣ በሙያዊ ጥራት፣ በቴክኖሎጂ መሻሻል እና በደንበኛ እርካታ የታወቀ፣ የታመነ እና ተወዳዳሪ የግራፊክስ ዲዛይን እና የህትመት አገልግሎት ሰጪ መሆን።',
    },
    missionTitle: { en: 'Mission Statement', am: 'ተልዕኮ' },
    mission: {
      en: 'To provide accessible, creative, reliable, and professional graphic design and printing services that meet the communication, promotional, educational, and documentation needs of individuals and organizations.',
      am: 'የግለሰቦችን እና የድርጅቶችን የመግባቢያ፣ የማስታወቂያ፣ የትምህርት እና የሰነድ ፍላጎቶች የሚያሟሉ ተደራሽ፣ ፈጠራዊ፣ አስተማማኝ እና ሙያዊ የዲዛይን እና የህትመት አገልግሎቶችን ማቅረብ።',
    },
    valuesTitle: { en: 'Our 7 Core Values', am: '7ቱ መሰረታዊ እሴቶቻችን' },
    values: {
      en: [
        { name: 'Creativity', desc: 'Original ideas and attractive visual communication.' },
        { name: 'Quality', desc: 'Accuracy, consistency, and attention to detail.' },
        { name: 'Professionalism', desc: 'Responsible conduct and clear customer respect.' },
        { name: 'Reliability', desc: 'Projects completed responsibly to agreed requirements.' },
        { name: 'Affordability', desc: 'Accessible pricing for diverse budgets and needs.' },
        { name: 'Customer Satisfaction', desc: 'Open communication and feedback at every stage.' },
        { name: 'Teamwork', desc: 'Cooperative spirit, shared responsibility, and skill.' },
      ],
      am: [
        { name: 'ፈጠራ', desc: 'አዳዲስ ሃሳቦች እና ማራኪ የእይታ መግባቢያ ዲዛይኖች።' },
        { name: 'ጥራት', desc: 'ትክክለኛነት፣ ወጥነት እና ለዝርዝር ስራ ትኩረት።' },
        { name: 'ሙያዊነት', desc: 'ሃላፊነት የሚሰማው አሰራር እና ለደንበኛ አክብሮት።' },
        { name: 'ታማኝነት', desc: 'በስምምነቱ መሰረት ፕሮጀክቶችን በሃላፊነት ማጠናቀቅ።' },
        { name: 'ተመጣጣኝ ዋጋ', desc: 'ለተለያዩ በጀቶች እና ፍላጎቶች ተደራሽ አገልግሎት።' },
        { name: 'የደንበኛ እርካታ', desc: 'በሂደቱ ሁሉ ግልጽ መግባባት እና አስተያየት መቀበል።' },
        { name: 'የቡድን ስራ', desc: 'የህብረት ትብብር እና የጋራ ሃላፊነት።' },
      ],
    },
    segmentsTitle: { en: 'Who We Serve', am: 'የምናገለግላቸው ደንበኞች' },
    segments: {
      en: [
        'Individual Customers',
        'Small & Medium Businesses',
        'Educational Institutions',
        'Cooperatives & Organizations',
        'Entrepreneurs & Startups',
        'Event Organizers',
      ],
      am: [
        'ግለሰቦች',
        'አነስተኛ እና መካከለኛ ንግዶች',
        'የትምህርት ተቋማት',
        'የህብረት ስራ ማህበራት እና ድርጅቶች',
        'ስራ ፈጣሪዎች እና ጀማሪ ንግዶች',
        'የዝግጅት አዘጋጆች',
      ],
    },
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    eyebrow: {
      en: 'Your Vision, Our Creativity',
      am: 'ራዕይዎ፣ ፈጠራችን',
    },
    headline: {
      en: 'Design • Print • Inspire',
      am: 'ዲዛይን • ህትመት • መነሳሳት',
    },
    description: {
      en: 'SINAN GRAPHICS is a cooperative graphics design and printing press in Dilla, Ethiopia—delivering creative design, printing, banners, and document preparation.',
      am: 'ሲናን ግራፊክስ በዲላ፣ ኢትዮጵያ የሚገኝ የህብረት ስራ የግራፊክስ ዲዛይንና ማተሚያ ቤት ሲሆን የዲዛይን፣ የህትመት፣ የባነር እና የሰነድ ዝግጅት አገልግሎቶችን ይሰጣል።',
    },
    imageAlt: {
      en: 'Wide-format printer producing a vibrant banner at Sinan Graphics in Dilla',
      am: 'በሲናን ግራፊክስ ዲላ ደማቅ ባነር የሚያትም ማተሚያ ማሽን',
    },
  },
  {
    id: 1,
    eyebrow: {
      en: 'Open 7 Days · 7:30 AM – 8:00 PM',
      am: 'በሳምንት 7 ቀናት · 7:30 AM – 8:00 PM',
    },
    headline: {
      en: 'Quality • Reliability • Speed',
      am: 'ጥራት • ታማኝነት • ፍጥነት',
    },
    description: {
      en: 'Integrated design, printing, photocopying, and banner solutions supporting individuals, businesses, schools, and organizations in Dilla.',
      am: 'በዲላ ለግለሰቦች፣ ለንግድ ተቋማት፣ ለትምህርት ቤቶች እና ለድርጅቶች የተቀናጀ የዲዛይን፣ የህትመት፣ የኮፒ እና የባነር አገልግሎት እንሰጣለን።',
    },
    imageAlt: {
      en: 'Large-format production press printing vivid full-color media',
      am: 'ከፍተኛ ጥራት ያለው ሙሉ ቀለም ህትመት የሚያመርት ማሽን',
    },
  },
  {
    id: 2,
    eyebrow: {
      en: 'Remote Graphic Design · @sinan500',
      am: 'የርቀት ግራፊክስ ዲዛይን · @sinan500',
    },
    headline: {
      en: 'Create • Revise • Deliver',
      am: 'ፍጠር • አሻሽል • አቅርብ',
    },
    description: {
      en: 'Send your text, brand colors, logos, and dimensions via Telegram. Reasonable revisions are included at no extra revision cost with fast digital delivery.',
      am: 'ጽሁፍዎን፣ የብራንድ ቀለሞችዎን እና መጠኖችን በቴሌግራም ይላኩ። ያለ ተጨማሪ የማስተካከያ ክፍያ በጥራት ተዘጋጅቶ በዲጂታል ይደርስዎታል።',
    },
    imageAlt: {
      en: 'Sinan Graphics production workshop delivering wide-format prints and digital designs',
      am: 'የሲናን ግራፊክስ ህትመት እና ዲጂታል ዲዛይን ማዕከል',
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'graphic-design',
    title: { en: 'Graphic Design', am: 'ግራፊክ ዲዛይን' },
    subtitle: { en: 'Logos, branding & visual identity', am: 'ሎጎ፣ ብራንዲንግ እና የማስታወቂያ ዲዛይን' },
    description: {
      en: 'Central visual communication services including logo design, business branding, advertising graphics, posters, flyers, brochures, banners, and layout editing.',
      am: 'የሎጎ ዲዛይን፣ የንግድ ብራንዲንግ፣ የማስታወቂያ ግራፊክስ፣ ፖስተሮች፣ በራሪ ወረቀቶች፣ ብሮሹሮች እና የገጽ ቅንብር አገልግሎቶች።',
    },
    turnaround: { en: '1 – 3 Days · Free Revisions', am: '1 – 3 ቀናት · ነጻ ማስተካከያ' },
    specs: {
      en: [
        'Logo design & complete business visual identity',
        'Posters, flyers, brochures & advertising graphics',
        'Custom graphic compositions & layout arrangement',
        'Design editing & reasonable revisions at no extra fee',
      ],
      am: [
        'የሎጎ ዲዛይን እና የንግድ ተቋም የእይታ መለያ',
        'ፖስተሮች፣ በራሪ ወረቀቶች እና ብሮሹሮች',
        'ልዩ የግራፊክ ቅንብሮች እና ዝግጅት',
        'ያለ ተጨማሪ ክፍያ የደንበኛ ማስተካከያዎች',
      ],
    },
  },
  {
    id: 'document-prep',
    title: { en: 'Document Preparation', am: 'የሰነድ ዝግጅት' },
    subtitle: { en: 'Typing, formatting & print prep', am: 'ጽሁፍ፣ ቅንብር እና ለህትመት ዝግጅት' },
    description: {
      en: 'Accurate preparation and organization of academic, commercial, and institutional documents for clean printing and professional presentation.',
      am: 'ለትምህርት፣ ለንግድ እና ለተቋማት የሚያገለግሉ ሰነዶችን በጥራት መጻፍ፣ ማደራጀት እና ለህትመት ማዘጋጀት።',
    },
    turnaround: { en: 'Same Day · Mon–Sun', am: 'በእለቱ · ሰኞ–እሁድ' },
    specs: {
      en: [
        'Professional document typing & bilingual formatting',
        'Clean page arrangement & layout preparation',
        'Document proofreading, editing & print setup',
        'School, office, cooperative & startup documentation',
      ],
      am: [
        'የሰነድ ጽሁፍ እና የሁለት ቋንቋ ቅንብር',
        'የገጽ አደረጃጀት እና የአቀማመጥ ዝግጅት',
        'የሰነድ እርማት እና ለህትመት ማዘጋጀት',
        'ለትምህርት ቤቶች፣ ለቢሮዎች እና ለማህበራት',
      ],
    },
  },
  {
    id: 'printing-services',
    title: { en: 'Printing & Photocopy', am: 'ህትመት እና ፎቶኮፒ' },
    subtitle: { en: 'Fast, crisp & reliable', am: 'ፈጣን፣ ጥራት ያለው እና አስተማማኝ' },
    description: {
      en: 'Reliable printing and photocopying for personal, commercial, educational, and organizational needs—from black-and-white documents to full-color promotional materials.',
      am: 'ለግል፣ ለንግድ፣ ለትምህርት እና ለድርጅቶች ከጥቁር እና ነጭ ሰነዶች እስከ ባለቀለም የማስታወቂያ ህትመቶች ድረስ አስተማማኝ አገልግሎት።',
    },
    turnaround: { en: 'Walk-In / Same Day', am: 'በቦታው / በእለቱ' },
    specs: {
      en: [
        'Black-and-white document printing & photocopying',
        'Sharp color printing for brochures & flyers',
        'Prepared manuals, academic handouts & forms',
        'General document reproduction & volume orders',
      ],
      am: [
        'ጥቁር እና ነጭ የሰነድ ህትመት እና ፎቶኮፒ',
        'ለብሮሹሮች እና በራሪ ወረቀቶች ባለቀለም ህትመት',
        'የስልጠና ማንዋሎች እና የትምህርት ጽሁፎች',
        'ፈጣን የብዛት ሰነዶች ቅጂ እና ህትመት',
      ],
    },
  },
  {
    id: 'banner-design',
    title: { en: 'Banner Design & Print', am: 'የባነር ዲዛይን እና ህትመት' },
    subtitle: { en: 'Indoor & outdoor large banners', am: 'የውስጥ እና የውጭ ሰፊ ባነሮች' },
    description: {
      en: 'End-to-end banner production for business promotion, public communication, advertising, and events—from concept and layout review to final printing.',
      am: 'ለንግድ ማስታወቂያ፣ ለህዝብ መግለጫ እና ለዝግጅቶች ከዲዛይን ግምገማ እስከ መጨረሻው ህትመት ድረስ የተሟላ አገልግሎት።',
    },
    turnaround: { en: 'Same Day – 48 Hours', am: 'በእለቱ – 48 ሰዓት' },
    specs: {
      en: [
        'Requirement collection & custom banner layout design',
        'Layout review & adjustments before final print',
        'High-resolution wide-format banner production',
        'Indoor, outdoor, shopfront & event banner solutions',
      ],
      am: [
        'የደንበኛ ፍላጎት መሰብሰብ እና የባነር ዲዛይን ዝግጅት',
        'ከህትመት በፊት የአቀማመጥ ግምገማ እና ማስተካከያ',
        'ከፍተኛ ጥራት ያለው ሰፊ የባነር ህትመት',
        'የውስጥ፣ የውጭ እና የዝግጅት ባነሮች',
      ],
    },
  },
  {
    id: 'remote-design',
    title: { en: 'Remote Design', am: 'የርቀት ዲዛይን' },
    subtitle: { en: 'Telegram @sinan500 · Free revisions', am: 'በቴሌግራም @sinan500 · ነጻ ማስተካከያ' },
    description: {
      en: 'Convenient remote graphic design for clients anywhere. Share your text, fonts, brand colors, photos, and dimensions via Telegram and receive print-ready digital files.',
      am: 'በየትኛውም ቦታ ሆነው ጽሁፍ፣ ቀለም፣ ሎጎ እና መጠን በቴሌግራም በመላክ ዲዛይንዎን በዲጂታል መንገድ በፍጥነት ይቀበሉ።',
    },
    turnaround: { en: 'Fast Digital Delivery', am: 'ፈጣን ዲጂታል አቅርቦት' },
    specs: {
      en: [
        'Submit text, fonts, colors, logos & references via @sinan500',
        'Custom dimensions tailored to your print or social target',
        'Reasonable revisions accepted with no extra revision charges',
        'Print-ready & digital delivery via Telegram or WhatsApp',
      ],
      am: [
        'ጽሁፍ፣ ቀለም፣ ሎጎ እና መጠን በ @sinan500 ይላኩ',
        'ለህትመት ወይም ለማህበራዊ ሚዲያ በሚፈለገው መጠን ይዘጋጃል',
        'ያለ ተጨማሪ ክፍያ ተገቢ ማስተካከያዎች ይደረጋሉ',
        'በቴሌግራም ወይም በዋትስአፕ በፍጥነት ይደርስዎታል',
      ],
    },
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'sinan-notebooks',
    title: {
      en: 'Gold-Foiled Business Cards & Stationery',
      am: 'በወርቅ ፎይል የታተሙ የቢዝነስ ካርዶች እና ደብተሮች',
    },
    category: 'branding',
    categoryLabel: { en: 'Corporate Branding', am: 'የድርጅት ብራንዲንግ' },
    client: { en: 'Sinan Graphics Executive Edition', am: 'ሲናን ግራፊክስ ልዩ እትም' },
    specs: {
      en: 'Matte black soft-touch finish · Custom S-monogram gold foil stamp · Precision cut',
      am: 'ማት ጥቁር ሽፋን · ልዩ የወርቅ ፎይል ህትመት · ከፍተኛ ጥራት',
    },
    image: cardEmblemCleanImg,
    featured: true,
    serviceId: 'graphic-design',
  },
  {
    id: 'tri-fold-brochures',
    title: {
      en: 'Sinan Luxury Tri-Fold Brochure',
      am: 'የሲናን ልዩ ባለ ሶስት እጥፍ ብሮሹር',
    },
    category: 'print',
    categoryLabel: { en: 'Commercial Print', am: 'የንግድ ህትመት' },
    client: { en: 'Sinan Graphics & Printing Press', am: 'ሲናን ግራፊክስ እና ማተሚያ ቤት' },
    specs: {
      en: '250gsm satin art stock · Metallic gold & charcoal branding · Precision tri-fold',
      am: '250gsm ሳቲን ወረቀት · የወርቅና ጥቁር ብራንዲንግ · ትክክለኛ ባለ ሶስት እጥፍ ህትመት',
    },
    image: './assets/aistudio/Sinan_Graphics_Luxury_Tri-Fold_Brochure_22722038.png',
    featured: true,
    serviceId: 'printing-services',
  },
  {
    id: 'michi-heroes-square-poster',
    title: {
      en: 'Michi Heroes Square Design',
      am: 'የሚቺ ጀግኖች አደባባይ ዲዛይን',
    },
    category: 'banners',
    categoryLabel: { en: 'Poster & Signage Design', am: 'የፖስተር እና የማስታወቂያ ዲዛይን' },
    client: { en: 'Michi Heroes Square · Community Heritage', am: 'የሚቺ ጀግኖች አደባባይ' },
    specs: {
      en: 'Full-color large-format composition · Custom Amharic display typography · UV gloss print',
      am: 'ባለሙሉ ቀለም ሰፊ ዲዛይን · የአማርኛ ታይፖግራፊ · UV ግሎስ ህትመት',
    },
    image: './assets/aistudio/Screenshot__14__80e1f350.png',
    fit: 'contain',
    featured: true,
    serviceId: 'banner-design',
  },
  {
    id: 'floral-vinyl-roll',
    title: {
      en: 'High-Saturation Wide Vinyl Roll',
      am: 'ደማቅ ሰፊ የቪኒል ህትመት',
    },
    category: 'banners',
    categoryLabel: { en: 'Wide-Format Print', am: 'ሰፊ ህትመት' },
    client: { en: 'Hospitality & Event Signage', am: 'ለሆቴሎች እና ለዝግጅት ማስታወቂያ' },
    specs: {
      en: 'Vibrant wide-format output · High-density color calibration · Durable vinyl roll',
      am: 'ደማቅ ሰፊ ህትመት · ከፍተኛ የቀለም ጥራት · ጠንካራ ቪኒል',
    },
    image: './assets/images/portfolio_roses.png',
    featured: true,
    serviceId: 'banner-design',
  },
  {
    id: 'sinan-storefront-signage',
    title: {
      en: 'Sinan Graphics Storefront Branding',
      am: 'የሲናን ግራፊክስ የሱቅ ፊት ለፊት ብራንዲንግ',
    },
    category: 'branding',
    categoryLabel: { en: 'Visual Identity', am: 'የእይታ መለያ እና ታፔላ' },
    client: { en: 'Sinan Graphics, Dilla', am: 'ሲናን ግራፊክስ፣ ዲላ' },
    specs: {
      en: 'Burgundy & metallic gold fascia signage · Cooperative print studio in Dilla',
      am: 'በርገንዲ እና የወርቅ ታፔላ · በዲላ የሚገኘው የህብረት ስራ ማተሚያ ቤት',
    },
    image: './assets/images/about_storefront.png',
    featured: false,
    serviceId: 'banner-design',
  },
  {
    id: 'acacia-scenic-banner',
    title: {
      en: 'Sinan Branded Wide-Format Banner',
      am: 'የሲናን ብራንድ ሰፊ የባነር ህትመት',
    },
    category: 'print',
    categoryLabel: { en: 'Large-Format Print', am: 'ሰፊ የባነር ህትመት' },
    client: { en: 'Sinan Graphics & Regional Events', am: 'ሲናን ግራፊክስ እና የክልል ዝግጅቶች' },
    specs: {
      en: 'Wide-format color print · High-resolution logo reproduction · Event-ready finish',
      am: 'ሰፊ ባለቀለም ህትመት · ከፍተኛ ጥራት ያለው የሎጎ ህትመት · ለዝግጅቶች ዝግጁ',
    },
    image: heroPrinterLogoImg,
    featured: false,
    serviceId: 'banner-design',
  },
];
