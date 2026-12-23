export type Track = {
  id: string
  name: string
  /** One line: what the job is */
  line: string
  /** 0 none, 1 a little, 2 about half the work, 3 most of the work */
  coding: 0 | 1 | 2 | 3
  about: string
  fits: string[]
  tools: string[]
  /** SAMPLE syllabus */
  stages: { title: string; text: string }[]
  project: string
  roles: string[]
}

export const codingLabel = ['No coding', 'A little coding', 'About half coding', 'Mostly coding'] as const

/** Ordered from least to most coding. The page relies on this order. */
export const tracks: Track[] = [
  {
    id: 'digital-marketing',
    name: 'Digital marketing',
    line: 'Get the right people to notice, click and buy.',
    coding: 0,
    about:
      'You plan campaigns, write and test ads, and read the numbers to decide what to change next. It suits people who like both words and results.',
    fits: ['You enjoy writing or social media', 'You are curious about why people buy', 'You want to freelance or run your own business'],
    tools: ['Meta Ads', 'Google Ads', 'Google Analytics', 'Search Console', 'Canva'],
    stages: [
      { title: 'Foundations', text: 'Customers, offers, and how online channels fit together.' },
      { title: 'Search and social', text: 'SEO, content planning, and running paid ads on a small budget.' },
      { title: 'Measurement', text: 'Tracking, reports, and deciding what to stop.' },
      { title: 'Live campaign', text: 'Plan, launch and review one real campaign.' },
    ],
    project: 'A complete campaign with ads, a landing page and a results report.',
    roles: ['Digital marketing executive', 'SEO analyst', 'Performance marketer'],
  },
  {
    id: 'ai-scrum-master',
    name: 'AI Scrum Master',
    line: 'Keep a tech team organised, with AI doing the busywork.',
    coding: 0,
    about:
      'You run the meetings, clear blockers and keep work moving for a software team. AI tools handle notes, summaries and reports so you can focus on people.',
    fits: ['You are the one who organises everyone', 'You have worked in operations, teaching or HR', 'You want a tech role without programming'],
    tools: ['Jira', 'Confluence', 'Scrum', 'Kanban', 'AI assistants'],
    stages: [
      { title: 'How software gets built', text: 'Roles, releases, and the words teams use.' },
      { title: 'Scrum in practice', text: 'Sprints, stand-ups, planning and retrospectives.' },
      { title: 'AI for delivery', text: 'Draft user stories, summarise meetings and spot risks.' },
      { title: 'Run a sprint', text: 'Lead a practice team through a full sprint.' },
    ],
    project: 'A full sprint run on a Jira board, with reports and a retrospective.',
    roles: ['Scrum Master', 'Project coordinator', 'Delivery associate'],
  },
  {
    id: 'ai-native',
    name: 'AI native',
    line: 'Build working tools by directing AI.',
    coding: 1,
    about:
      'You learn to break down a problem, direct AI tools to solve it, and check the result. You finish with automations and small apps that people can use.',
    fits: ['You already use ChatGPT or Claude daily', 'You have ideas but no developer', 'You want to be faster in your current job'],
    tools: ['Claude', 'ChatGPT', 'n8n', 'APIs', 'Python basics'],
    stages: [
      { title: 'Working with AI', text: 'Clear instructions, context, and checking answers.' },
      { title: 'Automations', text: 'Connect forms, sheets, email and chat.' },
      { title: 'Assistants and agents', text: 'Give AI your documents and tools, safely.' },
      { title: 'Ship a tool', text: 'Build something and put it in front of real users.' },
    ],
    project: 'An AI assistant that answers questions from your own documents.',
    roles: ['AI automation associate', 'Prompt and workflow designer', 'AI product analyst'],
  },
  {
    id: 'cyber-security',
    name: 'Cyber security',
    line: 'Find the weak spots before attackers do.',
    coding: 1,
    about:
      'You learn how networks and systems are attacked, and how to detect and stop it. Patience and attention to detail matter more than coding.',
    fits: ['You notice small things that look wrong', 'You like puzzles and investigation', 'You have a networking or support background'],
    tools: ['Linux', 'Wireshark', 'Nmap', 'Burp Suite', 'SIEM tools'],
    stages: [
      { title: 'Networks and systems', text: 'How computers talk, and where that goes wrong.' },
      { title: 'Common attacks', text: 'Phishing, web attacks and malware, in a safe lab.' },
      { title: 'Defence', text: 'Monitoring, alerts and responding to an incident.' },
      { title: 'Security review', text: 'Test a practice system and write up what you found.' },
    ],
    project: 'A security assessment report on a lab environment.',
    roles: ['SOC analyst', 'Security analyst trainee', 'IT security support'],
  },
  {
    id: 'data-science',
    name: 'Data science',
    line: 'Turn messy numbers into a clear decision.',
    coding: 2,
    about:
      'You clean data, look for patterns, and explain what they mean to people who make decisions. Commerce, maths and science graduates often feel at home here.',
    fits: ['You are comfortable with numbers', 'You already like Excel', 'You ask “how do we know that?”'],
    tools: ['Python', 'SQL', 'Pandas', 'Power BI', 'scikit-learn'],
    stages: [
      { title: 'Python and SQL', text: 'Enough code to load, clean and question data.' },
      { title: 'Statistics', text: 'What the numbers can and cannot tell you.' },
      { title: 'Machine learning', text: 'Train simple models and check them honestly.' },
      { title: 'Tell the story', text: 'Dashboards and a presentation of your findings.' },
    ],
    project: 'An end-to-end analysis with a dashboard and a prediction model.',
    roles: ['Data analyst', 'Junior data scientist', 'BI analyst'],
  },
  {
    id: 'python-full-stack',
    name: 'Python full stack',
    line: 'Build whole web apps in a beginner-friendly language.',
    coding: 3,
    about:
      'You build the part people see and the part that runs behind it. Python reads almost like English, so it is a gentle way into real programming.',
    fits: ['You like making things that work', 'You want to code but feel nervous about it', 'You may move into AI or data later'],
    tools: ['Python', 'Django', 'FastAPI', 'React', 'PostgreSQL'],
    stages: [
      { title: 'Programming basics', text: 'Python from zero, with daily practice.' },
      { title: 'Front end', text: 'HTML, CSS, JavaScript and React.' },
      { title: 'Back end', text: 'Databases, APIs and logins.' },
      { title: 'Full project', text: 'Build an app and put it online.' },
    ],
    project: 'A working web app with logins and a database, live on the internet.',
    roles: ['Python developer', 'Junior full stack developer', 'Back-end developer'],
  },
  {
    id: 'java-full-stack',
    name: 'Java full stack',
    line: 'Build the systems that banks and large companies run on.',
    coding: 3,
    about:
      'Java is widely used in large companies. It takes more discipline at the start, and gives you strong programming habits that carry over to other languages.',
    fits: ['You want to work in a large IT company', 'You like structure and clear rules', 'You can practise most days'],
    tools: ['Java', 'Spring Boot', 'React', 'MySQL', 'Git'],
    stages: [
      { title: 'Core Java', text: 'Programming from zero, then object-oriented thinking.' },
      { title: 'Front end', text: 'HTML, CSS, JavaScript and React.' },
      { title: 'Spring Boot', text: 'APIs, databases and security.' },
      { title: 'Full project', text: 'Build, test and deploy an application.' },
    ],
    project: 'A banking-style application with accounts, roles and reports.',
    roles: ['Java developer', 'Junior full stack developer', 'Software engineer trainee'],
  },
]

export const trackById = (id?: string | null) => tracks.find((t) => t.id === id)
