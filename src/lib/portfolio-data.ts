/** All portfolio content. Source of truth: Mahendra's résumé. */

/** Files should be placed inside the public folder. */
const portrait: string | null = "/mahendra-varma-portrait.png";
const resume: string | null = "/resume.pdf";

export const profile = {
  name: "Bommidi Mahendra Varma",
  shortName: "Mahendra Varma",
  headline: "B.Tech CSE Student · Aspiring Software Engineer",
  location: "Narsapur, Andhra Pradesh",
  phone: "+91 95536 38615",
  phoneHref: "tel:+919553638615",
  email: "varmamahendra255@gmail.com",
  github: "https://github.com/Mahendra-35",
  linkedin: "https://www.linkedin.com/in/mahendra-varma-bommidi-488b10343/",
  portrait,
  resume,
  resumeFileName: "Bommidi-Mahendra-Varma-Resume.pdf",
};

export const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Credentials" },
  { id: "contact", label: "Contact" },
] as const;

/** What Mahendra can take on, drawn from the skills and projects below. */
export const services = [
  {
    title: "Web application development",
    text: "Web apps with Python and Django on the back end and React or HTML, CSS and JavaScript in the browser.",
    tags: ["Python", "Django", "React.js"],
  },
  {
    title: "REST APIs & databases",
    text: "REST APIs with Django REST Framework, and SQL queries from joins and subqueries to CTEs and window functions.",
    tags: ["Django REST Framework", "SQL", "DBMS"],
  },
  {
    title: "Cloud fundamentals on AWS",
    text: "Setting up and working with core AWS services, practised during the AWS with AI internship.",
    tags: ["IAM", "EC2", "S3"],
  },
  {
    title: "Data analysis dashboards",
    text: "Interactive Excel dashboards with charts and summary metrics that turn raw data into clear insights.",
    tags: ["Excel", "Data Analysis", "Visualisation"],
  },
];

export type SkillGroup = {
  title: string;
  skills: string[];
  wide?: boolean;
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    skills: ["Python", "Java (Basic)"],
  },
  {
    title: "Programming Concepts",
    skills: ["Object-Oriented Programming", "Software Development Life Cycle"],
  },
  {
    title: "Web Technologies",
    skills: ["HTML5", "CSS3", "JavaScript (Basic)", "Django (Basic)"],
  },
  {
    title: "Databases",
    skills: [
      "SQL",
      "DBMS",
      "Joins",
      "Subqueries",
      "CTEs",
      "Aggregate Functions",
      "Window Functions",
    ],
    wide: true,
  },
  {
    title: "Cloud",
    skills: [
      "AWS IAM",
      "Amazon EC2",
      "Amazon S3",
      "Cloud Computing Fundamentals",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: ["VS Code", "Git", "GitHub", "Excel"],
  },
  {
    title: "Soft Skills",
    skills: [
      "Quick Learner",
      "Time Management",
      "Adaptability",
      "Team Collaboration",
    ],
    wide: true,
  },
];

export const projectFilters = [
  "All",
  "Full Stack",
  "Web Apps",
  "Data Analysis",
] as const;

export type ProjectFilter = (typeof projectFilters)[number];

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  stack: string[];
  categories: Exclude<ProjectFilter, "All">[];
  github: string;
  art: "booking" | "shield" | "dashboard";
};

export const projects: Project[] = [
  {
    slug: "appointment-booking-system",
    title: "Appointment Booking System",
    subtitle: "Full-stack doctor appointment booking",
    summary:
      "A full-stack system where users sign in, browse doctors and manage their appointments, with a React front end talking to a Django REST API.",
    highlights: [
      "Developed a full-stack doctor appointment booking system with user authentication, doctor browsing and appointment management.",
      "Integrated REST APIs using Axios and implemented client-side routing using React Router.",
    ],
    stack: ["React.js", "Django REST Framework", "SQLite"],
    categories: ["Full Stack", "Web Apps"],
    github: "https://github.com/Mahendra-35/AppointmentBookingSystem",
    art: "booking",
  },
  {
    slug: "scamshield",
    title: "ScamShield",
    subtitle: "Online scam awareness and risk checker",
    summary:
      "A web application that helps people spot potential online scams in suspicious messages and links, and encourages safer digital habits.",
    highlights: [
      "Developed a web application to help users identify potential online scams involving suspicious messages and links.",
      "Designed a user-friendly interface to promote scam awareness and safer digital practices.",
    ],
    stack: ["Python", "Django", "HTML", "CSS", "JavaScript"],
    categories: ["Web Apps"],
    github: "https://github.com/Mahendra-35/SCAM_SCHIELD",
    art: "shield",
  },
  {
    slug: "excel-sales-dashboard",
    title: "Excel Sales Dashboard",
    subtitle: "Interactive sales analysis",
    summary:
      "An interactive Excel dashboard that analyses sales data and presents performance, trends and key business insights.",
    highlights: [
      "Created an interactive dashboard to analyse sales data and present key business insights.",
      "Used charts, summary metrics and visualisations to present sales performance and trends.",
    ],
    stack: ["Microsoft Excel", "Data Analysis", "Data Visualization"],
    categories: ["Data Analysis"],
    github: "https://github.com/Mahendra-35/Excel-Sales-DashBoard",
    art: "dashboard",
  },
];

export const education = [
  {
    school: "Swarnandhra College of Engineering and Technology, Narsapur",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2023 – 2027",
    result: "CGPA 7.51 / 10",
  },
  {
    school: "Sri YN College Diamond Jubilee, Narsapur",
    degree: "Intermediate (MPC)",
    period: "2021 – 2023",
    result: "Percentage 67%",
  },
];

export const internship = {
  title: "AWS with AI Internship",
  company: "App Genius",
  mode: "Online",
  points: [
    "Completed an online internship focused on AWS Cloud and Artificial Intelligence fundamentals.",
    "Learned and practised AWS services including IAM, EC2, S3 and VPC.",
    "Gained exposure to cloud infrastructure, AWS services and basic AI concepts.",
  ],
};

export const certifications = [
  {
    issuer: "ServiceNow",
    title: "Certified Implementation Specialist – Data Foundations",
    detail: "CMDB and CSDM (CIS-DF)",
    date: "August 2026",
  },
  {
    issuer: "Salesforce",
    title: "Certified Agentforce Specialist",
    detail: "Salesforce AI agent platform",
    date: null,
  },
];

export const achievements = [
  {
    value: "2",
    title: "Industry certifications",
    text: "Certified by ServiceNow (CIS-DF) and Salesforce (Agentforce Specialist).",
  },
  {
    value: "3",
    title: "Projects on GitHub",
    text: "A booking system, a scam risk checker and a sales dashboard.",
  },
  {
    value: "AWS",
    title: "Cloud & AI internship",
    text: "Completed the AWS with AI online internship at App Genius.",
  },
  {
    value: "7.51",
    title: "B.Tech CGPA",
    text: "Out of 10, in Computer Science and Engineering.",
  },
];