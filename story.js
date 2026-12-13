// Content and scoring. One change per milestone, in reading order.
const links = {
  lacontra: ["Visit La Contra", "https://lacontraroom.com/en?srsltid=AY6E961ZCZCLLQY7kawV2wB2SskUXBHr4mzTvF_cBxyZ2o77h4w6kxZK"],
  anza: ["Discover what we built", "https://anza30.com/"],
  newsletter: ["Explore Built in Europe", "https://builtineurope.substack.com/"],
  whatsapp: ["WhatsApp", "https://wa.me/34605493022"],
  job: ["Jordi’s Chief of Staff", "https://careers.factorial.com/job_posting/chief-of-staff-to-the-ceo-337931"],
  cv: ["View CV", "assets/documents/oscar-martinez-cv.pdf"],
  linkedin: ["LinkedIn", "https://www.linkedin.com/in/oscarmartinezcubel/"],
  contact: ["Let’s talk", "mailto:oscar.martinez.cubel@gmail.com"],
};

const skills = [
  {"id": "PS", "name": "Problem Solving", "explanation": "A great Chief of Staff can spot problems before they arise, make sense of complex situations and challenge existing assumptions. Bringing solutions, rather than just problems, to the CEO is key to this role."},
  {"id": "OE", "name": "Ownership & Execution", "explanation": "The CEO needs someone who can take an idea or a problem, make it their own and see it through to completion. This requires proactivity, strong project management skills and an exceptional level of attention to detail."},
  {"id": "SC", "name": "Stakeholder Communication", "explanation": "Acting as an extension of the CEO requires the ability to communicate clearly, influence decisions and build strong relationships with people across all levels of the organization, as well as external stakeholders."},
  {"id": "SI", "name": "Startup & Investor Expertise", "explanation": "Working alongside the CEO of a fast-growing tech company requires an understanding of how startups operate and scale, how investors think, and the dynamics behind fundraising, investments and M&A."},
  {"id": "AI", "name": "AI & Technology", "explanation": "A great Chief of Staff should constantly look for ways to do things better and faster. Knowing how to leverage AI, build automations and develop systems is key to multiplying both their own productivity and that of the CEO."},
];

const chapters = [
  "The beginnings",
  "Becoming a professional",
  "Taking the leap",
  "Building beyond my day job",
  "From writing to investing",
  "Choosing my next mission",
];

