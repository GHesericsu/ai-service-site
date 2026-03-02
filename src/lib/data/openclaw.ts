import type { FaqItem, JourneyStep, UseCase, GrowthMetric, PricingTier, InfraOption, CapabilityBadge } from '$lib/types';

export const journeySteps: JourneyStep[] = [
  {
    step: 1,
    icon: '\u{1F50D}',
    title: 'We Find the Money You\'re Leaving on the Table',
    timeline: '30-minute consultation (free)',
    description: 'We get on a call and ask you pinpoint questions about your business. Not fluffy "what are your goals?" questions. Sharp, diagnostic questions that expose exactly where you\'re hemorrhaging time and missing revenue.',
    details: [
      'We map your current workflows and find the bottlenecks',
      'We identify 3-5 automations that will have the biggest impact',
      'You walk away with a clear picture, whether you hire us or not',
      'If we need it, we\'ll do a second free call to go deeper'
    ],
    accentColor: 'primary'
  },
  {
    step: 2,
    icon: '\u{1F6E0}',
    title: 'We Build the Machine and You Test-Drive It',
    timeline: 'Month 1: Installation + customization',
    description: 'This is where the magic happens. We install n8n, OpenClaw, and whatever AI tools your business needs. Then we customize everything: prompts, memory systems, data connections, custom APIs, and a graphic interface you can actually use.',
    details: [
      'Custom AI prompts trained on YOUR business knowledge',
      'Memory systems so your AI remembers every interaction',
      'Data fetching from your existing tools and databases',
      'Custom APIs and graphic user interface',
      'We work with you to verify every output is correct'
    ],
    accentColor: 'secondary'
  },
  {
    step: 3,
    icon: '\u{1F680}',
    title: 'The Machine Gets Faster. You Want More.',
    timeline: 'Months 2-3: Fine-tune + expand',
    description: 'Now the system is running and you\'re seeing real numbers. We fine-tune the machine based on real-world performance. By month 2, you\'re seeing substantial efficiency gains and revenue increases. By month 3? You\'re asking us to automate the next workflow. Then the next one.',
    details: [
      'Continuous optimization based on real performance data',
      'By month 2: substantial efficiency and revenue increase',
      'By month 3: you want more automations for more workflows',
      'Your AI keeps getting smarter every single week'
    ],
    accentColor: 'purple'
  }
];

export const stepBadges = ['Free', 'Build', 'Scale'];
export const stepHighlights = [
  'First 30 minutes free. Up to 2 calls if needed.',
  'Try it for a full month. See the results with your own eyes.',
  'This is where the compound effect kicks in. The ROI accelerates.'
];

export const useCases: UseCase[] = [
  {
    icon: '\u{1F3CB}\uFE0F',
    title: 'Gym Owner',
    description: 'Your AI answers membership inquiries instantly, books trial classes automatically, sends follow-up reminders to new members, and re-engages members who haven\'t visited in 2 weeks with personalized check-ins. All automatically, in your voice, 24/7.',
    features: []
  },
  {
    icon: '\u{1F3E1}',
    title: 'Airbnb Host',
    description: 'Your AI handles guest questions before and during their stay, sends check-in instructions at the right time, recommends local restaurants based on guest preferences, drafts review responses, and manages booking inquiries across multiple platforms simultaneously.',
    features: []
  },
  {
    icon: '\u{1F3E0}',
    title: 'Real Estate',
    description: 'Your AI qualifies incoming leads with smart questions, schedules viewings based on your availability, follows up after open houses with personalized messages, keeps your pipeline organized, and sends automated market updates to potential buyers.',
    features: []
  },
  {
    icon: '\u{1F4C8}',
    title: 'Marketing Agency',
    description: 'Your AI generates weekly client reports by pulling data from multiple platforms, monitors campaign performance and flags issues before clients notice, handles routine client questions, and frees your team to focus on strategy instead of spreadsheets.',
    features: []
  },
  {
    icon: '\u{1F3E2}',
    title: 'Property Management',
    description: 'Your AI routes maintenance requests to the right contractor based on issue type, sends rent reminders automatically, handles lease renewal communications, responds to tenant inquiries 24/7, and keeps your entire operation running smoothly.',
    features: []
  },
  {
    icon: '\u{1F4B0}',
    title: 'Broker',
    description: 'Your AI pre-qualifies applicants by gathering required information, collects and organizes required documents, schedules consultations automatically, keeps clients updated on their application status, and answers common questions instantly.',
    features: []
  }
];

export const growthMetrics: GrowthMetric[] = [
  {
    icon: '\u{1F9E0}',
    number: '',
    title: 'It Learns and Adapts',
    description: 'Your AI gets smarter every week. It learns from real conversations, picks up on patterns in your business, and adapts to handle new situations on its own. The longer it runs, the better it gets. By month 3, it handles things you never even taught it.',
    accentColor: 'primary'
  },
  {
    icon: '\u{1F4A1}',
    number: '',
    title: 'It Spots What You Miss',
    description: 'Your AI doesn\'t just follow orders. It notices things. Slow response times on Tuesdays? It flags it. Customers keep asking the same question? It suggests adding it to your FAQ. It\'s a business advisor that never sleeps and never forgets.',
    accentColor: 'secondary'
  },
  {
    icon: '\u{1F6E0}\uFE0F',
    number: '',
    title: 'It Builds Tools For You',
    description: 'Need a booking page? A client dashboard? A simple app? Your AI system can generate these. No extra subscriptions. No hiring a developer. Custom tools that grow with your needs, built on top of the system you already have.',
    accentColor: 'purple'
  }
];

