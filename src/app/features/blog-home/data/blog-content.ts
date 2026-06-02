import { BlogPost, BriefingSignal, Category, DigestItem } from '../../../core/models/blog.models';

export const NAV_ITEMS = ['Home', 'Stories', 'Shorts', 'Build In Public'];

export const CATEGORIES: Category[] = [
  { name: 'All', count: 123 },
  { name: 'Founder Stories', count: 28 },
  { name: 'SaaS Breakdowns', count: 19 },
  { name: 'Revenue Reports', count: 34 },
  { name: 'AI Businesses', count: 16 },
];

export const BRIEFING_SIGNALS: BriefingSignal[] = [
  {
    topic: 'Shorts Angle',
    title: 'A 42-second breakdown of how solo SaaS founders find first users',
  },
  {
    topic: 'Revenue',
    title: 'What changed after a bootstrapped CRM crossed its first $10k month',
  },
  {
    topic: 'Experiment',
    title: 'The cold DM script that booked 11 founder interviews in one week',
  },
  {
    topic: 'Breakdown',
    title: 'Why a boring invoice workflow became a profitable micro-SaaS',
  },
];

export const POSTS: BlogPost[] = [
  {
    category: 'SaaS Breakdowns',
    readTime: '12 min',
    author: 'Zobby Studio',
    date: 'Jun 02',
    signal: 'Revenue Story',
    visual: 'visual-pricing',
    likes: 42,
    comments: 9,
    title: 'How a two-person SaaS team rebuilt pricing and protected product velocity',
    summary:
      'A field guide to customer tiers, cash-flow pressure, product debt, and the weekly dashboards that helped the founders make calmer decisions.',
  },
  {
    category: 'AI Businesses',
    readTime: '7 min',
    author: 'Riya Malhotra',
    date: 'Jun 01',
    signal: 'Case Study',
    visual: 'visual-ai',
    likes: 31,
    comments: 6,
    title: 'How an agency turned one AI workflow into a monthly retainer product',
    summary: 'The offer, delivery system, and client proof that made automation sellable.',
  },
  {
    category: 'Revenue Reports',
    readTime: '6 min',
    author: 'Dev Menon',
    date: 'May 30',
    signal: 'Open Numbers',
    visual: 'visual-revenue',
    likes: 28,
    comments: 4,
    title: 'A transparent look at the first 90 days of a niche SaaS revenue report',
    summary: 'Traffic, conversion, churn scares, pricing changes, and what the founder would repeat.',
  },
  {
    category: 'Founder Stories',
    readTime: '8 min',
    author: 'Nina Shah',
    date: 'May 29',
    signal: 'Interview',
    visual: 'visual-founder',
    likes: 19,
    comments: 7,
    title: 'The founder who sold enterprise pilots before the product looked ready',
    summary: 'How trust, proof, and tight onboarding beat a polished feature list.',
  },
  {
    category: 'Build In Public',
    readTime: '5 min',
    author: 'Arun Das',
    date: 'May 28',
    signal: 'Systems',
    visual: 'visual-public',
    likes: 24,
    comments: 5,
    title: 'The weekly build-in-public cadence behind a one-person product studio',
    summary: 'What to post, what to measure, and how public updates turn into warm leads.',
  },
  {
    category: 'YouTube Shorts',
    readTime: '9 min',
    author: 'Zobby Research',
    date: 'May 27',
    signal: 'Video Script',
    visual: 'visual-shorts',
    likes: 35,
    comments: 11,
    title: 'The 5-part Shorts format for turning founder stories into repeatable content',
    summary: 'Hook, conflict, metric, lesson, and CTA built for Zobby video publishing.',
  },
];

export const DIGEST_ITEMS: DigestItem[] = [
  {
    number: '01',
    title: 'SaaS pricing teardown',
    detail: 'Why one founder removed the cheapest plan and gained better customers.',
  },
  {
    number: '02',
    title: 'Founder interview queue',
    detail: 'A repeatable format for turning interviews into articles and Shorts.',
  },
  {
    number: '03',
    title: 'Revenue lens',
    detail: 'The monthly numbers worth publishing before the business looks big.',
  },
];
