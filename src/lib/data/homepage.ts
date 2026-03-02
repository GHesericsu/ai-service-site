import type { FaqItem, PainPoint, ServiceCard, ResultCard, DiffCard, AudienceTag } from '$lib/types';

export const heroStats = [
  { number: '10+', label: 'Hours saved per week' },
  { number: '2x', label: 'Output within 90 days' },
  { number: '24/7', label: 'Your AI never sleeps' }
];

export const painPoints: PainPoint[] = [
  {
    icon: '\u23F0',
    title: 'Manual Follow-Ups',
    description: 'Leads go cold while you\'re busy doing other work'
  },
  {
    icon: '\u{1F4C8}',
    title: 'Report Generation',
    description: 'Hours compiling data that AI does in seconds'
  },
  {
    icon: '\u{1F4AC}',
    title: 'Customer Questions',
    description: 'Same 20 questions answered 200 times a month'
  },
  {
    icon: '\u{1F4C5}',
    title: 'Scheduling & Admin',
    description: 'The busywork that eats your most productive hours'
  }
];

export const services: ServiceCard[] = [
  {
    icon: '\u26A1',
    badge: 'Most Popular',
    qualifier: 'For businesses doing $20k+/month',
    title: 'AI Automation',
    description: 'We install custom AI agents and automation workflows into your business. The goal is simple: <strong>double your output or revenue within 2-3 months</strong>. We handle leads, customer comms, scheduling, reporting, and the busywork that\'s strangling your growth.',
    features: [
      'Custom AI agents that speak in your voice, 24/7',
      'n8n + OpenClaw automation workflows',
      'Lead capture, qualification & follow-up on autopilot',
      'Integrations with your existing tools (CRM, email, calendar)',
      'Memory systems that get smarter every week'
    ],
    ctaText: 'See the Full Automation Process',
    ctaHref: '/openclaw',
    accentColor: 'primary'
  },
  {
    icon: '\u{1F393}',
    badge: 'Learn & Build',
    title: 'AI Education',
    description: 'Want to build AI tools yourself? We teach vibe coding and AI automation through <strong>workshops and 1-on-1 tutoring</strong>. You\'ll learn to use n8n, OpenClaw, and modern AI tools to automate your own workflows. No coding background needed.',
    features: [
      'Hands-on workshops (small groups, big results)',
      '1-on-1 tutoring sessions tailored to your business',
      'Learn vibe coding: build apps by describing what you want',
      'Master n8n workflows and AI automation',
      'Walk away building tools your competitors are paying $5k+ for'
    ],
    ctaText: 'Book a Workshop Seat',
    ctaHref: '#contact',
    accentColor: 'secondary'
  },
  {
    icon: '\u{1F52C}',
    badge: 'Bespoke',
    title: 'AI Lab',
    description: 'Need something that doesn\'t exist yet? We design and build <strong>custom AI solutions from scratch</strong> based on your exact business needs. Internal tools, customer-facing apps, data pipelines, dashboards. If AI can do it, we build it.',
    features: [
      'Custom AI-powered tools built for your specific workflow',
      'Internal dashboards and reporting systems',
      'Customer-facing AI chatbots and assistants',
      'Data fetching, APIs, and graphic interfaces',
      'From prototype to production, on your timeline'
    ],
    ctaText: 'Tell Us What You Need',
    ctaHref: '#contact',
    accentColor: 'purple'
  }
];

export const results: ResultCard[] = [
  { number: '10-20h', title: 'Saved Per Week', description: 'Hours back from automating repetitive tasks', color: 'primary' },
  { number: '2x', title: 'Output by Month 3', description: 'More leads, more responses, more revenue', color: 'secondary' },
  { number: '<2min', title: 'Response Time', description: 'Your AI answers leads at 2am. Instantly.', color: 'purple' },
  { number: '$0', title: 'Extra Hires Needed', description: 'Scale without adding headcount', color: 'pink' }
];

