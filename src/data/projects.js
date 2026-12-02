import tasehintaOverview from '../assets/Uploads/tasehinta-overview.png';
import tasehintaFinnish from '../assets/Uploads/tasehinta-finnish.png';
import tasehintaMark from '../assets/Uploads/tasehinta-mark.svg';
import omnidriveLogo from '../assets/Uploads/omnidrive-logo.svg';

import SmartFreelanceHub from '../assets/Uploads/Smart Freelance Hub.jpeg';
import SmartFreelanceHub2 from '../assets/Uploads/Smart Freelance Hub2.PNG';
import SmartFreelanceHub3 from '../assets/Uploads/Smart Freelance Hub3.PNG';
import AdleadVid from '../assets/Uploads/Adlead Vid.mp4';
import WSneakersVid from '../assets/Uploads/WSneakers.mp4';
import Cricket from '../assets/Uploads/Cricket.PNG';
import CricketGameplay from '../assets/Uploads/Cricket Gameplay.PNG';
import Chess from '../assets/Uploads/Chess.PNG';
import Chess1 from '../assets/Uploads/Chess1.PNG';
import CreditCard from '../assets/Uploads/Credit Card.jpeg';
import CSE465 from '../assets/Uploads/CSE465.png';
import CSE465_1 from '../assets/Uploads/CSE465 1.png';
import CSE465_2 from '../assets/Uploads/CSE465 2.png';
import CSE465Matrix from '../assets/Uploads/CSE465 confusion_matrix.png';
import CSE465History from '../assets/Uploads/CSE465 training_history.png';
import SurviveTheHorde1 from '../assets/Uploads/Survive The Horde 1.png';
import SurviveTheHorde2 from '../assets/Uploads/Survive The Horde 2.png';
import SurviveTheHorde3 from '../assets/Uploads/Survive The Horde 3.png';
import SurviveTheHorde4 from '../assets/Uploads/Survive The Horde 4.png';
import SurviveTheHorde5 from '../assets/Uploads/Survive The Horde 5.png';

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'web', label: 'Web & Cloud' },
  { id: 'games', label: 'Games' },
];

