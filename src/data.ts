import { ServiceItem, PortfolioItem, TestimonialItem, WebsiteCategory } from './types';

export const CATEGORY_PRESETS: Record<WebsiteCategory, {
  nameBn: string;
  nameEn: string;
  heroTitleBn: string;
  heroTitleEn: string;
  heroSubtitleBn: string;
  heroSubtitleEn: string;
  ctaTextBn: string;
  ctaTextEn: string;
  servicesTitleBn: string;
  servicesTitleEn: string;
  portfolioTitleBn: string;
  portfolioTitleEn: string;
}> = {
  agency: {
    nameBn: 'ডিজিটাল এজেন্সি',
    nameEn: 'Digital Studio & Agency',
    heroTitleBn: 'আপনার ব্যবসাকে ডিজিটাল মাধ্যমে এগিয়ে নিয়ে যান',
    heroTitleEn: 'Elevating Brands with Modern Digital Experiences',
    heroSubtitleBn: 'আমরা আধুনিক ওয়েব ডেভেলপমেন্ট, UI/UX ডিজাইন এবং ডিজিটাল মার্কেটিং সেবা প্রদান করি আপনার বিজনেসের প্রসারের জন্য।',
    heroSubtitleEn: 'We craft high-performance websites, custom web applications, and intuitive user experiences for growing brands.',
    ctaTextBn: 'আমাদের সাথে যোগাযোগ করুন',
    ctaTextEn: 'Start a Project',
    servicesTitleBn: 'আমাদের সেবাসমূহ',
    servicesTitleEn: 'What We Deliver',
    portfolioTitleBn: 'সাম্প্রতিক কাজসমূহ',
    portfolioTitleEn: 'Selected Works',
  },
  portfolio: {
    nameBn: 'পার্সোনাল পোর্টফোলিও',
    nameEn: 'Creative Portfolio',
    heroTitleBn: 'হাই, আমি একজন ক্রিয়েটিভ ওয়েব ডেভেলপার & ডিজাইনার',
    heroTitleEn: 'Hi, I craft thoughtful digital experiences & clean code',
    heroSubtitleBn: 'আমি আধুনিক প্রযুক্তি ব্যবহার করে দ্রুতগতির, দৃষ্টিনন্দন এবং রেসপনসিভ ওয়েব অ্যাপ্লিকেশন তৈরি করি।',
    heroSubtitleEn: 'Specialized in modern frontend development, interactive design, and building scale-ready web solutions.',
    ctaTextBn: 'প্রজেক্ট দেখুন',
    ctaTextEn: 'View My Work',
    servicesTitleBn: 'আমার দক্ষতাসমূহ',
    servicesTitleEn: 'Skills & Expertise',
    portfolioTitleBn: 'আমার প্রজেক্টস',
    portfolioTitleEn: 'Featured Projects',
  },
  ecommerce: {
    nameBn: 'অনলাইন শপ',
    nameEn: 'Modern Commerce',
    heroTitleBn: 'সেরা মানের পণ্যের বিশ্বস্ত অনলাইন শপ',
    heroTitleEn: 'Discover Curated Products for Everyday Life',
    heroSubtitleBn: 'দ্রুত ডেলিভারি, সহজ পেমেন্ট এবং প্রিমিয়াম কোয়ালিটির সব আধুনিক গ্যাজেট এবং লাইফস্টাইল পণ্য।',
    heroSubtitleEn: 'Explore top quality essentials with smooth checkout, fast nationwide shipping, and 24/7 dedicated support.',
    ctaTextBn: 'এখনই কেনাকাটা করুন',
    ctaTextEn: 'Shop Collection',
    servicesTitleBn: 'আমাদের বিশেষত্ব',
    servicesTitleEn: 'Why Shop With Us',
    portfolioTitleBn: 'জনপ্রিয় পণ্যসমূহ',
    portfolioTitleEn: 'Top Trending Products',
  },
  blog: {
    nameBn: 'টেক ও লাইফস্টাইল ব্লগ',
    nameEn: 'Tech & Modern Insights',
    heroTitleBn: 'প্রযুক্তি, ডিজাইন ও উদ্ভাবনের দারুণ সব গল্প ও টিউটোরিয়াল',
    heroTitleEn: 'Thoughtful Articles on Web, Design & Emerging Tech',
    heroSubtitleBn: 'প্রতি সপ্তাহে নতুন প্রযুক্তি, কোডিং টিপস, ডিজাইন ইন্সপিরেশন এবং ফ্রিল্যান্সিং গাইডলাইন।',
    heroSubtitleEn: 'Weekly curated reads, deep tutorials, modern development patterns, and creator workflows.',
    ctaTextBn: 'আর্টিকেল পড়ুন',
    ctaTextEn: 'Read Latest Posts',
    servicesTitleBn: 'টপিক ও ক্যাটাগরি',
    servicesTitleEn: 'Popular Topics',
    portfolioTitleBn: 'সাম্প্রতিক লেখা',
    portfolioTitleEn: 'Latest Articles',
  },
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 's1',
    iconName: 'Layout',
    titleBn: 'ওয়েব ডিজাইন & ডেভেলপমেন্ট',
    titleEn: 'Web Design & Development',
    descBn: 'আধুনিক রিঅ্যাক্ট ও টেইলউইন্ড দিয়ে দ্রুতগতির, মোবাইল ফ্রেন্ডলি এবং রেসপনসিভ ওয়েবসাইট তৈরি।',
    descEn: 'Building lightning-fast, pixel-perfect, and mobile-first websites using modern React stacks.',
  },
  {
    id: 's2',
    iconName: 'Smartphone',
    titleBn: 'ইউজার এক্সপেরিয়েন্স (UI/UX)',
    titleEn: 'UI/UX Interface Design',
    descBn: 'ব্যবহারকারীদের সুবিধার্থে দৃষ্টিনন্দন ও ব্যবহারবান্ধব সহজ ইন্টারফেস ডিজাইন।',
    descEn: 'Crafting clean, accessible, and high-converting interfaces focused on user delight.',
  },
  {
    id: 's3',
    iconName: 'Zap',
    titleBn: 'পারফরম্যান্স অপটিমাইজেশন',
    titleEn: 'Speed & SEO Optimization',
    descBn: 'গুগল সার্চে র‍্যাংক করার জন্য সাইটের স্পিড এবং এসইও (SEO) অপটিমাইজেশন।',
    descEn: 'Optimizing core web vitals, accessibility, and search engine visibility for maximum reach.',
  },
  {
    id: 's4',
    iconName: 'ShieldCheck',
    titleBn: 'সিকিউরিটি & মেইনটেন্যান্স',
    titleEn: 'Security & Maintenance',
    descBn: 'সাইটের নিয়মিত ব্যাকআপ, নিরাপত্তা নিশ্চিতকরণ এবং ২৪/৭ প্রযুক্তিগত সহায়তা।',
    descEn: 'Continuous security audits, automatic backups, and dedicated ongoing maintenance.',
  },
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'p1',
    titleBn: 'ই-কমার্স ফ্যাশন স্টোর',
    titleEn: 'Aura Fashion Marketplace',
    categoryBn: 'ই-কমার্স প্ল্যাটফর্ম',
    categoryEn: 'Full-Stack E-Commerce',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    tag: 'E-Commerce',
  },
  {
    id: 'p2',
    titleBn: 'ফিনটেক ড্যাশবোর্ড ও অ্যাপ',
    titleEn: 'Nova Financial Analytics App',
    categoryBn: 'ওয়েব অ্যাপ্লিকেশন',
    categoryEn: 'Dashboard & SaaS',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    tag: 'Web App',
  },
  {
    id: 'p3',
    titleBn: 'কর্পোরেট বিজনেস পোর্টাল',
    titleEn: 'Apex Enterprise Portal',
    categoryBn: 'কর্পোরেট সাইট',
    categoryEn: 'Corporate Website',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    tag: 'Corporate',
  },
  {
    id: 'p4',
    titleBn: 'রিয়েল এস্টেট প্রপার্টি হাব',
    titleEn: 'Zenith Real Estate Finder',
    categoryBn: 'লিস্টিং ওয়েবসাইট',
    categoryEn: 'Directory & Maps',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    tag: 'Real Estate',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 't1',
    name: 'তানভীর আহমেদ',
    roleBn: 'সিইও, টেকনোবিডি',
    roleEn: 'CEO, TechnoBD Solutions',
    feedbackBn: 'ওয়েবসাইটটির ডিজাইন এবং লোডিং স্পিড অসাধারণ হয়েছে। আমাদের কাস্টমারদের এনগেজমেন্ট অনেক বৃদ্ধি পেয়েছে।',
    feedbackEn: 'The site performance and sleek design exceeded all our expectations. Highly recommended!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
  {
    id: 't2',
    name: 'ফারহানা ইসলাম',
    roleBn: 'ফাউন্ডার, স্টাইলহাউজ',
    roleEn: 'Founder, StyleHouse',
    feedbackBn: 'খুবই প্রফেশনাল এবং রেসপনসিভ কাজ। মোবাইল এবং কম্পিউটার উভয় ডিভাইসেই নিখুঁতভাবে কাজ করে।',
    feedbackEn: 'Extremely professional execution with unmatched attention to details on mobile and tablet.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
  {
    id: 't3',
    name: 'রাশেদ খান',
    roleBn: 'মার্কেটিং ডিরেক্টর, গ্লোবাল হাব',
    roleEn: 'Marketing Director, GlobalHub',
    feedbackBn: 'সময়মতো কাজ ডেলিভারি পেয়েছি এবং প্রতিটি ফিচার অত্যন্ত পরিষ্কার ও ইউজার-ফ্রেন্ডলি।',
    feedbackEn: 'Prompt turnaround, spotless code quality, and exceptional communication throughout the build.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
];
