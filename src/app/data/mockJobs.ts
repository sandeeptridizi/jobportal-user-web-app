export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  category: string;
  salary: string;
  postedDate: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  tags: string[];
}

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    type: 'Full-time',
    category: 'Engineering',
    salary: '$120k - $160k',
    postedDate: '2 days ago',
    description: 'We are looking for a talented Senior Frontend Developer to join our growing team. You will be responsible for building and maintaining high-quality web applications using modern technologies.',
    responsibilities: [
      'Develop and maintain web applications using React and TypeScript',
      'Collaborate with designers and backend developers to implement features',
      'Write clean, maintainable, and well-tested code',
      'Participate in code reviews and mentor junior developers',
      'Optimize applications for maximum speed and scalability'
    ],
    requirements: [
      '5+ years of experience in frontend development',
      'Expert knowledge of React, TypeScript, and modern JavaScript',
      'Experience with state management libraries (Redux, MobX, etc.)',
      'Strong understanding of CSS and CSS preprocessors',
      'Experience with testing frameworks (Jest, React Testing Library)'
    ],
    benefits: [
      'Competitive salary and equity',
      'Health, dental, and vision insurance',
      'Flexible work hours and remote options',
      '401(k) matching',
      'Professional development budget'
    ],
    tags: ['React', 'TypeScript', 'JavaScript', 'CSS']
  },
  {
    id: '2',
    title: 'UX/UI Designer',
    company: 'DesignHub',
    location: 'New York, NY',
    type: 'Full-time',
    category: 'Design',
    salary: '$90k - $130k',
    postedDate: '1 week ago',
    description: 'Join our creative team as a UX/UI Designer and help shape the future of digital experiences. We are looking for someone passionate about user-centered design.',
    responsibilities: [
      'Create user flows, wireframes, and high-fidelity mockups',
      'Conduct user research and usability testing',
      'Design intuitive and beautiful user interfaces',
      'Collaborate with product managers and developers',
      'Maintain and evolve our design system'
    ],
    requirements: [
      '3+ years of experience in UX/UI design',
      'Proficiency in Figma and other design tools',
      'Strong portfolio demonstrating design thinking',
      'Understanding of front-end technologies (HTML, CSS)',
      'Excellent communication and presentation skills'
    ],
    benefits: [
      'Competitive salary',
      'Health and wellness benefits',
      'Creative and collaborative work environment',
      'Latest design tools and equipment',
      'Opportunities for growth'
    ],
    tags: ['Figma', 'UI Design', 'UX Research', 'Prototyping']
  },
  {
    id: '3',
    title: 'Full Stack Engineer',
    company: 'StartupXYZ',
    location: 'Austin, TX',
    type: 'Full-time',
    category: 'Engineering',
    salary: '$110k - $150k',
    postedDate: '3 days ago',
    description: 'We are seeking a Full Stack Engineer to build innovative solutions from the ground up. You will work on both frontend and backend technologies in a fast-paced startup environment.',
    responsibilities: [
      'Design and develop full-stack web applications',
      'Build RESTful APIs and integrate third-party services',
      'Implement responsive and accessible user interfaces',
      'Write comprehensive tests and documentation',
      'Participate in agile development processes'
    ],
    requirements: [
      '4+ years of full-stack development experience',
      'Proficiency in Node.js, React, and SQL databases',
      'Experience with cloud platforms (AWS, GCP, or Azure)',
      'Knowledge of microservices architecture',
      'Strong problem-solving skills'
    ],
    benefits: [
      'Competitive compensation package',
      'Equity in a growing startup',
      'Flexible remote work policy',
      'Unlimited PTO',
      'Learning and development stipend'
    ],
    tags: ['Node.js', 'React', 'PostgreSQL', 'AWS']
  },
  {
    id: '4',
    title: 'Product Marketing Manager',
    company: 'MarketLeaders',
    location: 'Seattle, WA',
    type: 'Full-time',
    category: 'Marketing',
    salary: '$95k - $135k',
    postedDate: '5 days ago',
    description: 'Looking for a strategic Product Marketing Manager to drive go-to-market strategies and position our products for success in the market.',
    responsibilities: [
      'Develop and execute product marketing strategies',
      'Create compelling messaging and positioning',
      'Conduct market research and competitive analysis',
      'Collaborate with sales and product teams',
      'Plan and execute product launches'
    ],
    requirements: [
      '5+ years of product marketing experience',
      'Strong understanding of B2B SaaS markets',
      'Excellent written and verbal communication skills',
      'Experience with marketing automation tools',
      'Data-driven approach to decision making'
    ],
    benefits: [
      'Competitive salary and bonuses',
      'Comprehensive health benefits',
      'Remote work flexibility',
      'Professional growth opportunities',
      'Dynamic team culture'
    ],
    tags: ['B2B Marketing', 'SaaS', 'Go-to-Market', 'Strategy']
  },
  {
    id: '5',
    title: 'Data Scientist',
    company: 'Analytics Pro',
    location: 'Boston, MA',
    type: 'Full-time',
    category: 'Data',
    salary: '$115k - $165k',
    postedDate: '1 day ago',
    description: 'Join our data science team to build predictive models and derive insights from large datasets. We are looking for someone with strong analytical skills and business acumen.',
    responsibilities: [
      'Develop machine learning models for business problems',
      'Analyze large datasets to extract actionable insights',
      'Create data visualizations and dashboards',
      'Collaborate with cross-functional teams',
      'Present findings to stakeholders'
    ],
    requirements: [
      '3+ years of experience in data science',
      'Proficiency in Python and SQL',
      'Experience with ML frameworks (TensorFlow, PyTorch, scikit-learn)',
      'Strong statistical and mathematical background',
      'Excellent communication skills'
    ],
    benefits: [
      'Competitive compensation',
      'Health and wellness programs',
      'Flexible work arrangements',
      'Conference and training budget',
      'Collaborative work environment'
    ],
    tags: ['Python', 'Machine Learning', 'SQL', 'Data Visualization']
  },
  {
    id: '6',
    title: 'DevOps Engineer',
    company: 'CloudTech Solutions',
    location: 'Remote',
    type: 'Remote',
    category: 'Engineering',
    salary: '$105k - $145k',
    postedDate: '4 days ago',
    description: 'We are looking for a DevOps Engineer to help us scale our infrastructure and improve our deployment processes. You will work with cutting-edge cloud technologies.',
    responsibilities: [
      'Design and maintain CI/CD pipelines',
      'Manage cloud infrastructure and monitoring',
      'Implement security best practices',
      'Automate deployment and scaling processes',
      'Troubleshoot production issues'
    ],
    requirements: [
      '4+ years of DevOps experience',
      'Strong knowledge of AWS or GCP',
      'Experience with Docker and Kubernetes',
      'Proficiency in scripting languages (Python, Bash)',
      'Understanding of networking and security'
    ],
    benefits: [
      'Fully remote position',
      'Competitive salary',
      'Home office stipend',
      'Health insurance',
      'Professional development opportunities'
    ],
    tags: ['AWS', 'Kubernetes', 'Docker', 'CI/CD']
  },
  {
    id: '7',
    title: 'Product Manager',
    company: 'InnovateCo',
    location: 'San Francisco, CA',
    type: 'Full-time',
    category: 'Product',
    salary: '$130k - $170k',
    postedDate: '1 week ago',
    description: 'Seeking an experienced Product Manager to lead product strategy and execution. You will work closely with engineering, design, and business teams to deliver exceptional products.',
    responsibilities: [
      'Define product vision and roadmap',
      'Gather and prioritize product requirements',
      'Work with engineering teams on product development',
      'Analyze metrics and user feedback',
      'Lead product launches and iterations'
    ],
    requirements: [
      '5+ years of product management experience',
      'Strong technical background',
      'Experience with agile methodologies',
      'Excellent stakeholder management skills',
      'Data-driven decision making'
    ],
    benefits: [
      'Competitive compensation and equity',
      'Comprehensive benefits package',
      'Flexible work environment',
      'Career growth opportunities',
      'Innovative product culture'
    ],
    tags: ['Product Strategy', 'Agile', 'Analytics', 'Leadership']
  },
  {
    id: '8',
    title: 'Sales Development Representative',
    company: 'SalesForce Pro',
    location: 'New York, NY',
    type: 'Full-time',
    category: 'Sales',
    salary: '$60k - $80k + Commission',
    postedDate: '2 days ago',
    description: 'Join our sales team as an SDR and help us connect with potential customers. This is a great opportunity to start your career in B2B sales.',
    responsibilities: [
      'Generate qualified leads through outbound prospecting',
      'Conduct discovery calls with potential customers',
      'Collaborate with account executives on opportunities',
      'Maintain CRM data and activity records',
      'Meet and exceed monthly quotas'
    ],
    requirements: [
      '1+ years of sales or customer-facing experience',
      'Excellent communication skills',
      'Self-motivated and goal-oriented',
      'Familiarity with CRM systems',
      'Bachelor\'s degree preferred'
    ],
    benefits: [
      'Base salary plus commission',
      'Health benefits',
      'Career advancement opportunities',
      'Sales training and mentorship',
      'Fun and energetic team culture'
    ],
    tags: ['B2B Sales', 'Lead Generation', 'CRM', 'Communication']
  },
  {
    id: '9',
    title: 'Backend Engineer',
    company: 'DataFlow Inc.',
    location: 'Austin, TX',
    type: 'Full-time',
    category: 'Engineering',
    salary: '$115k - $155k',
    postedDate: '6 days ago',
    description: 'We are seeking a Backend Engineer to design and build scalable APIs and services. You will work on challenging technical problems in a collaborative environment.',
    responsibilities: [
      'Design and implement RESTful APIs',
      'Optimize database queries and performance',
      'Build microservices architecture',
      'Write clean and maintainable code',
      'Participate in system design discussions'
    ],
    requirements: [
      '4+ years of backend development experience',
      'Proficiency in Python, Go, or Java',
      'Experience with SQL and NoSQL databases',
      'Understanding of distributed systems',
      'Strong problem-solving abilities'
    ],
    benefits: [
      'Competitive salary',
      'Stock options',
      'Remote work options',
      'Health and dental insurance',
      'Learning budget'
    ],
    tags: ['Python', 'APIs', 'Microservices', 'Databases']
  },
  {
    id: '10',
    title: 'Content Marketing Specialist',
    company: 'ContentCreators',
    location: 'Remote',
    type: 'Remote',
    category: 'Marketing',
    salary: '$70k - $95k',
    postedDate: '3 days ago',
    description: 'Looking for a creative Content Marketing Specialist to develop and execute content strategies that engage our audience and drive growth.',
    responsibilities: [
      'Create compelling blog posts, guides, and case studies',
      'Develop content calendar and strategy',
      'Optimize content for SEO',
      'Collaborate with design and product teams',
      'Analyze content performance metrics'
    ],
    requirements: [
      '3+ years of content marketing experience',
      'Excellent writing and editing skills',
      'Understanding of SEO best practices',
      'Experience with content management systems',
      'Creative and strategic thinking'
    ],
    benefits: [
      'Fully remote position',
      'Flexible work hours',
      'Health benefits',
      'Professional development',
      'Supportive team environment'
    ],
    tags: ['Content Writing', 'SEO', 'Marketing Strategy', 'Analytics']
  },
  {
    id: '11',
    title: 'Mobile Developer (iOS)',
    company: 'AppMakers',
    location: 'Seattle, WA',
    type: 'Contract',
    category: 'Engineering',
    salary: '$100 - $150/hour',
    postedDate: '1 week ago',
    description: 'Contract opportunity for an iOS Developer to build a new mobile application. You will work with our product team to create a delightful user experience.',
    responsibilities: [
      'Develop iOS applications using Swift',
      'Implement pixel-perfect UI designs',
      'Integrate with REST APIs',
      'Optimize app performance',
      'Participate in code reviews'
    ],
    requirements: [
      '4+ years of iOS development experience',
      'Expert knowledge of Swift and SwiftUI',
      'Experience with iOS SDK and frameworks',
      'Understanding of mobile UI/UX principles',
      'Strong debugging skills'
    ],
    benefits: [
      'Competitive hourly rate',
      'Flexible contract terms',
      'Remote work option',
      'Interesting projects',
      'Collaborative team'
    ],
    tags: ['iOS', 'Swift', 'SwiftUI', 'Mobile Development']
  },
  {
    id: '12',
    title: 'Customer Success Manager',
    company: 'SupportPro',
    location: 'Boston, MA',
    type: 'Full-time',
    category: 'Sales',
    salary: '$75k - $100k',
    postedDate: '2 days ago',
    description: 'Join our customer success team to help clients achieve their goals and maximize value from our platform. You will be the trusted advisor for our enterprise customers.',
    responsibilities: [
      'Onboard new customers and ensure successful adoption',
      'Build strong relationships with key stakeholders',
      'Identify upsell and expansion opportunities',
      'Resolve customer issues and escalations',
      'Provide product feedback to internal teams'
    ],
    requirements: [
      '3+ years of customer success experience',
      'Experience with SaaS products',
      'Excellent communication and interpersonal skills',
      'Problem-solving mindset',
      'Ability to manage multiple accounts'
    ],
    benefits: [
      'Competitive salary and bonuses',
      'Health and wellness benefits',
      'Career growth opportunities',
      'Supportive team culture',
      'Work-life balance'
    ],
    tags: ['Customer Success', 'SaaS', 'Account Management', 'Communication']
  }
];
