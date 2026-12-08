export const GOOGLE_DEMO_FORM_URL = 'https://forms.gle/xuxrPXUw7R64jbV3A';

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '/features' },
  { label: 'Markets', href: '/markets' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Technology', href: '/technology' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export const HERO_HIGHLIGHTS = [
  { label: 'Positioning', value: 'Algo Developer' },
  { label: 'Coverage', value: 'Global & Indian Markets' },
  { label: 'Execution', value: 'API & Webhook Bridges' },
];

export const FEATURES = [
  {
    id: 'custom-automation',
    icon: 'cpu',
    accent: 'green',
    title: 'Custom Trading Automation',
    description: 'Integrate client-defined trading strategies into automated software workflows.',
    tag: '01 · Automation',
  },
  {
    id: 'broker-integration',
    icon: 'plug',
    accent: 'cyan',
    title: 'Broker & Exchange Integration',
    description: 'Connect supported brokers and exchanges through available APIs and integrations.',
    tag: '02 · Connectivity',
  },
  {
    id: 'realtime-data',
    icon: 'activity',
    accent: 'green',
    title: 'Real-Time Market Data',
    description:
      'Process supported market data and generate configurable alerts and automation signals.',
    tag: '03 · Telemetry',
  },
  {
    id: 'multi-market-tech',
    icon: 'globe',
    accent: 'cyan',
    title: 'Multi-Market Technology',
    description:
      'Build automation workflows for supported Forex, Crypto and Indian market environments.',
    tag: '04 · Multi-Market',
  },
  {
    id: 'secure-scalable',
    icon: 'shield',
    accent: 'green',
    title: 'Secure & Scalable Architecture',
    description:
      'Use a modular architecture designed for reliable software operation and future scaling.',
    tag: '05 · Architecture',
  },
  {
    id: 'strategy-integration',
    icon: 'code',
    accent: 'cyan',
    title: 'Strategy Integration',
    description:
      'Convert clearly defined trading rules into software-driven execution workflows.',
    tag: '06 · Rules Engine',
  },
];

export const MARKETS = [
  {
    id: 'forex',
    name: 'FOREX',
    subtitle: 'Global Currency Workflows',
    accent: 'cyan',
    note: 'Illustrative symbols only',
    items: ['EUR/USD', 'GBP/USD', 'USD/JPY'],
  },
  {
    id: 'crypto',
    name: 'CRYPTO',
    subtitle: 'Digital Asset Integrations',
    accent: 'green',
    note: 'Illustrative symbols only',
    items: ['BTC', 'ETH'],
  },
  {
    id: 'indian-markets',
    name: 'INDIAN MARKETS',
    subtitle: 'Domestic Equity & Index Workflows',
    accent: 'cyan',
    note: 'Supported broker APIs',
    items: ['NIFTY', 'BANKNIFTY', 'NSE/BSE'],
  },
  {
    id: 'custom-strategies',
    name: 'CUSTOM STRATEGIES',
    subtitle: 'Bespoke Rule Engineering',
    accent: 'green',
    note: 'Client-defined logic',
    items: [
      'Rule-based automation',
      'Entry/exit conditions',
      'Risk controls',
      'Alerts',
      'API integrations',
    ],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: 'STEP 1',
    num: '01',
    title: 'Define Your Strategy',
    description: 'Client explains their trading rules, conditions and workflow.',
  },
  {
    step: 'STEP 2',
    num: '02',
    title: 'Strategy Analysis',
    description: 'SMTMATRIX team reviews the strategy and identifies automation requirements.',
  },
  {
    step: 'STEP 3',
    num: '03',
    title: 'Software Integration',
    description:
      'The strategy is converted into software logic and connected with supported APIs/brokers where applicable.',
  },
  {
    step: 'STEP 4',
    num: '04',
    title: 'Testing & Validation',
    description:
      'The automation workflow is tested using appropriate testing/demo environments before deployment.',
  },
  {
    step: 'STEP 5',
    num: '05',
    title: 'Deployment & Monitoring',
    description:
      'After successful validation, the software can be deployed according to the agreed technical setup.',
  },
];