export const capabilities: CapabilityBadge[] = [
  { icon: '\u26A1', name: 'Responds to inquiries in under 2 minutes, 24/7' },
  { icon: '\u{1F30E}', name: 'Speaks multiple languages natively' },
  { icon: '\u{1F3AF}', name: 'Learns your business voice and tone' },
  { icon: '\u{1F517}', name: 'Integrates with your existing tools' },
  { icon: '\u{1F916}', name: 'Handles repetitive tasks on autopilot' },
  { icon: '\u{1F4C8}', name: 'Gets smarter over time' },
  { icon: '\u{1F4AC}', name: 'Answers client inquiries in your voice' },
  { icon: '\u{1F4F1}', name: 'Automates scheduling & communication' },
  { icon: '\u{1F527}', name: 'Routes requests & handles vendor follow-ups' },
  { icon: '\u{1F4E7}', name: 'Sends personalized follow-ups & check-ins' }
];

export const pricingTiers: PricingTier[] = [
  {
    icon: '\u{1F680}',
    title: 'Get Started',
    description: 'This is the entry point. Your AI agent configured, connected, and trained on your business.',
    features: [
      '4 hours in-person setup and training',
      '3 days follow-up and fine-tuning',
      'Full AI agent configured for your business',
      'Connected to your existing tools'
    ],
    ctaText: 'Get Started',
    priceId: 'price_PLACEHOLDER_launch',
    accentColor: 'primary'
  },
  {
    icon: '\u{1F4C8}',
    title: 'Ongoing Optimization',
    description: 'This is where the compound effect kicks in. Fine-tuning, new workflows, deeper customization.',
    features: [
      '2 months remote optimization',
      'New workflows and automations added',
      'Edge cases handled and fine-tuned',
      'Priority support'
    ],
    ctaText: 'Start Growing',
    priceId: 'price_PLACEHOLDER_growth',
    accentColor: 'secondary',
    popular: true
  },
  {
    icon: '\u{1F91D}',
    title: 'Hands-On Sessions',
    description: 'For when you want hands-on help, staff training, or deeper customization beyond the standard packages.',
    features: [
      'In-person or remote sessions',
      'Staff training and onboarding',
      'Deeper customization work',
      'New integrations and tools'
    ],
    ctaText: 'Book Session',
    priceId: 'price_PLACEHOLDER_onsite',
    accentColor: 'purple'
  }
];

export const pricingLabels = ['\u20AC590', '\u20AC590', '\u20AC90/hour'];
export const pricingTypes = ['Launch', 'Growth', 'On-demand'];

export const infraOptions: InfraOption[] = [
  {
    icon: '\u{1F4BB}',
    title: 'Your Work Computer',
    description: 'We install everything on your existing machine. Zero extra hardware cost. Best if you want to try it out first.',
    features: []
  },
  {
    icon: '\u{1F5A5}\uFE0F',
    title: 'Dedicated Mac Mini',
    description: 'We set up a dedicated always-on device for your AI agent. Hardware cost extra. Best for businesses that want a reliable, dedicated system.',
    features: []
  },
  {
    icon: '\u2601\uFE0F',
    title: 'Remote Server',
    description: 'We deploy your AI agent on a cloud server. Always on, accessible from anywhere. Best for most businesses starting out.',
    features: [],
    recommended: true
  }
];

export const infraIncluded = [
  'Free API integrations (WhatsApp, email, calendar, CRM)',
  'Security hardening',
  'Mobile proxy IP',
  'Server hosting (for remote option)'
];

export const openclawFaqs: FaqItem[] = [
  {
    question: 'What exactly IS an AI agent?',
    answer: 'Think of it as your most reliable team member. It connects to your CRM, email, calendar, Airbnb, and 70+ other tools. It answers inquiries at 2am. It handles guest check-ins automatically. It chases missing documents. It sends follow-ups you would forget about. It never sleeps, never complains, and gets smarter every week. This is not a chatbot. This is a full digital team member integrated into your business.'
  },
  {
    question: 'How is this different from tools like Hospitable or Guesty?',
    answer: 'Hospitable and Guesty are automation templates. Our agents are personalized AI with persistent memory and context understanding. They don\'t just send canned responses based on triggers. They actually converse with guests, answer complex questions, provide local recommendations, and handle check-in issues in real-time. Plus, it integrates with your whole business, not just your listing. It sounds like you, not a robot.'
  },
  {
    question: 'I\'m a property manager. How does it handle maintenance?',
    answer: 'When a tenant messages about an issue, the AI asks for photos and specific details (is the leak under the sink or in the wall?). It then routes the request to your pre-approved vendors based on issue type, CCs you, and follows up with the tenant until the work order is confirmed complete. The entire coordination burden lifts off your desk.'
  },
  {
    question: 'How fast can I be up and running?',
    answer: 'Your AI goes live within the first month. By month 2, you\'re seeing substantial efficiency gains and increased revenue. By month 3, most clients are coming back to automate their next workflow because the first one worked so well. The compound effect is real.'
  },
  {
    question: 'I\'m not technical at all. Will this work for me?',
    answer: 'That\'s the whole point. You don\'t touch the tech. We handle the setup, the integrations, the maintenance, the updates, everything. You just use it. If you can send a text message, you can use your AI agent. We also do hands-on training to make sure you feel completely confident before we step back.'
  },
  {
    question: 'What if it doesn\'t work for my business?',
    answer: 'That\'s why the first consultation is free. We don\'t take your money unless we\'re confident AI automation will create real, measurable value for your business. If it\'s not a fit, we\'ll tell you. We\'d rather have a good reputation than a quick sale. And during Month 1, you\'ll see the system working in real-time before committing to anything further.'
  }
];
