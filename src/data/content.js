/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ALL SITE COPY LIVES HERE.
 *  Edit this file to update the site, no component changes needed.
 *  Layout, camera path and 3D props are wired up in `src/data/stations.js`.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Karan Sandhu",
  first: "Karan",
  last: "Sandhu",
  tagline: "Beyond Limits",
  role: "Software Developer",
  blurb:
    "I build software people depend on daily: sixteen months on flight optimization at Airbus, and a B2B SaaS I founded and wrote alone that now runs three companies, on the web and on both app stores.",
  location: "Georgetown / Hamilton, ON",
  email: "sandhk20@mcmaster.ca",
  website: "https://www.karansandhu.com",
  // Add `phone: "(905) 872-1595"` here if you want it listed publicly on the site.
  socials: [
    { label: "GitHub", handle: "sandhukaran", href: "https://github.com/sandhukaran" },
    {
      label: "LinkedIn",
      handle: "in/sandhukaran",
      href: "https://www.linkedin.com/in/sandhukaran",
    },
    { label: "Email", handle: "sandhk20@mcmaster.ca", href: "mailto:sandhk20@mcmaster.ca" },
  ],
};

export const highlights = [
  {
    stat: "16 mo",
    label: "Software developer at Airbus",
    body: "Shipped features on a production flight optimization tool across a C++ computation backend and a C#/.NET desktop frontend, in two-week sprints.",
  },
  {
    stat: "700+",
    label: "Users on TrackMyLawn",
    body: "Founded and wrote a multi-tenant B2B SaaS on my own. Three commercial partners, 40 crew and 700 active users, live on the App Store and Google Play.",
  },
  {
    stat: "3.9",
    label: "GPA / 4.0",
    body: "Computer Science Co-op at McMaster, graduating April 2027, alongside five teaching assistant appointments across three courses.",
  },
  {
    stat: "Rust",
    label: "Current capstone",
    body: "Owning the networking component of a phones-as-controllers games platform: WebSocket session handshake and WebRTC data channels, learned from scratch.",
  },
];

export const about = {
  heading: "About",
  kicker: "Station 01",
  paragraphs: [
    "I'm a final-year Computer Science co-op student at McMaster, graduating in April 2027. I spend most of my time somewhere between low-level systems and the browser, and the two things that have shaped me most are an internship and a company.",
    "The internship was sixteen months at Airbus in Waterloo, on a production flight optimization tool with a C++ computation core and a C#/.NET desktop frontend, plus a Vue.js design system used across their aviation products. Sixteen months rather than four meant watching features go from a sprint planning conversation all the way through to release.",
    "The company is TrackMyLawn, a multi-tenant B2B SaaS I founded and wrote as the only engineer. Three landscaping companies run their daily operations on it: an admin dashboard, a crew field app and a customer portal, published on both app stores. The hard parts were never the features. They were tenant isolation, invoice numbering under concurrent writes, and keeping a job log intact when a photo upload fails on a site with one bar of signal.",
    "This year I'm the networking owner on my capstone team, building WebRTC and WebSocket communication against a Rust coordination server, which is my first time in Rust. I also teach: five TA appointments across three courses, from C and Linux to intro web development, and Data Structures and Algorithms this winter.",
  ],
};

export const experience = [
  {
    role: "Software Developer Intern",
    org: "Airbus",
    place: "Waterloo, ON",
    period: "May 2025 - Aug 2026",
    tags: ["C++", "C#", ".NET", "Vue.js", "Agile"],
    points: [
      "Maintained a production flight optimization tool, shipping features across a C++ computation backend and a C#/.NET desktop frontend.",
      "Built reusable components for an internal Vue.js design system, standardising UI across Airbus digital aviation tools.",
      "Delivered work in two-week agile sprints with cross-functional teams, participating in code review, testing and release across a large codebase.",
    ],
  },
  {
    role: "Founder & Sole Developer",
    org: "TrackMyLawn Inc.",
    place: "Ontario",
    period: "Aug 2024 - Present",
    tags: ["Next.js", "TypeScript", "React Native", "PostgreSQL", "SaaS"],
    points: [
      "Shipped a multi-tenant B2B SaaS with admin, crew and client apps to the App Store and Google Play, with tenant isolation enforced in-database.",
      "Built a billing engine with bulk invoicing, server-rendered PDFs, and invoice sequences reserved in-database to survive concurrent writes.",
      "Designed a scheduling engine deriving due status from service history, with grace windows, seasonal pausing and weather-aware rescheduling.",
      "Hardened the crew app for weak-signal sites, decoupling uploads from job records; scaled to 3 partners, 40 crew and 700 active users.",
    ],
  },
  {
    role: "Teaching Assistant, 5 appointments across 3 courses",
    org: "McMaster University",
    place: "Hamilton, ON",
    period: "Sept 2024 - Present",
    tags: ["C", "Linux", "Git", "React", "TypeScript"],
    points: [
      "Rehired for SFWRENG 2XC3 (C, Linux & Git) across multiple terms; lead 4 hrs/week of labs covering shell scripting, pipes and filters, version control and low-level C, and administer practical assessments.",
      "Selected for SFWRENG 3K04 (Software Development for Mechatronics), teaching software development to engineering students outside the computing program.",
      "Rehired and delivered labs for COMPSCI 1XD3 (Intro to Web Development) on React, TypeScript, Bootstrap and jQuery.",
    ],
  },
];