export const TECH_CATEGORIES = [
  {
    id: 'frontend',
    label: 'FRONTEND',
    accent: 'cyan',
    items: ['React.js', 'Modern responsive UI'],
  },
  {
    id: 'backend',
    label: 'BACKEND',
    accent: 'green',
    items: ['Node.js', 'Express.js'],
  },
  {
    id: 'database',
    label: 'DATABASE',
    accent: 'cyan',
    items: ['MySQL where required'],
  },
  {
    id: 'integration',
    label: 'INTEGRATION',
    accent: 'green',
    items: ['REST APIs', 'Broker APIs', 'Exchange APIs', 'Webhooks where supported'],
  },
  {
    id: 'infrastructure',
    label: 'INFRASTRUCTURE',
    accent: 'cyan',
    items: [
      'Cloud deployment',
      'Secure environment variables',
      'Logging',
      'Monitoring',
      'Scalable architecture',
    ],
  },
];

export const ARCHITECTURE_LAYERS = [
  {
    id: 'client-strategy',
    title: 'Client Strategy',
    subtitle: 'Your predefined rules, entry/exit triggers & risk conditions',
    accent: 'green',
  },
  {
    id: 'smtmatrix-app',
    title: 'SMTMATRIX Application',
    subtitle: 'Secure web interface, configuration layer & workflow orchestration',
    accent: 'cyan',
  },
  {
    id: 'strategy-engine',
    title: 'Strategy Engine',
    subtitle: 'Deterministic rule evaluation, validation & configurable alerts',
    accent: 'green',
  },
  {
    id: 'api-integration',
    title: 'API / Broker Integration',
    subtitle: 'REST, WebSocket & webhook adapters for compatible endpoints',
    accent: 'cyan',
  },
  {
    id: 'trading-env',
    title: 'Supported Trading Environment',
    subtitle: 'Forex, Crypto & Indian Markets where technically supported',
    accent: 'green',
  },
];

export const TRADER_BENEFITS = [
  {
    id: 'reduce-manual-work',
    num: '01',
    accent: 'green',
    title: 'Reduce Manual Work',
    description: 'Automate repetitive rule-based trading workflows.',
  },
  {
    id: 'execute-consistent-rules',
    num: '02',
    accent: 'cyan',
    title: 'Execute Consistent Rules',
    description: 'Turn predefined trading conditions into software workflows.',
  },
  {
    id: 'centralize-strategy',
    num: '03',
    accent: 'green',
    title: 'Centralize Your Strategy',
    description: 'Manage your automation requirements through one technology platform.',
  },
  {
    id: 'scale-workflow',
    num: '04',
    accent: 'cyan',
    title: 'Scale Your Workflow',
    description:
      'Build a foundation that can evolve as your strategy and integration requirements grow.',
  },
];

export const FAQS = [
  {
    question: 'What is SMTMATRIX?',
    answer:
      'SMTMATRIX is a software platform focused on integrating predefined trading strategies into automated trading workflows.',
  },
  {
    question: 'Do we need a phone call to get started?',
    answer:
      'No. Everything — strategy review, pricing, deployment, and support — is handled asynchronously through WhatsApp, Telegram, or Email messages. There is no scheduling or calls needed, which makes it ideal for clients across any time zone.',
  },
  {
    question: 'Do I need coding knowledge?',
    answer: 'No. Our team handles the technical integration of your defined trading strategy.',
  },
  {
    question: 'Can you automate my existing strategy?',
    answer:
      'We can review clearly defined rule-based strategies and determine whether they can be technically automated.',
  },
  {
    question: 'Which markets are supported?',
    answer:
      'Supported markets and integrations depend on the broker, exchange, API availability and applicable requirements.',
  },
  {
    question: 'Do you guarantee profits?',
    answer:
      'No. SMTMATRIX is a technology/software solution and does not guarantee trading profits or investment returns.',
  },
  {
    question: 'Can I use my own broker?',
    answer:
      'Supported broker/API integrations can be evaluated based on technical compatibility and applicable requirements.',
  },
  {
    question: 'Do you provide investment advice?',
    answer:
      'SMTMATRIX provides technology/software services. The website should not be interpreted as investment advice or a recommendation to buy or sell securities.',
  },
  {
    question: 'How can I get a demo?',
    answer: 'Submit the demo request form and our team can contact you to understand your requirements.',
  },
];
