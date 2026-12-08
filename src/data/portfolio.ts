import type { IconType } from "react-icons";
import { FiShield, FiCode, FiLock } from "react-icons/fi";
import {
  SiBetterauth,
  SiC,
  SiCss,
  SiDaisyui,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiJson,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiNodedotjs,
  SiPenpot,
  SiPython,
  SiReact,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiWoocommerce,
  SiWordpress,
} from "react-icons/si";

export const profile = {
  name: "Talha Bin Saleh",
  role: "Full-Stack Developer",
  location: "Dhaka, Bangladesh",
  email: "talhabinsalehasif32@gmail.com",
  phone: "+880 1700-547094",
  whatsapp: "+880 1700-547094",
  github: "https://github.com/talhabinsaleh",
  linkedin: "https://www.linkedin.com/in/talha-bin-saleh/",
  seoPortfolio: "https://talha-bin-saleh.netlify.app/",
  photo: "/talha.jpg",
  resume: "/Talha-Bin-Saleh-Resume.pdf",
  intro:
    "I build modern, fast web apps with React, Next.js and TypeScript — from pixel-matched interfaces to authentication and databases. A CSE student who ships real projects to production.",
};

export const stats = [
  { value: "9+", label: "Live web apps" },
  { value: "3+", label: "Years building for the web" },
  { value: "10+", label: "WordPress sites shipped" },
];

export const about = {
  journey: [
    "My journey started with WordPress. At Yaaply I built business websites and WooCommerce stores, and doing SEO for them taught me how much speed, structure and clean markup matter.",
    "Wanting to build things WordPress couldn't, I went back to the fundamentals — HTML, CSS and JavaScript — and then joined Programming Hero's web development course. Since then I've moved from vanilla JS to React, TypeScript and Next.js, and shipped apps with real sign-in and MongoDB data.",
  ],
  work: [
    "I enjoy writing the code behind a smooth web app: reusable React components in TypeScript, fast Next.js pages, and responsive layouts with Tailwind CSS that match the Figma design pixel for pixel.",
    "I also like the logic underneath — sign-in with BetterAuth and OAuth, protected routes, and reading and writing data in MongoDB. Clean, typed, well-structured code that the next developer can understand is what I aim for.",
  ],
  hobbies: [
    { name: "Sports", text: "Playing and following sports keeps me active and taught me teamwork long before code did." },
    { name: "Travel", text: "Exploring new places and people — always planning the next trip." },
    { name: "Gaming", text: "Games are how I unwind, and figuring out how they work is half the fun." },
  ],
};

export type Skill = { name: string; icon: IconType; color: string };
export type SkillGroup = { title: string; items: Skill[] };

export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#663399" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "DaisyUI", icon: SiDaisyui, color: "#5A0EF8" },
    ],
  },
  {
    title: "Backend & Auth",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", icon: SiExpress, color: "#FFFFFF" },
      { name: "REST APIs", icon: FiCode, color: "#7CF2C4" },
      { name: "Next.js server", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "BetterAuth", icon: SiBetterauth, color: "#FFFFFF" },
      { name: "JWT", icon: SiJsonwebtokens, color: "#FB015B" },
      { name: "OAuth", icon: FiLock, color: "#7CF2C4" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Mongoose", icon: SiMongoose, color: "#B9483F" },
      { name: "Stripe", icon: SiStripe, color: "#635BFF" },
      { name: "Protected routes", icon: FiShield, color: "#7CF2C4" },
      { name: "JSON", icon: SiJson, color: "#FFFFFF" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Vite", icon: SiVite, color: "#9467FF" },
      { name: "VS Code", icon: FiCode, color: "#3B9EF0" },
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
      { name: "Penpot", icon: SiPenpot, color: "#FFFFFF" },
    ],
  },
  {
    title: "Also comfortable with",
    items: [
      { name: "WordPress", icon: SiWordpress, color: "#3C9BD5" },
      { name: "WooCommerce", icon: SiWoocommerce, color: "#A066D6" },
      { name: "C", icon: SiC, color: "#A8B9CC" },
      { name: "Python", icon: SiPython, color: "#4B8BBE" },
      { name: "Gemini API", icon: SiGooglegemini, color: "#8E75FF" },
    ],
  },
];