export const earlierExperience = [
  { role: "Web Administrator & Operations Manager", org: "GNW Landscaping, Georgetown" },
  { role: "Private Tutor, Computer Science", org: "Self-employed" },
  { role: "Food Services Assistant", org: "McMaster University" },
];

export const projects = [
  {
    title: "Phone-as-Controller Platform (PaC)",
    subtitle: "Capstone, networking component owner",
    period: "Sept 2026 - Apr 2027",
    featured: true,
    points: [
      "Own the phone-as-controller networking component, carrying live controller input from browser clients to a Rust coordination server.",
      "Implementing the WebSocket session handshake and WebRTC data channel negotiation for low-latency peer-to-peer play.",
      "Built on a Protocol Buffers wire format shared across the Godot and TypeScript SDKs, in a team of seven.",
    ],
    tags: ["Rust", "WebRTC", "WebSockets", "Protocol Buffers", "Godot", "TypeScript"],
    href: null,
  },
  {
    title: "Foosgoos",
    subtitle: "Computer vision foosball tracker",
    period: "Aug 2025 - Aug 2026",
    featured: true,
    points: [
      "Directed development of an automated foosball tracking system built on a wired, local laptop-processing architecture.",
      "Engineered an ML pipeline processing overhead camera feeds to track high-speed ball movement and automate real-time scorekeeping.",
      "Scaled the prototype into a permanent office tool that aggregates match data into monthly performance reports and leaderboards.",
    ],
    tags: ["Python", "OpenCV", "Machine Learning", "Data Analytics", "Hardware"],
    href: null,
  },
  {
    title: "BookHive",
    subtitle: "University library system built with Next.js, Drizzle and Neon",
    period: "Jan 2025",
    points: [
      "Production-grade library system with a public app and admin interface, featuring automated borrowing reminders, digital receipts and secure ID uploads.",
    ],
    tags: ["Next.js", "TypeScript", "Neon", "Drizzle ORM"],
    href: null,
  },
  {
    title: "TravelEase",
    subtitle: "Route & schedule optimizer",
    period: "2024",
    points: [
      "App that optimizes employee schedules using Node.js, React and the Maps API to calculate the most efficient routes.",
    ],
    tags: ["Node.js", "React", "Maps API"],
    href: null,
  },
  {
    title: "LinearLab",
    subtitle: "Linear algebra visualiser",
    period: "2024",
    points: [
      "Interactive visual interface for understanding matrix transformations, eigenvectors and other linear algebra concepts.",
    ],
    tags: ["JavaScript", "Canvas", "Math"],
    href: null,
  },
  {
    title: "GNW Website",
    subtitle: "Responsive marketing site",
    period: "2023",
    points: [
      "Responsive, user-friendly site to showcase services, improve customer engagement and streamline the company's online presence.",
    ],
    tags: ["React", "CSS"],
    href: null,
  },
];

export const skills = [
  {
    group: "Languages & Markup",
    items: [
      "Python",
      "Java",
      "C",
      "C++",
      "C#",
      "Rust",
      "JavaScript",
      "TypeScript",
      "SQL",
      "HTML",
      "CSS",
    ],
  },
  {
    group: "Frameworks & Libraries",
    items: [
      "Next.js",
      "React.js",
      "React Native",
      "Vue.js",
      ".NET",
      "Node.js",
      "Express.js",
      "Drizzle ORM",
      "Godot",
      "OpenCV",
      "Three.js",
      "Tailwind CSS",
    ],
  },
  {
    group: "Tools & Technologies",
    items: [
      "Linux",
      "Shell Scripting",
      "Git",
      "Docker",
      "CI/CD",
      "Vercel",
      "WebRTC",
      "WebSockets",
      "App Store & Google Play",
      "Upstash (Redis + QStash)",
      "Resend",
      "ImageKit",
    ],
  },
  { group: "Databases", items: ["PostgreSQL (Neon)", "MySQL", "MongoDB", "Redis"] },
];

export const extracurriculars = [
  {
    role: "Chief Technical Officer",
    org: "Lexingworth, McMaster University",
    points: [
      "Oversee the design, development and deployment of the club's website, ensuring a seamless user experience.",
      "Collaborate with club leadership to drive technology initiatives and implement best practices for system maintenance and security.",
    ],
  },
  {
    role: "Private Tutor, Computer Science",
    org: "Self-employed",
    points: [
      "Tutored two first-year students through their first year of programming coursework over the 2024-25 academic year.",
    ],
  },
  {
    role: "McMaster Start Coding",
    org: "McMaster University",
    points: ["Taught functional programming with visual tools to elementary school students."],
  },
  {
    role: "sciFUNdamentals",
    org: "McMaster University",
    points: [
      "Designed demo kits for volunteer teachers presenting science demos to elementary school students.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Applied Science, Computer Science (Co-op), graduating April 2027",
  school: "McMaster University",
  place: "Hamilton, ON",
  gpa: "3.9 / 4.0",
  courses: [
    "Data Structures & Algorithms",
    "Concurrent Systems",
    "Natural Language Processing",
    "Computer Architecture",
    "Linear Optimization",
  ],
};

export const contact = {
  heading: "Thanks for making the trip",
  body: "I'm graduating in April 2027 and looking for new grad software engineering roles starting that summer: backend, full-stack, or anything close to systems and real users. Open to Toronto, the Waterloo region, or remote across Canada.",
};
