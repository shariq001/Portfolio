import type { Illustration } from "../components/ProjectArt";
export const filters = ["All", "AI agents", "Web", "University"] as const;
export type Filter = (typeof filters)[number];
export interface Project {
  slug: string;
  number: number;
  title: string;
  category: Exclude<Filter, "All">;
  summary: string;
  detail: string;
  url: string;
  secondary?: string;
  role: string;
  heading: string;
  steps: [string, string, string, string];
  tags: string[];
  accent: string;
  mark: string;
  art: Illustration;
  question: string;
  answer: string;
}
export const projects: Project[] = [
  {
    slug: "career-vixa",
    number: 1,
    art: "publish",
    question: "How does it avoid repeated topics?",
    answer:
      "Before generating an article, the workflow checks the proposed topic against previous posts. The publisher sets the niche and schedule once. The check runs again for each new article.",
    title: "Career Vixa",
    category: "AI agents",
    summary: "Daily blog generation and scheduled publishing",
    detail:
      "At Israin Solutions, I built an AI publishing workflow that takes a niche and a publishing time as inputs. It checks previous posts to reduce repetition, then publishes a new article each day.",
    url: "https://career-vixa.vercel.app/",
    role: "Israin Solutions",
    heading: "Daily publishing",
    steps: [
      "Choose niche & time",
      "Check previous topics",
      "Generate a fresh article",
      "Publish on schedule",
    ],
    tags: ["AI automation", "Scheduling", "Antigravity"],
    accent: "#29cfba",
    mark: "CV",
  },
  {
    slug: "popart-agency",
    number: 2,
    art: "video",
    question: "How do visitors get to a quote?",
    answer:
      "The showreel gives visitors a way to judge the work before comparing production packages. They can choose a plan and send an enquiry from the same site.",
    title: "PopArt Agency",
    category: "Web",
    summary: "Multilingual website for a video production agency",
    detail:
      "I designed a client website where visitors can explore product videos, compare production packages and request a quote. The live Romanian site and English preview show the design in two languages.",
    url: "https://popart.agency/ro/",
    role: "Client work",
    heading: "Video production",
    steps: [
      "Explore the showreel",
      "Compare packages",
      "Select a production plan",
      "Request a quote",
    ],
    tags: ["Web design", "Multilingual UI"],
    accent: "#e684a9",
    mark: "PA",
    secondary: "https://israin-solutions.vercel.app/en/",
  },
  {
    slug: "ai-daily-briefing",
    number: 3,
    art: "briefing",
    question: "Where does verification happen?",
    answer:
      "The agent compares claims across independent sources before writing the report to Notion. GitHub Actions starts the Python workflow each night without a manual prompt.",
    title: "AI Daily Briefing",
    category: "AI agents",
    summary: "A nightly research agent that publishes to Notion",
    detail:
      "My Python agent researches AI news and cross-checks claims across independent sources. GitHub Actions runs it nightly, and the Gemini and Notion APIs turn the results into a published briefing.",
    url: "https://shariq001.github.io/AI-Daily-Briefing-Notion/",
    role: "Python / Gemini",
    heading: "Nightly briefing",
    steps: [
      "Run scheduled job",
      "Research AI news",
      "Cross-check sources",
      "Publish to Notion",
    ],
    tags: ["Python", "GitHub Actions", "Gemini API", "Notion API"],
    accent: "#7398ff",
    mark: "AI",
  },
  {
    slug: "tradeconnect",
    number: 4,
    art: "contract",
    question: "What does invoice approval cover?",
    answer:
      "Homeowners can review and approve an invoice for an agreed service. The workflow ends at approval. Payment processing is still pending.",
    title: "TradeConnect",
    category: "Web",
    summary: "Contracts and invoices for home service providers",
    detail:
      "I built a platform that takes homeowners and tradespeople from choosing a provider to drafting a contract, sending an invoice and approving it. Payment processing is not yet integrated.",
    url: "https://business-platform-ashy.vercel.app/",
    role: "Full-stack",
    heading: "Service agreement",
    steps: [
      "Choose a provider",
      "Draft a contract",
      "Send an invoice",
      "Approve the invoice",
    ],
    tags: ["Contracts", "Invoice workflows"],
    accent: "#44b5f6",
    mark: "TC",
  },
  {
    slug: "axiomflow",
    number: 5,
    art: "motion",
    question: "How does the intro lead into the site?",
    answer:
      "The two hands draw attention toward the center of the screen. The logo appears at the point where they meet, then gives way to the main interface.",
    title: "AxiomFlow",
    category: "Web",
    summary: "An animated introduction for a contract intelligence site",
    detail:
      "I choreographed the opening sequence around a human hand and a robotic hand reaching toward each other. The animation transitions into the logo before revealing the full website.",
    url: "https://high-end-ui-website.vercel.app/",
    role: "Motion design",
    heading: "Intro sequence",
    steps: [
      "Human hand enters",
      "Robotic hand reaches",
      "Reveal the logo",
      "Open the homepage",
    ],
    tags: ["UI motion", "Interaction design"],
    accent: "#b096ff",
    mark: "AF",
  },
  {
    slug: "wise-case-study",
    number: 6,
    art: "transfer",
    question: "What did the team test?",
    answer:
      "We simulated requests against six MySQL tables, checking how fees and exchange rates affected wallet balances and whether duplicate requests were rejected.",
    title: "Wise case study",
    category: "University",
    summary: "Multi-currency transfers and duplicate transaction checks",
    detail:
      "Our HITMS DBMS Lab team modeled a fintech database using six MySQL tables and an HTML interface. We tested transfer fees, wallet balances and duplicate requests. This is an academic simulation. ",
    url: "https://mushariq01.github.io/SEM3-DBMS-LAB-MID-PROJECT/",
    role: "DBMS Lab / Team",
    heading: "Transfer simulation",
    steps: [
      "Check customer status",
      "Calculate fees & FX",
      "Reject duplicate requests",
      "Record the transfer",
    ],
    tags: ["MySQL", "HTML", "Transactions"],
    accent: "#85da64",
    mark: "W",
  },
  {
    slug: "devvault",
    number: 7,
    art: "vault",
    question: "What happens if a price changes?",
    answer:
      "Our schema keeps the purchase price on the order item. Later catalog changes leave the original order intact, and temporary tokens limit access to downloads.",
    title: "DevVault",
    category: "University",
    summary: "A digital storefront with expiring download links",
    detail:
      "Our team built a MySQL schema and HTML interface for multi-file products. Order items keep the price paid even when the catalog changes. Temporary tokens control file downloads.",
    url: "https://mushariq01.github.io/SEM3-DBMS-LAB-FINAL-PROJECT/",
    role: "DBMS Lab / Team",
    heading: "Digital delivery",
    steps: [
      "Select a product bundle",
      "Lock purchase price",
      "Issue a temporary token",
      "Download digital assets",
    ],
    tags: ["MySQL", "HTML", "Access tokens"],
    accent: "#ffaf74",
    mark: "DV",
  },
  {
    slug: "smart-parking",
    number: 8,
    art: "parking",
    question: "Why use three data structures?",
    answer:
      "Our team used a circular queue for waiting vehicles, a stack to reverse the most recent action and a linked list to preserve the sequence of parking events.",
    title: "Smart Parking",
    category: "University",
    summary: "Parking allocation and waiting queue simulator",
    detail:
      "Our Fusion Four team built a Java CLI and a separate HTML and JavaScript simulator. A circular queue tracks waiting cars, a stack supports undo, and a linked list records history.",
    url: "https://mushariq01.github.io/SEM3-DS-LAB-CCP/",
    role: "Data Structures Lab / Team",
    heading: "Parking simulator",
    steps: [
      "Register a vehicle",
      "Check slot availability",
      "Queue if the lot is full",
      "Assign the next free slot",
    ],
    tags: ["Java CLI", "JavaScript", "HTML"],
    accent: "#ffdb59",
    mark: "SP",
  },
  {
    slug: "resume-builder",
    number: 9,
    art: "resume",
    question: "What can a signed-in user do?",
    answer:
      "Users can organize their experience and format a r\u00e9sum\u00e9 before downloading it. I built the interface with Next.js and Tailwind CSS and used Neon PostgreSQL for storage.",
    title: "Résumé Builder",
    category: "Web",
    summary: "Authenticated résumé creation and downloads",
    detail:
      "I built a Next.js app with Tailwind CSS and Neon PostgreSQL so users can sign in, organize their experience and download a formatted résumé.",
    url: "https://resume---builder.vercel.app/",
    role: "Next.js / PostgreSQL",
    heading: "Résumé workflow",
    steps: [
      "Sign in",
      "Add experience",
      "Format the document",
      "Download a résumé",
    ],
    tags: ["Next.js", "Tailwind CSS", "Neon PostgreSQL"],
    accent: "#74dfdd",
    mark: "RB",
  },
];
