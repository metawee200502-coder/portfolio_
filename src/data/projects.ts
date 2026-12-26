export type ProjectId =
  | "wonwan" | "chanel" | "supercare" | "spendsense"
  | "sut-findback" | "hotel-booking" | "healthcare-clinic";

export type ProjectImage = { src: string; alt: string; caption: string; kind: "wide" | "phone" | "tablet" };
export type ProjectLink = { kind: "github" | "figma" | "canva"; href: string };
export type FeatureGroup = { title?: string; items: string[] };

export type Project = {
  id: ProjectId;
  name: string;
  tier: "featured" | "archive";
  category: string;
  period: string;
  type: string;
  /** Left out when the team setup has not been confirmed. */
  team?: string;
  summary: string;
  overview: string[];
  role: string[];
  roleNote?: string;
  stackTitle: "Technology Stack" | "Tools";
  stack: { title?: string; items: string[] }[];
  /** Short list for previews. */
  mainTech: string[];
  features: FeatureGroup[];
  ai?: { note: string; items: { name: string; body: string }[] };
  scopeNote?: string;
  cover: { src: string; alt: string };
  gallery: { title?: string; images: ProjectImage[] }[];
  galleryNote?: string;
  links: ProjectLink[];
};

const wide = (name: string) => `/images/wide/${name}.webp`;
const phone = (name: string) => `/images/phone/${name}.webp`;