const scenes = [
  { chapter: 0, scene: 0, location: "", character: "oscar", environment: "opening", dialogue: "", gain: {} },

  // The beginnings
  {
    chapter: 1, scene: 1, location: "1999 · Alfafar, Spain",
    character: "child", environment: "valencia",
    dialogue: "I grew up in Alfafar, a small town outside of Valencia. I loved playing football and soon realized I loved business, too. I spent my afternoons buying clothes from China and selling them to my teammates.",
    gain: {},
  },
  {
    chapter: 1, scene: 2, location: "2017–2021 · Valencia",
    character: "student", environment: "store",
    link: "lacontra",
    focus: "helping my uncle build a clothing store from scratch",
    dialogue: "While studying International Business at university, I learned what it meant to be an entrepreneur by helping my uncle build a clothing store from scratch.",
    gain: {"OE": 0.5},
  },
  {
    chapter: 1, scene: 3, location: "2019–2020 · New York",
    character: "student", environment: "newyork",
    focus: "moved to New York",
    dialogue: "During my third year at university, I moved to New York to study for a year. That experience opened my eyes and completely changed my perspective on the world.",
    gain: {"SC": 0.5},
  },
  {
    chapter: 1, scene: 4, location: "2020–2021 · Germany & the Netherlands",
    character: "student", environment: "intern",
    route: ["New York", "Munich", "Amsterdam"],
    focus: "landed internships",
    dialogue: "With no warm introductions, I sent over 300 applications. I landed internships at Smartpatient, a startup in Munich, and then at Kraft Heinz in Amsterdam.",
    gain: {"OE": 0.5, "SI": 0.5},
  },

  // Becoming a professional
  {
    chapter: 2, scene: 1, location: "2021–2023 · Barcelona",
    character: "consultant", environment: "barcelona",
    focus: "led the development of an app for inventory counts",
    dialogue: "I moved to Barcelona to join Deloitte. I assessed supply chain and financial risks and helped clients put controls in place. I also led the development of an app for inventory counts.\n\nAnd I made slides. A lot of slides.",
    gain: {"PS": 2, "SC": 1.5},
  },
  {
    chapter: 2, scene: 2, location: "2023 · Deloitte",
    character: "consultant", environment: "senior",
    focus: "promoted to Senior Consultant",
    dialogue: "I was promoted to Senior Consultant in less than two years.",
    gain: {"OE": 0.5},
    achievement: "Senior Consultant",
  },
  {
    chapter: 2, scene: 3, location: "2021–2023 · Barcelona",
    character: "listener", environment: "podcast",
    focus: "building my network",
    dialogue: "Outside work, I started building my network and became an avid listener of the Itnig podcast.",
    gain: {"SI": 0.5},
  },

  // Taking the leap
  {
    chapter: 3, scene: 1, location: "2024 · Dubai, UAE · Efficio",
    character: "professional", environment: "dubai",
    dialogue: "In 2024, I joined Efficio, the world’s largest independent procurement and supply chain consultancy. I moved to Dubai to work on major energy and infrastructure projects across the Middle East.",
    gain: {},
  },
  {
    chapter: 3, scene: 2, location: "2024 · Efficio",
    character: "professional", environment: "system",
    focus: "built a system to match available consultants with teams that needed help",
    dialogue: "I built a system to match available consultants with teams that needed help. It wasn’t glamorous, but we needed it. It changed how we organized and staffed teams across the Middle East.",
    gain: {"PS": 0.5, "OE": 1, "AI": 1},
  },
  {
    chapter: 3, scene: 3, location: "2025–2026 · Efficio",
    character: "professional", environment: "projects",
    focus: "coordinate work across an international procurement team of 20+ people",
    dialogue: "I’ve worked on strategy and implementation. Today, I coordinate work across an international procurement team of 20+ people.\n\nI set KPIs and build dashboards to report progress to a multibillion-dollar energy company’s board and senior leaders.",
    gain: {"PS": 1, "OE": 1, "SC": 1, "AI": 0.5},
  },
  {
    chapter: 3, scene: 4, location: "2026 · Dubai, UAE · Efficio",
    character: "manager", environment: "manager",
    focus: "the youngest Manager",
    dialogue: "At 26, I became the youngest Manager in Efficio's Dubai office.",
    gain: {"OE": 0.5},
    achievement: "Manager",
  },

  // Building beyond my day job
  {
    chapter: 4, scene: 1, location: "2024 · Dubai, UAE",
    character: "writer", environment: "desk",
    dialogue: "I’d been following Europe’s startup scene for years. I wanted to be part of it, so I spent my evenings and weekends researching startups and writing about them.",
    gain: {},
  },
  {
    chapter: 4, scene: 2, location: "2024 · Built in Europe",
    character: "writer", environment: "newsletter",
    dialogue: "That’s how my newsletter Built in Europe started. Every week, I profiled an early-stage European startup and the people behind it.",
    gain: {},
  },
  {
    chapter: 4, scene: 3, location: "2024–2026 · Built in Europe",
    character: "writer", environment: "network",
    focus: "met incredible founders and investors",
    dialogue: "Over two years and 50+ editions, I met incredible founders and investors, built my own network and got to know the startup ecosystem from the inside.",
    gain: {"SC": 0.5, "SI": 1},
    link: "newsletter",
  },

  // From writing to investing
  {
    chapter: 5, scene: 1, location: "2026 · Anza30",
    character: "founder", environment: "partners",
    dialogue: "What started as a newsletter became something much bigger. Together with two friends, I co-founded Anza30.",
    gain: {},
  },
  {
    chapter: 5, scene: 2, location: "2026 · Anza30",
    character: "founder", environment: "community",
    focus: "40 ambitious professionals",
    dialogue: "We brought together 40 ambitious professionals and raised $800k to invest in early-stage startups. We’ve already deployed $120k across four startups.",
    gain: {"SC": 0.5, "SI": 0.5},
    emphasis: ["40 ambitious professionals", "$800k", "$120k", "four startups"],
  },
  {
    chapter: 5, scene: 3, location: "2026 · Anza30",
    character: "founder", environment: "documents",
    focus: "We built everything from scratch.",
    dialogue: "From fundraising, legal structuring and governance to sourcing, due diligence and investment negotiations. We built everything from scratch.",
    gain: {"PS": 0.5, "SI": 0.5},
  },
  {
    chapter: 5, scene: 4, location: "2026 · Anza30",
    character: "founder", environment: "tools",
    focus: "leveraging AI",
    dialogue: "We built our own website, investment workflows and internal tools, leveraging AI along the way.",
    gain: {"AI": 1.5},
  },
  {
    chapter: 5, scene: 5, location: "2026 · Anza30",
    character: "founder", environment: "venture",
    dialogue: "",
    gain: {},
    achievement: "Venture unlocked",
    metrics: [["Raised", "$800k"], ["Deployed", "$120k"], ["Startups", "4"], ["Members", "40"]],
    link: "anza",
  },

  // Choosing my next mission
  {
    chapter: 6, scene: 1, location: "December 2026 · Berkeley Haas",
    character: "oscar", environment: "letter",
    dialogue: "A few days ago, I got admitted to the MBA program at Berkeley Haas. It’s my chance to move to San Francisco and make the switch from consulting to a full-time role at a Silicon Valley startup.",
    gain: {},
  },
  {
    chapter: 6, scene: 2, location: "December 2026 · Spain",
    character: "oscar", environment: "spain",
    dialogue: "But my ultimate goal in life is to contribute to the growth of the Spanish startup ecosystem.",
    gain: {},
    emphasis: ["the Spanish startup ecosystem."],
  },
  {
    chapter: 6, scene: 3, location: "December 2026",
    character: "oscar", environment: "paths",
    dialogue: "I genuinely believe I can have a much greater impact at Factorial than by pursuing an MBA.",
    gain: {},
  },
  {
    chapter: 6, scene: 4, location: "December 2026 · Barcelona",
    character: "oscar", environment: "choose",
    dialogue: "And if given the opportunity, I wouldn't hesitate for a second.",
    gain: {},
  },
  {
    chapter: 6, scene: 5, location: "December 2026 · Barcelona",
    character: "oscar", environment: "drive",
    focus: "motivated to make this work",
    dialogue: "I know how much I still have to learn. But I also know exactly why I want to be here. You will find it very difficult to find someone more motivated to make this work.",
    gain: {},
    achievement: "Drive Boost unlocked",
    drive: {"SI": 1, "AI": 1},
  },
  {
    chapter: 6, scene: 6, location: "Barcelona",
    character: "oscar", environment: "closing",
    dialogue: "",
    gain: {},
  },
];