export const PROJECTS = [
  {
    id: 'tasehinta',
    title: 'Tasehinta',
    subtitle: 'Finnish Imbalance Price Forecasting & Decision Dashboard',
    eyebrow: 'Winner · Turku Energia Challenge · Since AI 2026',
    badge: '1st Place · Top 5 Finalist',
    category: 'ai',
    featured: true,
    featuredSize: 'hero',
    year: '2026',
    logo: tasehintaMark,
    summary:
      'Forecasts Finnish electricity imbalance prices 10 hours ahead in 15-minute intervals—predicting median price, 80% uncertainty range, balancing direction, spike risk, and key drivers before breakaways happen.',
    highlights: [
      '36.7% better than organisers’ baseline (40.2 €/MWh median error vs 66.2 €/MWh)',
      'Passed 21/21 strict temporal leakage tests with zero validator errors or warnings',
      'Live React 19 + LightGBM dashboard with historical hour-by-hour replay',
    ],
    metrics: [
      { value: '36.7%', label: 'vs Baseline' },
      { value: '40.2 €', label: 'Median MAE / MWh' },
      { value: '21 / 21', label: 'Leakage Tests' },
    ],
    tech: ['Python', 'LightGBM', 'React 19', 'Vite', 'Tailwind CSS', 'FastAPI'],
    github: 'https://github.com/Rdog69/turku-energy-since-ai',
    live: 'https://tasehinta.lovable.app',
    liveLabel: 'Live Dashboard',
    media: [
      {
        src: tasehintaOverview,
        type: 'image',
        alt: 'Tasehinta overview dashboard showing 10-hour imbalance price forecast, 80% confidence band, and balancing direction',
      },
      {
        src: tasehintaFinnish,
        type: 'image',
        alt: 'Tasehinta Finnish localization and test view',
      },
    ],
  },
  {
    id: 'omnidrive',
    title: 'OmniDrive',
    subtitle: 'Unified Virtual Cloud Filesystem Across Multiple Google Drives',
    eyebrow: 'Cloud Systems · Full-Stack Monorepo',
    badge: 'Systems Architecture',
    category: 'web',
    featured: true,
    featuredSize: 'wide',
    year: '2026',
    logo: omnidriveLogo,
    summary:
      'One cohesive virtual filesystem spanning multiple Google Drive accounts. Browse, upload with smart placement, edit code in-browser with Monaco, and stream cross-account transfers without touching local disk.',
    highlights: [
      'Smart upload routing (most_free, fill_first, manual) with composite virtual node IDs',
      'In-browser Monaco code editor with HTTP 409 revision concurrency conflict resolution',
      'AES-256-GCM encrypted OAuth tokens at rest & real-time SSE cross-account streaming',
    ],
    metrics: [
      { value: 'AES-256', label: 'GCM Token Vault' },
      { value: 'SSE', label: 'Live Transfers' },
      { value: 'Monaco', label: 'Cloud Editor' },
    ],
    tech: ['TypeScript', 'React 18', 'Fastify', 'Prisma', 'PostgreSQL', 'BullMQ', 'Docker'],
    github: 'https://github.com/Crysis-Pixel/OmniDrive',
    live: 'https://omnidrive-app.onrender.com',
    liveLabel: 'Live Demo',
    media: [
      {
        type: 'omnidrive-preview',
        alt: 'OmniDrive unified virtual filesystem interface preview',
      },
    ],
  },
  {
    id: 'dim-target-cnn',
    title: 'Low-Visibility Target CNN',
    subtitle: 'Classifying Dim Small-Scale Targets in Low-Visibility Imagery',
    eyebrow: 'Computer Vision · Deep Learning Research',
    badge: '99.96% Accuracy',
    category: 'ai',
    featured: true,
    featuredSize: 'compact',
    year: '2025',
    summary:
      'Benchmarked modern CNN architectures for dim, low-visibility target detection—achieving 99.96% accuracy with ResNeXt50 and engineering a custom lightweight CNN reaching 99.25% at a fraction of the parameters.',
    highlights: [
      'ResNeXt50 achieved 99.96% classification accuracy on low-visibility imagery',
      'Custom lightweight CNN hit 99.25% accuracy with drastically reduced parameter count',
      'Full confusion matrix, ROC, and training convergence evaluation pipeline',
    ],
    metrics: [
      { value: '99.96%', label: 'ResNeXt50' },
      { value: '99.25%', label: 'Custom CNN' },
    ],
    tech: ['Python', 'PyTorch', 'CNN', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    github: 'https://github.com/Crysis-Pixel/CSE-465',
    live: '',
    media: [
      { src: CSE465, type: 'image', alt: 'Low-visibility CNN classification overview' },
      { src: CSE465_1, type: 'image', alt: 'Model architecture comparison' },
      { src: CSE465_2, type: 'image', alt: 'Classification sample predictions' },
      { src: CSE465Matrix, type: 'image', alt: 'Confusion matrix results' },
      { src: CSE465History, type: 'image', alt: 'Training and validation accuracy history' },
    ],
  },
  {
    id: 'survive-the-horde',
    title: 'Survive The Horde',
    subtitle: 'Wave-Based Mobile Survival Game Shipped on Google Play',
    eyebrow: 'Game Engineering · Published Title',
    badge: 'On Google Play',
    category: 'games',
    featured: true,
    featuredSize: 'compact',
    year: '2025',
    summary:
      'An indie mobile action-survival game built in Unity and C#—featuring responsive touch combat, escalating enemy waves, progression systems, and full Google Play Store production release.',
    highlights: [
      'Published end-to-end on Google Play Store under BelfordBlaze',
      'Optimized mobile frame pacing, enemy AI pooling, and combat feedback',
      'Complete UI, progression loop, and monetization integration',
    ],
    metrics: [
      { value: 'Unity', label: 'Engine' },
      { value: 'Play Store', label: 'Published' },
    ],
    tech: ['Unity', 'C#', 'Mobile Optimization', 'Game AI'],
    github: '',
    live: 'https://play.google.com/store/apps/details?id=com.BelfordBlaze.SurviveTheHorde',
    liveLabel: 'Google Play',
    media: [
      { src: SurviveTheHorde1, type: 'image', alt: 'Survive The Horde gameplay screenshot 1' },
      { src: SurviveTheHorde2, type: 'image', alt: 'Survive The Horde gameplay screenshot 2' },
      { src: SurviveTheHorde3, type: 'image', alt: 'Survive The Horde gameplay screenshot 3' },
      { src: SurviveTheHorde4, type: 'image', alt: 'Survive The Horde gameplay screenshot 4' },
      { src: SurviveTheHorde5, type: 'image', alt: 'Survive The Horde gameplay screenshot 5' },
    ],
  },
  {
    id: 'smart-freelance-hub',
    title: 'Smart Freelance Hub',
    subtitle: 'AI-Powered Freelancing Marketplace',
    eyebrow: 'Full-Stack Web · Machine Learning',
    category: 'web',
    featured: false,
    year: '2025',
    summary:
      'A full-stack freelancing marketplace pairing React, Express, and MongoDB with a Flask machine learning microservice for personalized freelancer recommendations and integrated payments.',
    highlights: [
      'ML recommendation engine served via Flask API for matching clients and talent',
      'End-to-end project posting, bidding, messaging, and payment workflow',
    ],
    tech: ['React', 'Express.js', 'MongoDB', 'Flask', 'Python'],
    github: 'https://github.com/Crysis-Pixel/Smart-Freelance-Hub',
    live: '',
    media: [
      { src: SmartFreelanceHub, type: 'image', alt: 'Smart Freelance Hub home screen' },
      { src: SmartFreelanceHub2, type: 'image', alt: 'Smart Freelance Hub marketplace view' },
      { src: SmartFreelanceHub3, type: 'image', alt: 'Smart Freelance Hub dashboard' },
    ],
  },
  {
    id: 'credit-card-fraud',
    title: 'Credit Card Fraud Detection',
    subtitle: 'Imbalanced Classification ML Pipeline',
    eyebrow: 'Machine Learning · FinTech',
    category: 'ai',
    featured: false,
    year: '2024',
    summary:
      'Supervised machine learning study comparing Decision Trees, Random Forests, and neural classifiers on highly imbalanced European cardholder transaction data.',
    highlights: [
      'Evaluated precision-recall trade-offs on severely skewed fraud datasets',
      'Built reproducible preprocessing, feature scaling, and model comparison notebooks',
    ],
    tech: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    github: 'https://github.com/Crysis-Pixel/CSE445-Credit-Card-Fraud-Detection',
    live: '',
    media: [{ src: CreditCard, type: 'image', alt: 'Credit Card Fraud Detection visualization' }],
  },
  {
    id: 'super-cricket',
    title: 'Super Cricket: Bats & Blades',
    subtitle: 'Indie Mobile Cricket Game on Google Play',
    eyebrow: 'Game Engineering · Published Title',
    category: 'games',
    featured: false,
    year: '2024',
    summary:
      'A fast-paced mobile arcade cricket game crafted with Unity and C#, featuring timing-based batting mechanics, custom animations, and Google Play release.',
    highlights: [
      'Shipped live on Google Play Store',
      'Responsive swipe & tap batting physics with arcade scoring loop',
    ],
    tech: ['Unity', 'C#', 'Android'],
    github: '',
    live: 'https://play.google.com/store/apps/details?id=com.BelfordBlaze.SuperCricketBatsBlades',
    liveLabel: 'Google Play',
    media: [
      { src: Cricket, type: 'image', alt: 'Super Cricket cover screen' },
      { src: CricketGameplay, type: 'image', alt: 'Super Cricket gameplay' },
    ],
  },
  {
    id: 'java-chess',
    title: 'Java Chess Engine',
    subtitle: 'Zero-Dependency Chess Game Built From Scratch',
    eyebrow: 'Core Algorithms · Software Engineering',
    category: 'games',
    featured: false,
    year: '2024',
    summary:
      'A complete Chess implementation written purely in Java without any third-party game or chess engines—implementing full legal move validation, check/checkmate detection, and interactive board UI.',
    highlights: [
      '100% custom move generation, pin detection, and game-state rules in pure Java',
      'Clean object-oriented piece hierarchy and responsive board rendering',
    ],
    tech: ['Java', 'OOP', 'Swing / AWT'],
    github: 'https://github.com/Crysis-Pixel/CSE225-Group-Project-Chess_Game',
    live: '',
    media: [
      { src: Chess, type: 'image', alt: 'Java Chess board initial state' },
      { src: Chess1, type: 'image', alt: 'Java Chess mid-game state' },
    ],
  },
  {
    id: 'adlead',
    title: 'Adlead',
    subtitle: 'Modern Storefront Web Experience',
    eyebrow: 'Frontend Engineering · Production',
    category: 'web',
    featured: false,
    year: '2025',
    summary:
      'Production React website engineered and deployed for an online commerce company with responsive layouts, crisp product storytelling, and custom domain hosting.',
    highlights: ['Responsive static storefront built with React', 'Fast static delivery with clean product storytelling'],
    tech: ['React', 'CSS', 'Web Hosting'],
    github: '',
    live: '',
    media: [{ src: AdleadVid, type: 'video', alt: 'Adlead website walkthrough video' }],
  },
  {
    id: 'wsneakers',
    title: 'WSneakers',
    subtitle: 'Multi-Role Sneaker E-Commerce Platform',
    eyebrow: 'Full-Stack Web · PHP & MySQL',
    category: 'web',
    featured: false,
    year: '2024',
    summary:
      'Full-featured sneaker e-commerce system built from the ground up with raw PHP, MySQL, HTML, and CSS—supporting customer storefronts, seller inventory, and admin dashboards.',
    highlights: [
      'Role-based customer, seller, and administrator portals',
      'Relational MySQL schema with cart, order management, and authentication',
    ],
    tech: ['PHP', 'MySQL', 'phpMyAdmin', 'HTML', 'CSS'],
    github: 'https://github.com/Crysis-Pixel/WSneakers',
    live: '',
    media: [{ src: WSneakersVid, type: 'video', alt: 'WSneakers platform walkthrough video' }],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