export const projects: Project[] = [
  {
    id: "wonwan",
    name: "Wonwan",
    tier: "featured",
    category: "Book Marketplace & Exchange Platform",
    period: "Year 3, Semester 1",
    type: "Web Application",
    team: "Primarily developed independently",
    summary: "A Thai-style marketplace where people buy, sell and exchange books, with AI features that help them find the next one.",
    overview: [
      "Wonwan connects people who want to buy, sell or exchange books. It brings book discovery, marketplace interactions and transactions into one platform.",
      "I worked across the whole system: the interface, the PHP backend, the MySQL database and the integration with the Gemini API.",
    ],
    role: ["UX/UI Design", "Frontend Development", "Backend Development", "Database Design and Development", "API Integration", "AI Feature Integration"],
    stackTitle: "Technology Stack",
    stack: [{ items: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Gemini API"] }],
    mainTech: ["PHP", "MySQL", "JavaScript", "Gemini API"],
    features: [
      {
        items: [
          "Buy and sell second-hand books", "Book exchange", "Book listings", "User roles", "Chat",
          "Payment-related workflows", "Nearby book discovery", "Administration",
        ],
      },
    ],
    ai: {
      note: "These features integrate the Gemini API. The work is API integration, not custom model training.",
      items: [
        { name: "Digital Twin", body: "An interactive conversation that lets a reader talk with a book." },
        { name: "Mood Match", body: "Finds books that suit how the reader feels right now." },
        { name: "Story Preference Search", body: "Finds books from narrative preferences, such as pace, complexity and tone." },
      ],
    },
    cover: { src: wide("wonwan-sign-in"), alt: "Wonwan sign-in page with a painted lotus, an open book and a stack of old books" },
    gallery: [
      {
        title: "Desktop",
        images: [
          { src: wide("wonwan-mood-match"), alt: "Mood Match page asking how the reader feels today, with mood buttons and a message field", caption: "Mood Match", kind: "wide" },
          { src: wide("wonwan-book-genome"), alt: "Reading preference page with sliders for pace, complexity and tone", caption: "Story Preference Search", kind: "wide" },
          { src: wide("wonwan-accounts"), alt: "Registration page offering reader, second-hand bookshop and publisher accounts", caption: "Choosing an account type", kind: "wide" },
        ],
      },
      {
        title: "Mobile",
        images: [
          { src: phone("wonwan-mood-match"), alt: "Mood Match on a phone screen", caption: "Mood Match", kind: "phone" },
          { src: phone("wonwan-book-genome"), alt: "Reading preference sliders on a phone screen", caption: "Story Preference Search", kind: "phone" },
          { src: phone("wonwan-sign-in"), alt: "Wonwan sign-in form on a phone screen", caption: "Sign in", kind: "phone" },
        ],
      },
    ],
    galleryNote: "Captured from the repository code running locally with an empty database.",
    links: [
      { kind: "github", href: "https://github.com/metawee200502-coder/Wonwan" },
      { kind: "figma", href: "https://www.figma.com/design/TDXQraZKmUgFZS0VKyJ78e/Projectui?node-id=0-1&t=6qexbl0HnMq2A4KT-1" },
    ],
  },
  {
    id: "chanel",
    name: "CHANEL Website & Mobile App",
    tier: "featured",
    category: "E-commerce Website & Mobile Application",
    period: "Year 2, Semester 1",
    type: "Website + Mobile Application",
    team: "Primarily developed independently",
    summary: "One brand, built twice: a responsive campaign website and a shopping app in React Native.",
    overview: [
      "This project covers the same fashion house on two platforms. The website is a responsive campaign front, and the mobile app takes a shopper from sign-in to checkout.",
      "I primarily developed it myself, from the website through to the mobile application.",
    ],
    role: ["Website Frontend Development", "Mobile Application Development", "Interface Implementation", "Responsive Layout Implementation"],
    stackTitle: "Technology Stack",
    stack: [
      { title: "Website", items: ["HTML", "CSS", "Bootstrap 5", "JavaScript"] },
      { title: "Mobile", items: ["React Native", "Expo", "TypeScript"] },
    ],
    mainTech: ["React Native", "Expo", "TypeScript", "Bootstrap 5"],
    features: [
      { title: "Website", items: ["Homepage", "Responsive design", "Mobile and tablet layouts", "Hover interactions", "Hamburger navigation"] },
      { title: "Mobile application", items: ["Login", "Product listing", "Shopping cart", "Checkout"] },
    ],
    scopeNote: "Made for study and not affiliated with CHANEL. Sign-in and payment in the app are simulated.",
    cover: { src: wide("chanel-scroll"), alt: "CHANEL website section with a full-width image of red lipsticks" },
    gallery: [
      {
        title: "Website",
        images: [
          { src: wide("chanel-landing"), alt: "Split-screen landing page with the CHANEL name across two video panels", caption: "Split-screen landing page", kind: "wide" },
          { src: wide("chanel-scroll"), alt: "Lipstick image that scales to full width while scrolling", caption: "Scroll-scaled image", kind: "wide" },
          { src: wide("chanel-menu"), alt: "Navigation drawer open over the campaign page", caption: "Hamburger navigation", kind: "wide" },
        ],
      },
      {
        title: "Website on smaller screens",
        images: [
          { src: phone("chanel-web-tablet"), alt: "The website at tablet width", caption: "Tablet layout", kind: "tablet" },
          { src: phone("chanel-web-mobile"), alt: "The website at phone width", caption: "Mobile layout", kind: "phone" },
        ],
      },
      {
        title: "Mobile application",
        images: [
          { src: phone("chanel-app-welcome"), alt: "App welcome screen with register and sign-in buttons", caption: "Welcome", kind: "phone" },
          { src: phone("chanel-app-sign-in"), alt: "App sign-in screen with country code, phone number and password", caption: "Sign in", kind: "phone" },
          { src: phone("chanel-app-checkout"), alt: "App checkout screen with address, payment methods and order summary", caption: "Checkout", kind: "phone" },
        ],
      },
    ],
    galleryNote: "Captured from the repository code. The app is shown in its web build with an empty cart.",
    links: [
      { kind: "github", href: "https://github.com/metawee200502-coder/chanel-project" },
      { kind: "figma", href: "https://www.figma.com/design/rdYrLN3MENyHOrrDO1UT0Q/1101910?node-id=117-569&t=2n3MGRq074emtt9a-1" },
    ],
  },
  {
    id: "supercare",
    name: "SuperCare",
    tier: "featured",
    category: "Healthcare / Health Tracking Application",
    period: "Year 2, Semester 2",
    type: "Application",
    summary: "A health application that counts calories and shows where to exercise nearby.",
    overview: [
      "SuperCare, also titled Calorie Calculator, combines calorie calculation with a map of nearby places to exercise.",
      "I designed the interface, built the frontend in Dart and integrated the Google Maps API.",
    ],
    role: ["UX/UI Design", "Frontend Development", "Google Maps API Integration"],
    stackTitle: "Technology Stack",
    stack: [{ items: ["Dart", "Flutter", "Google Maps API"] }],
    mainTech: ["Dart", "Flutter", "Google Maps API"],
    features: [{ items: ["Calorie calculator", "Google Maps integration", "Nearby exercise location discovery", "Health-related interface"] }],
    cover: { src: phone("supercare-home"), alt: "SuperCare home screen with calories, steps and weekly activity" },
    gallery: [
      {
        images: [
          { src: phone("supercare-welcome"), alt: "SuperCare welcome screen", caption: "Welcome", kind: "phone" },
          { src: phone("supercare-home"), alt: "Home screen with calories, steps and a weekly activity chart", caption: "Home", kind: "phone" },
          { src: phone("supercare-activity"), alt: "Activity screen with step and calorie charts", caption: "Activity", kind: "phone" },
          { src: phone("supercare-workout"), alt: "Monthly workout schedule", caption: "Workout schedule", kind: "phone" },
          { src: phone("supercare-calendar"), alt: "Calendar screen for health tracking", caption: "Calendar", kind: "phone" },
        ],
      },
    ],
    galleryNote: "Captured from the repository code as a guest, with no health data and sample chart values.",
    links: [
      { kind: "github", href: "https://github.com/nxmeohm/Health-Care-Program-SuperCare-" },
      { kind: "figma", href: "https://www.figma.com/design/ifRQxDDOVHvEfzmQNPG4K6/SuperCare?node-id=0-1&t=yrLu8qhxJZORFH20-1" },
    ],
  },
  {
    id: "spendsense",
    name: "SpendSense",
    tier: "featured",
    category: "Personal Finance / Income & Expense Tracker",
    period: "Year 2, Semester 3",
    type: "Mobile Application",
    summary: "A mobile app for recording income and expenses, setting budgets and seeing where the money goes.",
    overview: [
      "SpendSense brings daily transactions, budgets and spending analytics into one mobile application.",
      "I designed the interface and developed the frontend.",
    ],
    role: ["UX/UI Design", "Frontend Development"],
    roleNote: "Node.js, Firebase and Google Cloud belong to the project as a whole. They were not part of my role.",
    stackTitle: "Technology Stack",
    stack: [{ items: ["React Native", "Expo", "Node.js", "Firebase", "Google Cloud"] }],
    mainTech: ["React Native", "Expo", "Firebase"],
    features: [{ items: ["Income tracking", "Expense tracking", "Dashboard and analytics", "Budget management", "Map integration", "Login and registration"] }],
    cover: { src: phone("spendsense-home"), alt: "SpendSense home screen with the remaining balance and budget summary" },
    gallery: [
      {
        images: [
          { src: phone("spendsense-login"), alt: "SpendSense welcome screen with sign-in and register buttons", caption: "Welcome", kind: "phone" },
          { src: phone("spendsense-home"), alt: "Home screen with the remaining balance and budget summary", caption: "Home", kind: "phone" },
          { src: phone("spendsense-addexpense"), alt: "Form for recording an expense with amount, category, detail, place and date", caption: "Record an expense", kind: "phone" },
          { src: phone("spendsense-dashboard"), alt: "Dashboard with income, expenses and a chart by period", caption: "Dashboard", kind: "phone" },
          { src: phone("spendsense-budget"), alt: "Budget screen with total, spent and remaining amounts", caption: "Budget", kind: "phone" },
        ],
      },
    ],
    galleryNote: "Captured from the web build of the repository code with no account data.",
    links: [{ kind: "github", href: "https://github.com/nxmeohm/Project_Spendsense" }],
  },
  {
    id: "sut-findback",
    name: "SUT FindBack",
    tier: "archive",
    category: "Lost & Found Application",
    period: "Year 2, Semester 3",
    type: "iOS Application",
    team: "Group project",
    summary: "An iOS app for reporting lost items and finding the ones that have turned up.",
    overview: [
      "SUT FindBack helps people report something they have lost and look through items that others have found.",
      "It was a group project. I supported the UX/UI design and worked on the frontend, including login and filtering.",
    ],
    role: ["UX/UI Design Support", "Frontend Development", "Login", "Filter Functionality"],
    stackTitle: "Technology Stack",
    stack: [{ items: ["Swift", "SwiftUI"] }],
    mainTech: ["Swift", "SwiftUI"],
    features: [{ items: ["Report lost items", "Discover found items", "Login", "Filters", "Item locations on a map", "Chat with the person who posted", "Notifications", "Admin dashboard"] }],
    cover: { src: phone("sut-findback-home"), alt: "SUT FindBack home screen with a grid of found items" },
    gallery: [
      {
        images: [
          { src: phone("sut-findback-welcome"), alt: "SUT FindBack launch screen with the Find@SUT logo", caption: "Launch", kind: "phone" },
          { src: phone("sut-findback-login"), alt: "Login screen with email or username and password fields", caption: "Login", kind: "phone" },
          { src: phone("sut-findback-home"), alt: "Home screen with found items, their status, place and date", caption: "Found items", kind: "phone" },
          { src: phone("sut-findback-filter"), alt: "Filter panel with post status, item type, place and date", caption: "Filters", kind: "phone" },
          { src: phone("sut-findback-item"), alt: "Found item page with a photo, details and a button to contact the person who posted", caption: "Item details", kind: "phone" },
          { src: phone("sut-findback-map"), alt: "Item page scrolled to a campus map showing where the item was found", caption: "Location on the map", kind: "phone" },
          { src: phone("sut-findback-chat"), alt: "Chat about a lost item, with the item card at the top", caption: "Chat", kind: "phone" },
          { src: phone("sut-findback-admin"), alt: "Admin dashboard with totals for posts, users and pending reports", caption: "Admin dashboard", kind: "phone" },
        ],
      },
    ],
    galleryNote: "Captured from the team's demo video of the app. The interface is in Thai.",
    links: [{ kind: "figma", href: "https://www.figma.com/design/M9eHV015jq4SJR1Bv5J1hD/ios?node-id=83-780&t=mI0ZuaOTuoh46KIw-1" }],
  },
  {
    id: "hotel-booking",
    name: "Hotel & Activity Booking Website",
    tier: "archive",
    category: "Travel / Booking Website",
    period: "Year 1, Semester 3",
    type: "Website",
    summary: "A website concept for booking a stay and things to do at a tourist destination.",
    overview: [
      "This concept lets travellers book accommodation and activities in one place. The focus was system analysis and user interface design.",
      "I planned the system behind it, from the entity relationships to the workflow, and designed the interface.",
    ],
    role: ["System Analysis", "UX/UI Design", "ERD Design", "Workflow Design", "System Flow Design"],
    stackTitle: "Tools",
    stack: [{ items: ["Canva"] }],
    mainTech: ["Canva"],
    features: [{ title: "Concept scope", items: ["Accommodation booking", "Activity booking", "Restaurant table reservation", "Souvenir shop"] }],
    cover: { src: wide("hotel-booking-home"), alt: "Home page of the booking website concept for The Scenery Vintage Farm" },
    gallery: [
      {
        images: [
          { src: wide("hotel-booking-rooms"), alt: "Room booking page with check-in and check-out dates above the villas", caption: "Rooms", kind: "wide" },
          { src: wide("hotel-booking-guest"), alt: "First of three booking steps, with a guest form next to the selected villa", caption: "Booking step 1, guest details", kind: "wide" },
          { src: wide("hotel-booking-table"), alt: "Restaurant reservation with date, time slot and a table picker", caption: "Table reservation", kind: "wide" },
          { src: wide("hotel-booking-tickets"), alt: "Three combo tickets in sizes M, L and XL with prices and activities", caption: "Combo tickets", kind: "wide" },
          { src: wide("hotel-booking-login"), alt: "Login page over a photo of the farm restaurant", caption: "Login", kind: "wide" },
        ],
      },
    ],
    galleryNote: "Screens from the Canva design. This is a student concept for The Scenery Vintage Farm, not its official website. The interface is in Thai.",
    // The Canva file is not linked yet: its last pages show classmates' names and signatures.
    links: [],
  },
  {
    id: "healthcare-clinic",
    name: "Healthcare / Aesthetic Clinic Website",
    tier: "archive",
    category: "Healthcare / Business Website",
    period: "Year 1, Semester 2",
    type: "WordPress Website",
    team: "Group of three people",
    summary: "An early group project that joined a WordPress site with customer data, a dashboard and a promotional video.",
    overview: [
      "A team of three built a WordPress website for a healthcare and aesthetic clinic.",
      "The work went beyond the site. We collected customer information through Google Forms, analysed it, designed a dashboard and produced a promotional video.",
    ],
    role: ["Customer Data Collection", "Customer Data Analysis", "Dashboard Design", "Dashboard Presentation", "Promotional Video Shooting"],
    stackTitle: "Tools",
    stack: [{ items: ["WordPress", "Google Forms", "Canva"] }],
    mainTech: ["WordPress", "Google Forms", "Canva"],
    features: [{ title: "Project scope", items: ["Clinic website", "Customer data collection and analysis", "Dashboard", "Promotional video"] }],
    cover: { src: wide("healthcare-clinic-overview"), alt: "Clinic dashboard with charts of customer gender, age, travel, visit frequency and visit times" },
    gallery: [
      {
        images: [
          { src: wide("healthcare-clinic-services"), alt: "Charts of the most chosen services and the channels customers heard about the clinic from", caption: "Services and channels", kind: "wide" },
          { src: wide("healthcare-clinic-skin"), alt: "Charts of the skin treatments customers chose", caption: "Skin treatments", kind: "wide" },
          { src: wide("healthcare-clinic-satisfaction"), alt: "Customer satisfaction charts with an overall score of 4.66", caption: "Customer satisfaction", kind: "wide" },
        ],
      },
    ],
    galleryNote: "Selected pages from the nine-page dashboard designed in Canva, from a survey of 100 customers. The dashboard is in Thai.",
    links: [{ kind: "canva", href: "https://canva.link/wioc2g79lwfzmgg" }],
  },
];

export const featuredProjects = projects.filter((project) => project.tier === "featured");
export const archiveProjects = projects.filter((project) => project.tier === "archive");

export function getProject(id: ProjectId): Project {
  const project = projects.find((item) => item.id === id);
  if (!project) throw new Error(`Unknown project: ${id}`);
  return project;
}

export const linkLabels: Record<ProjectLink["kind"], string> = {
  github: "View GitHub Repository",
  figma: "View Figma Design",
  canva: "View Canva Presentation",
};

export const phonesOf = (project: Project): ProjectImage[] =>
  project.gallery.flatMap((group) => group.images).filter((image) => image.kind === "phone");