export const learning = ["Testing with Jest", "Docker", "System design", "Redis"];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  description: string;
  features: string[];
  stack: string[];
  challenges: string[];
  future: string[];
  image: string;
  live: string;
  code: string;
  server?: string;
  date: string;
};

export const projects: Project[] = [
  {
    slug: "fanout-radar",
    title: "Fanout Radar",
    tagline: "Chrome extension that reveals what ChatGPT & Gemini really search",
    summary:
      "A Chrome extension that captures the real search queries (fan-outs), sources and citations behind ChatGPT and Gemini answers, with batch runs from Google Sheets and one-click Excel reports.",
    description:
      "When ChatGPT answers a question, it quietly runs its own Google-style searches, the fan-out queries, and then reads and cites some of the pages it finds. Our SEO team needed those real queries to build topical maps for clients, but AI-generated guesses weren't good enough, and the tools I found only covered ChatGPT, one prompt at a time, with no export. Fanout Radar reads the AI's own response stream while the answer is written and records the exact queries, the sources read and the sources cited. It can run whole keyword lists from a Google Sheet, research any country through free real-location proxies, and turn everything into an Excel report. It works for any niche, not only SEO.",
    features: [
      "Live capture of ChatGPT's real fan-out queries (web and maps), sources read and sources cited, never guessed",
      "Gemini support for sources, citations, model and search location, decoded from Google's WebChannel protobuf frames",
      "Batch runs from any Google Sheet link: category, topic and keyword columns, prompt templates, 1–10 runs per prompt",
      "Free real-country location: tested free proxies route only ChatGPT and Gemini, with country checks and auto-swap",
      "Insights: how often each query appears, the domains the AI trusts most, and an 'is my site cited?' check",
      "One-click Excel report (built in the browser) plus optional Google Sheets sync through a Vercel API",
      "Privacy first: recording is off by default and captures stay in the browser",
    ],
    stack: ["JavaScript", "Chrome Extension (MV3)", "Node.js", "Vercel Serverless", "Google Sheets API", "JWT", "HTML", "CSS"],
    challenges: [
      "ChatGPT removes the queries when it saves a chat, so they had to be read from the live, delta-encoded event stream, by hooking fetch in the page's own world before ChatGPT's code loads.",
      "Gemini streams base64 protobuf frames over Google's WebChannel with no end marker; I decoded the frames and treat a few quiet seconds as the end of an answer.",
      "Free proxies die often and Chrome reuses connections per host, so proxies are tested against ChatGPT on the server, every country switch uses a fresh host alias, and the country is checked before every run.",
      "Keeping data comparable: batches force Temporary Chat with personalization off and record only their own prompts.",
    ],
    future: [
      "Publish on the Chrome Web Store",
      "Perplexity, Copilot and Google AI Mode support",
      "Scheduled batches to track how fan-outs change over time",
      "Charts in Insights and a shared team dashboard",
    ],
    image: "/projects/fanout-radar.png",
    live: "https://fanout-radar-talha.vercel.app",
    code: "https://github.com/talhabinsaleh/fanout-radar",
    date: "Dec 2026",
  },
  {
    slug: "velora",
    title: "Velora",
    tagline: "Salon appointment booking platform",
    summary:
      "A full-stack salon booking platform: customers book services by date and time slot and pay with Stripe once the salon confirms.",
    description:
      "Velora is a salon and spa appointment booking platform with a separate Next.js client and Express API. Customers explore salon services, request an appointment for a date and live time slot, follow its status and pay for confirmed appointments with Stripe Checkout. The salon admin manages services, confirms or cancels requests, manages customers and tracks revenue from one dashboard.",
    features: [
      "Browse, search, filter and sort services, with the filters synced to the URL",
      "14-day date strip with live time-slot availability; double bookings are blocked on the server",
      "Stripe Checkout payments confirmed by a signature-verified webhook, with payment history and printable receipts",
      "Better Auth (email + Google) with a signed JWT in an HTTP-only cookie that Express verifies on every protected API",
      "Role-based customer and admin dashboards; admins can block users, who are signed out immediately",
      "Admin analytics for revenue and bookings over 7, 30, 90 and 365 days, plus service CRUD with image upload",
      "Reviews after a paid visit and customer cancellation requests the admin can approve or decline",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Express.js", "MongoDB", "Mongoose", "Better Auth", "JWT", "Stripe", "Tailwind CSS 4"],
    challenges: [
      "Making payments trustworthy: the success page waits for Stripe's verified webhook instead of trusting the redirect, so an appointment is only marked paid when Stripe says so.",
      "Sharing one login between a Next.js client and a separate Express API. Better Auth runs in Next.js, which mints a signed JWT cookie that the Express middleware verifies together with the user's role.",
      "Keeping cookies first-party in production: every /api request goes through the Next.js site and is forwarded to Express, which removed all CORS problems.",
      "Stopping two customers from booking the same slot at the same time, which needed a server-side check rather than relying on the UI.",
    ],
    future: [
      "Choose a specific stylist when booking",
      "Email and SMS reminders before an appointment",
      "Gift cards and discount codes at checkout",
      "A calendar view for the salon's daily schedule",
    ],
    image: "/projects/velora-talha.png",
    live: "https://velora-talha.vercel.app",
    code: "https://github.com/talhabinsaleh/velora-client",
    server: "https://github.com/talhabinsaleh/velora-server",
    date: "Nov 2026",
  },
  {
    slug: "sliceroute",
    title: "SliceRoute",
    tagline: "Multi-vendor pizza ordering & delivery platform",
    summary:
      "A multi-vendor pizza marketplace: local pizzerias publish menus, customers schedule deliveries and track orders, and vendors upgrade to Premium with Stripe.",
    description:
      "SliceRoute brings a city's independent pizzerias into one place, with a separate Next.js client and Express API. Customers search and filter real menus, schedule a delivery day, pay cash on delivery and follow every order on a status timeline. Restaurants run their own menus and accept or reject orders, and can subscribe to Premium through Stripe for unlimited items and featured placement. Admins approve menu items, manage users and see platform earnings.",
    features: [
      "Advanced menu search: keyword, category, area, price range and rating filters, five sort orders and pagination, all kept in the URL",
      "Three roles (customer, vendor, admin) with dashboards, charts and server-side role checks on every page and API",
      "Better Auth (email + Google) with short-lived HS256 JWTs that the Express API verifies before loading the role from MongoDB",
      "Free and Premium vendor plans: Stripe Checkout subscriptions activated only by the signed webhook, with cancel and resume",
      "Admin moderation: approve, reject with reason or pause menu items, block users and view read-only transactions",
      "Verified reviews after an accepted order, favourites, order status timeline and email notifications",
      "Custom neo-brutalist design with light and dark mode",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Express.js", "MongoDB", "Mongoose", "Better Auth", "JWT", "Stripe", "Tailwind CSS 4"],
    challenges: [
      "Building one MongoDB aggregation for the menu search that filters, joins the vendor (hiding blocked vendors), sorts and returns the page and the total count in a single round trip.",
      "Making Premium trustworthy: only the signature-verified Stripe webhook turns a plan on, and renewals, failed payments and expiry are handled so extra items pause when Premium ends.",
      "Enforcing order rules on the server: no past dates, no ordering your own dish, no duplicate active orders, and a vendor can accept or reject an order only once (atomic update).",
      "Keeping every role in its own space: changing the URL can never open another role's dashboard, because the role is always read from the database, not from the token.",
    ],
    future: [
      "Live rider tracking on a map",
      "Online card payment for orders, not only cash on delivery",
      "Coupons and loyalty points",
      "Push notifications when an order changes",
    ],
    image: "/projects/sliceroute-talha.png",
    live: "https://sliceroute-talha.vercel.app",
    code: "https://github.com/talhabinsaleh/sliceroute-client",
    server: "https://github.com/talhabinsaleh/sliceroute-server",
    date: "Nov 2026",
  },
  {
    slug: "studiospace",
    title: "StudioSpace",
    tagline: "Creative studio booking marketplace",
    summary:
      "A peer-to-peer marketplace where creators book photo studios, podcast rooms and music suites by the hour, and owners earn from empty hours.",
    description:
      "StudioSpace is a peer-to-peer marketplace with a Next.js client and an Express API. Creators find photo studios, sound stages, podcast rooms, music suites and art workshops, check live hourly availability and book with the full price and deposit shown up front. Studio hosts list their spaces, upload photos and confirm, decline or complete booking requests from their own dashboard.",
    features: [
      "Search studios by name, area or amenity and filter by category",
      "Live hourly availability that marks confirmed hours and shows the full price with deposit",
      "Server-side double-booking prevention that rejects any time overlapping a confirmed booking",
      "Host dashboard to add, edit and delete listings with imgbb image upload, and to confirm, decline or complete requests",
      "BetterAuth with email and Google login, plus a JWT in an HTTP-only cookie that protects every change on the server",
      "Downloadable PDF invoices, saved favourite studios, and light and dark themes",
    ],
    stack: ["Next.js 16", "TypeScript", "Express 5", "MongoDB", "BetterAuth", "JWT", "Tailwind CSS 4", "DaisyUI 5", "jsPDF"],
    challenges: [
      "Two bookings must never share an hour, so the server checks every new request against confirmed bookings for overlapping times instead of trusting the browser.",
      "Browsers block third-party cookies, so every /api request goes through a Next.js rewrite to Express and the JWT cookie stays first-party.",
      "Sharing a login between Next.js and Express: after BetterAuth confirms a session, the site signs a JWT that Express verifies with the same secret.",
    ],
    future: [
      "Online deposit payments with Stripe",
      "Reviews and ratings for studios and hosts",
      "A calendar sync for hosts (Google Calendar)",
    ],
    image: "/projects/studiospace-talha.png",
    live: "https://studiospace-talha.vercel.app",
    code: "https://github.com/talhabinsaleh/studiospace-client",
    server: "https://github.com/talhabinsaleh/studiospace-server",
    date: "Nov 2026",
  },
  {
    slug: "shopdesk",
    title: "ShopDesk",
    tagline: "E-commerce & shop management system",
    summary:
      "An online store where the admin manages the catalog and customers browse, order, pay with bKash, Nagad or cash, and request exchanges.",
    description:
      "ShopDesk is an online shop management system with a Next.js client and an Express API in one repository. The admin keeps a catalog of home appliances, wardrobes, office equipment, automobiles and phones, with details, prices and photos. Customers pick a category, choose an item and order in a few clicks, then pay with bKash, Nagad or cash on delivery and can ask for an exchange within 7 days.",
    features: [
      "Category browsing, live navbar search with suggestions, sorting and product pages with several photos",
      "Cart, checkout and order tracking",
      "bKash and Nagad payments (the admin confirms the transaction ID) or cash on delivery",
      "Exchange requests within 7 days of delivery that the admin approves or rejects",
      "Admin dashboard for products, categories, orders, payments, exchanges, customers and a sales overview",
      "Email and Google login with role-based protected routes on both the website and the API, plus light and dark themes",
    ],
    stack: ["Next.js", "React", "TypeScript", "Express 5", "MongoDB", "BetterAuth", "Tailwind CSS", "DaisyUI"],
    challenges: [
      "Mixing server-rendered pages (home, products) for speed and SEO with client-rendered pages (cart, checkout, orders) where data changes often.",
      "Keeping login cookies first-party by sending every /api request through the website to the Express server.",
      "Google sign-in for a user who first registered with a password needed safe account linking, so only verified emails can be linked.",
    ],
    future: [
      "Automatic bKash and Nagad payment verification through their APIs",
      "Product reviews and ratings",
      "Stock alerts and low-stock warnings for the admin",
    ],
    image: "/projects/shopdesk-talha.png",
    live: "https://shopdesk-talha.vercel.app",
    code: "https://github.com/talhabinsaleh/shopdesk/tree/main/client",
    server: "https://github.com/talhabinsaleh/shopdesk/tree/main/server",
    date: "Nov 2026",
  },
  {
    slug: "bazar-dor",
    title: "Bazar Dor",
    tagline: "Bangla market price tracker",
    summary:
      "Today's prices for rice, lentils, oil, vegetables, fish and more, with day-over-day changes across Bangladesh's 6 divisions.",
    description:
      "Bazar Dor (বাজার দর) is a Bangla-first market price tracker. It shows today's prices for everyday groceries — rice, lentils, oil, vegetables, fish, meat, eggs, milk and spices — with day-over-day changes and market-by-market prices from bazars across Bangladesh's 6 divisions. Visitors can browse freely, and signed-in users can open detailed product pages and edit their profile.",
    features: [
      "Login with email/password, Google and GitHub using BetterAuth with a MongoDB Atlas adapter",
      "Protected product detail pages and a profile page users can edit",
      "Scrolling price ticker plus the top 6 price risers and fallers of the day",
      "Category pages with numeric sorting that correctly handles Bengali numerals",
      "Custom DaisyUI theme, loading skeletons and toast notifications",
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "DaisyUI", "BetterAuth", "MongoDB Atlas"],
    challenges: [
      "Sorting prices written in Bengali digits (৳১২০) — they sort as text, so I convert them to numbers before comparing.",
      "Linking accounts: a user who signed up with email and later used Google with the same address had to land in the same account, which needed BetterAuth's account-linking settings.",
      "Duplicate sign-ups appeared to succeed because of an auto sign-in option; I removed it and handled the sign-up → sign-out flow on the client so errors show correctly.",
      "Pages felt slow because the database is in Singapore, so I pinned the Vercel functions to the same region.",
    ],
    future: [
      "Price history charts for each product",
      "Price alerts by email when an item drops below a set price",
      "Let verified users submit prices from their local bazar",
      "An English/Bangla language switch",
    ],
    image: "/projects/bazar-dor-talha.png",
    live: "https://bazar-dor-talha.vercel.app",
    code: "https://github.com/talhabinsaleh/bazar-dor",
    date: "Oct 2026",
  },
  {
    slug: "fitlog",
    title: "FitLog",
    tagline: "Gym workout library",
    summary:
      "A dark-themed workout library where users browse exercises, build a personal plan and save favourites.",
    description:
      "FitLog is a dark, no-nonsense gym companion. Users browse a library of workouts, add the ones they want to today's plan, and save favourites for later. Everything is built from a Figma design and works on phones as well as it does on desktop.",
    features: [
      "Workout library with categories and detail views",
      "Personal plan and saved workouts kept in React Context",
      "State saved to localStorage, so the plan survives page reloads",
      "Toast notifications for every add and remove action",
      "Pixel-matched UI from the Figma design, fully responsive",
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "React Context", "react-toastify"],
    challenges: [
      "Reading from localStorage during server rendering caused hydration mismatches, so the saved state loads only after the page mounts.",
      "Matching the Figma design exactly — spacing, font sizes and colors — across mobile, tablet and desktop.",
      "Keeping the plan and saved lists in sync between pages without a database, which I solved with one shared Context.",
    ],
    future: [
      "User accounts so plans sync across devices",
      "A workout timer and set/rep tracking",
      "Weekly progress charts",
    ],
    image: "/projects/fitlog-nu-nine.png",
    live: "https://fitlog-nu-nine.vercel.app",
    code: "https://github.com/talhabinsaleh/fitlog",
    date: "Sep 2026",
  },
  {
    slug: "devstack",
    title: "DevStack",
    tagline: "Tech stack builder",
    summary: "Explore 12 developer technologies and build your own stack, with data loaded from a JSON file.",
    description:
      "DevStack is a React app for exploring developer technologies and putting together your own stack. Technology data loads from a JSON file and is shown as responsive cards with ratings, difficulty levels and badges. Picks go into a \"Your Stack\" sidebar.",
    features: [
      "Technology data fetched from a JSON file with a loading spinner",
      "Responsive card grid (3 / 2 / 1 columns) with ratings, difficulty and badges",
      "\"Your Stack\" sidebar with add, remove and remove-all",
      "Duplicate protection with a warning toast",
      "One gradient defined in a single place drives the whole brand look",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS v4", "react-toastify"],
    challenges: [
      "Learning when to use useEffect: the JSON has to load once on mount, not on every render.",
      "Stopping the same technology from being added twice and telling the user why.",
      "Keeping one gradient consistent across the logo, hero and buttons without repeating it.",
    ],
    future: [
      "Save stacks with a shareable link",
      "Filter and search technologies by category",
      "Compare two technologies side by side",
    ],
    image: "/projects/devstack-theta.png",
    live: "https://devstack-theta.vercel.app",
    code: "https://github.com/talhabinsaleh/devstack",
    date: "Sep 2026",
  },
  {
    slug: "gemini-quiz-wizard",
    title: "Gemini Quiz Wizard",
    tagline: "AI quiz generator",
    summary: "Generates quizzes on any topic using Google's Gemini API, built to explore JavaScript and API integration.",
    description:
      "Gemini Quiz Wizard generates multiple-choice quizzes on any topic using Google's Gemini API. Users enter their own API key, pick a topic, and get a quiz they can answer right in the browser. I built it to practise JavaScript, fetch and working with a real API.",
    features: [
      "Calls the Gemini API straight from the browser",
      "The user's API key is validated and stays in their own browser storage",
      "Quiz generated on any topic, answered and scored on the page",
      "Plain HTML, CSS and JavaScript — no framework",
    ],
    stack: ["JavaScript", "Gemini API", "HTML", "CSS", "GitHub Pages"],
    challenges: [
      "Getting the AI to return questions in a consistent format the page could display.",
      "Handling a wrong or missing API key with a clear message instead of a broken page.",
      "Keeping the key safe without a backend, by never sending it anywhere except Google.",
    ],
    future: [
      "Rebuild it in React with TypeScript",
      "Move the API call to a server so users don't need their own key",
      "Difficulty levels and a score history",
    ],
    image: "/projects/quiz.png",
    live: "https://talhabinsaleh.github.io/Project-By-AI/",
    code: "https://github.com/talhabinsaleh/Project-By-AI",
    date: "2026",
  },
];

export type TimelineItem = { period: string; title: string; place: string; text: string };

export const experience: TimelineItem[] = [
  {
    period: "2023 — Oct 2026",
    title: "Web Developer & SEO Specialist",
    place: "Yaaply Limited",
    text: "Built WordPress and WooCommerce sites and grew them with technical SEO, performance audits and link building. Built a blog automation that runs in the background at PC startup, writing, adding images to and publishing SEO articles with no manual work. Also upgraded the internal AI blog-publishing tool (Python, Flask, WordPress REST API) — added batch publishing of up to 8 articles, featured-image and infographic uploads, automatic internal linking and quality checks, and team access over the office network.",
  },
];

export const education: TimelineItem[] = [
  {
    period: "2023 — 2027",
    title: "B.Sc. in Computer Science & Engineering",
    place: "Daffodil Institute of IT, Dhaka",
    text: "Data structures, algorithms, computer networks, databases and programming in C and Python.",
  },
  {
    period: "Alim (HSC equivalent)",
    title: "Higher Secondary — GPA 5.00 out of 5.00",
    place: "Pabna Islamia Madrasah, Pabna",
    text: "Completed higher secondary education under the Bangladesh Madrasah Education Board with a perfect GPA.",
  },
  {
    period: "2026",
    title: "Complete Web Development Course",
    place: "Programming Hero",
    text: "Hands-on React, Next.js and TypeScript projects, each shipped with real auth, data and deployments.",
  },
];

export const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#education", label: "Education" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];