export const diffCards: DiffCard[] = [
  {
    icon: '\u{1F9E0}',
    title: 'Learns & Adapts',
    description: 'Gets smarter from every conversation. Spots patterns you miss. Suggests improvements you didn\'t think of.'
  },
  {
    icon: '\u{1F50C}',
    title: 'Plugs Into Everything',
    description: 'WhatsApp, email, CRM, calendar, Stripe, Shopify, Airbnb. Your AI works where your business already lives.'
  },
  {
    icon: '\u{1F31F}',
    title: 'Sounds Like You',
    description: 'Not robotic. Not generic. Your AI speaks in your voice, with your personality, using your specific knowledge.'
  },
  {
    icon: '\u{1F6E0}',
    title: 'We Build & Maintain It',
    description: 'You don\'t touch the tech. We set it up, fine-tune it, and keep it running. You just use it.'
  }
];

export const audiences: AudienceTag[] = [
  { icon: '\u{1F3E0}', name: 'Airbnb Hosts' },
  { icon: '\u{1F3AC}\uFE0F', name: 'Vacation Rental Operators' },
  { icon: '\u{1F3E2}', name: 'Property Managers' },
  { icon: '\u{1F3CB}\uFE0F', name: 'CrossFit Boxes & Gyms' },
  { icon: '\u{1F9D7}', name: 'Yoga & Fitness Studios' },
  { icon: '\u{1F3E0}', name: 'Real Estate Agents' },
  { icon: '\u{1F4BC}', name: 'Real Estate Teams' },
  { icon: '\u{1F4B0}', name: 'Mortgage Brokers' },
  { icon: '\u{1F6E1}\uFE0F', name: 'Insurance Brokers' },
  { icon: '\u{1F4C8}', name: 'Financial Advisors' },
  { icon: '\u{1F4CA}', name: 'Marketing Agencies' },
  { icon: '\u{1F3A8}', name: 'Creative Agencies' },
  { icon: '\u{1F4BB}', name: 'Digital Agencies' },
  { icon: '\u{1F48A}', name: 'Med Spas & Clinics' },
  { icon: '\u2615', name: 'Restaurants & Hospitality' }
];

export const homeFaqs: FaqItem[] = [
  {
    question: 'What exactly do you mean by "AI automation"?',
    answer: 'We install AI agents and automation workflows that handle real tasks in your business: answering customer questions, qualifying leads, booking appointments, generating reports, following up with prospects, managing communications across channels. Think of it as hiring a tireless team member who works 24/7, never calls in sick, and gets smarter every week. It connects to your existing tools (email, CRM, calendar, WhatsApp) and works within your actual business processes.'
  },
  {
    question: 'Why do I need to be making $20k+/month for the automation service?',
    answer: 'Honest answer: because at that revenue level, you have enough volume and complexity to see a massive ROI from AI automation. Below that, the economics might not make sense yet. But that\'s exactly why we offer AI Education too: you can learn to build your own automations for a fraction of the cost and be ready to scale when the time comes. We\'d rather tell you the truth than take your money.'
  },
  {
    question: 'What\'s "vibe coding" and can I really learn it?',
    answer: 'Vibe coding is building software by describing what you want in plain English, and letting AI write the code. You don\'t need a computer science degree. If you can describe what you want your business to do, you can build tools that do it. Our workshops and 1-on-1 sessions teach you to use tools like n8n and AI to create automations, apps, and dashboards yourself. People with zero coding experience are building real tools in their first session.'
  },
  {
    question: 'How fast will I see results?',
    answer: 'For AI Automation: your AI goes live within the first month. By month 2, you\'re seeing substantial efficiency gains and increased revenue. By month 3, most clients are coming back asking to automate their next workflow because the first one worked so well. For AI Education: you\'ll build your first working automation in your first session.'
  },
  {
    question: 'I\'m not technical at all. Will this work for me?',
    answer: 'That\'s the whole point. You don\'t touch the tech. For automation, we handle everything: setup, integrations, maintenance, updates. You just use it. If you can send a text message, you can work with your AI agent. For education, we start from zero and teach you step by step. Our best students are business owners who\'ve never written a line of code in their lives.'
  },
  {
    question: 'What makes this different from ChatGPT or other AI tools?',
    answer: 'ChatGPT is a general tool that doesn\'t know your business. It can\'t access your CRM, respond to your customers in your voice, or book appointments on your calendar. We build custom AI agents that are trained on YOUR business, connected to YOUR tools, and designed for YOUR workflows. It\'s the difference between a Swiss Army knife and a custom-built machine. Both useful. Only one transforms your business.'
  }
];
