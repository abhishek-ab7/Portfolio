export const profile = {
  name: "Abhishek Saini",
  role: "Full-Stack Software Engineer",
  headline:
    "I build real-time collaborative systems, AI-assisted productivity platforms, and scalable monorepo backends with production-minded architecture.",
  location: "Dehradun / Roorkee, Uttarakhand, India",
  availability: "Open to SDE & Full-Stack Software Engineer opportunities",
  email: "abhishek79saini@gmail.com",
  phone: "+91 79068 28283",
  website: "https://abhisheksaini.in",
  github: "https://github.com/abhishek-ab7",
  linkedin: "https://www.linkedin.com/in/abhishek79saini/",
  resume: "/Abhishek-Saini-Resume.pdf",
  stack: ["Next.js 16", "React.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Socket.io", "Yjs (CRDT)", "Docker"],
};

export const proofMetrics = [
  { value: "10K+", label: "daily users & API reads", detail: "Bluestock IPO dashboard (10K+ DAU) & Redis CRM APIs (10K+ req/day)" },
  { value: "85%", label: "API latency reduction", detail: "Slashed CRM response times 800ms → 120ms & cut DB load by 65%" },
  { value: "80%", label: "CI/CD test coverage", detail: "GitHub Actions (Jest/Vitest), deployment cut 45 min → 8 min" },
  { value: "Top 1%", label: "CodeChef Starters 67", detail: "Rank 128 / 15,931 globally · 6th Place Manthan Hackathon" },
];

export const education = {
  institution: "COER University",
  degree: "B.Tech in Computer Science",
  period: "Aug 2022 – Jun 2026",
  location: "Roorkee, Uttarakhand",
  gpa: "7.94 / 10.0",
};

export const achievements = [
  {
    title: "Rank 128 / 15,931 in CodeChef Starters 67",
    detail: "Top 1% globally in competitive algorithmic programming.",
  },
  {
    title: "6th Place — Manthan 2022 National Hackathon",
    detail: "Built a personalised travel platform with an integrated AI chatbot.",
  },
];

export const capabilities = [
  {
    title: "Real-time & CRDT systems",
    summary: "Conflict-free collaborative editing with Yjs CRDTs, Socket.io presence rooms, BullMQ job queues, and Redis Pub/Sub.",
    proof: "Delivered sub-50ms CRDT sync in CollabDoc, real-time Kanban collaboration, and live geolocation streams.",
    tools: ["Yjs (CRDT)", "Socket.io", "WebSockets", "Redis Pub/Sub", "BullMQ"],
  },
  {
    title: "Full-stack product delivery",
    summary: "Next.js 16 and React.js applications backed by TurboRepo monorepos, Node.js/Express APIs, and PostgreSQL/MongoDB.",
    proof: "Shipped CRM, collaborative document editor, AI productivity, Kanban PMS, and fintech IPO dashboards.",
    tools: ["Next.js 16", "React.js", "TypeScript", "Node.js", "Express.js", "TurboRepo"],
  },
  {
    title: "High-throughput APIs & RBAC",
    summary: "Redis caching layers, granular JWT + custom middleware RBAC, PostgreSQL triggers, and optimized database schemas.",
    proof: "Cut CRM API latency by 85% (800ms → 120ms) and database load by 65% under 10K+ daily requests.",
    tools: ["Redis", "PostgreSQL", "JWT", "RBAC", "REST APIs", "Supabase"],
  },
  {
    title: "DevOps, testing & CI/CD",
    summary: "Containerized environments with Docker/Podman and automated GitHub Actions pipelines running Jest, Vitest, and Playwright.",
    proof: "Achieved 80% code coverage and reduced deployment time from 45 minutes to 8 minutes.",
    tools: ["Docker", "Podman", "GitHub Actions", "Jest", "Vitest", "Linux"],
  },
];

export const projects = [
  {
    id: "collabdoc",
    title: "CollabDoc — Realtime Collaborative Document Editor",
    eyebrow: "CRDT · Yjs · Socket.io · PostgreSQL",
    role: "Full-stack realtime systems developer",
    description:
      "A real-time collaborative document editing SaaS platform built in a Turborepo monorepo with Next.js 16, TipTap, Yjs CRDTs, standalone Socket.io, Redis, and PostgreSQL.",
    problem:
      "Concurrent document editors lose data or overwrite work when naive last-write-wins sync is used, cursor presence lags, or teams lack auditable diff-based version history.",
    impact:
      "Implemented CRDT-based conflict-free sync via Yjs with sub-50ms update propagation and zero data loss, unlimited live collaborators via Socket.io rooms, and one-click PostgreSQL version restoration.",
    image: "/projects/collabdoc.svg",
    tags: ["Next.js 16", "Yjs (CRDT)", "Socket.io", "PostgreSQL", "TypeScript", "Redis", "Prisma"],
    demoUrl: "https://realtime-collaborative-document-edi.vercel.app",
    githubUrl: "https://github.com/abhishek-ab7/Realtime-Collaborative-Document-Editor",
    slug: "/projects/collabdoc",
    stackWhy: [
      ["Yjs (CRDT) + TipTap", "Conflict-free replicated data types guarantee deterministic convergence across simultaneous edits with sub-50ms propagation."],
      ["Standalone Socket.io + Redis", "Dedicated Node.js/Express WebSocket server with room-scoped presence awareness and Redis caching/scaling."],
      ["Next.js 16 + Turborepo", "Separates the App Router frontend from the Socket.io backend while sharing Zod schemas, permissions, and yjs-utils packages."],
      ["PostgreSQL + Prisma", "Stores full diff-based change logs, per-user attribution, granular document permissions, and restorable version snapshots."],
    ],
    architecture: [
      "Turborepo monorepo cleanly separates the Next.js 16 web app, standalone Socket.io server, database Prisma layer, shared Zod schemas, and yjs-utils.",
      "Custom Yjs socket provider exchanges compact binary CRDT updates and awareness state over Socket.io rooms with sub-50ms propagation.",
      "Live presence broadcasts real-time cursor positions, user avatars, and online collaborator indicators per document room.",
      "PostgreSQL persists a diff-based change log with per-user attribution, enabling one-click restoration to any previous document state.",
    ],
    challenges: [
      ["Simultaneous edits causing conflicts or data loss", "Replaced naive text-diff overwrites with Yjs CRDT state vectors so concurrent edits merge deterministically."],
      ["Presence and cursor chatter at scale", "Scoped Socket.io rooms per document and separated ephemeral Yjs awareness updates from durable PostgreSQL writes."],
      ["Safe rollback without losing audit context", "Engineered persistent PostgreSQL version snapshots with diff-based change logs and per-user attribution for one-click restore."],
    ],
    endpoints: ["GET /api/documents", "POST /api/documents/:id/versions", "POST /api/documents/:id/restore", "socket: yjs-sync", "socket: awareness-update"],
    schema: ["User", "Document", "Permission", "DocumentVersion", "PresenceSession"],
  },
  {
    id: "habitflow",
    title: "HabitFlow — AI-Powered Productivity Platform",
    eyebrow: "Local-First · AI · Gamification · Supabase",
    role: "Full-stack AI product developer",
    description:
      "A full-featured habit, task, and goal management platform built on a local-first architecture with offline support, conflict resolution, background sync, and Gemini AI scheduling.",
    problem:
      "Users abandon productivity apps when offline usage breaks state, onboarding requires manual setup, or daily tracking lacks engaging feedback loops.",
    impact:
      "Engineered a real-time gamification engine (XP, Levels, Streaks, Achievements, Leaderboards) with Supabase Realtime and PostgreSQL, boosting 7-day retention by 3× (22% → 68%).",
    image: "/projects/habitflow.svg",
    tags: ["Next.js", "TypeScript", "Gemini AI", "Supabase", "PostgreSQL", "@dnd-kit"],
    demoUrl: "https://habitflow.tech",
    githubUrl: "https://github.com/abhishek-ab7/HabitFlow",
    slug: "/projects/habitflow",
    stackWhy: [
      ["Local-First Architecture", "Supports offline habit/task updates with conflict resolution and background synchronization when connectivity returns."],
      ["Gemini AI", "Generates personalized habit schedules from user goals, reducing initial setup friction."],
      ["Supabase Realtime + PostgreSQL", "Multi-device syncing and database-backed triggers powering XP, Levels, Streaks, Achievements, and Leaderboards."],
      ["Next.js + TypeScript", "End-to-end typed product surface with accessible @dnd-kit drag-and-drop and optimistic UI."],
    ],
    architecture: [
      "Local-first client store captures habit, task, and goal mutations immediately for instant offline-ready responsiveness.",
      "Background sync engine reconciles local changes with Supabase PostgreSQL using deterministic conflict resolution.",
      "Gemini AI transforms user objectives into structured, editable daily routines.",
      "Supabase Realtime subscriptions and PostgreSQL triggers drive live XP, Levels, Streaks, Achievements, and Leaderboards across devices.",
    ],
    challenges: [
      ["Offline edits conflicting across devices", "Implemented local-first mutation queues with background synchronization and conflict resolution against Supabase."],
      ["Retaining users past the first week", "Built a real-time gamification loop (XP, Levels, Streaks, Achievements, Leaderboards) that lifted 7-day retention 3× (22% → 68%)."],
      ["Drag-and-drop responsiveness", "Paired @dnd-kit with optimistic UI state updates for sub-50ms interaction feedback."],
    ],
    endpoints: ["POST /api/ai/generate-schedule", "GET /habits", "POST /habit-completions", "supabase: realtime changes", "PATCH /routines/:id"],
    schema: ["Profile", "Habit", "Goal", "HabitCompletion", "XPEvent", "Achievement", "Leaderboard"],
  },
  {
    id: "project-management-system",
    title: "Project Management System",
    eyebrow: "Kanban · Socket.io · BullMQ · PostgreSQL",
    role: "Full-stack platform developer",
    description:
      "A Kanban and sprint planning platform with real-time collaborative board editing via Socket.io, optimistic UI conflict resolution, Zustand state, and a BullMQ notification engine.",
    problem:
      "Distributed teams miss task deadlines when Kanban boards go stale across tabs, concurrent drag-and-drop edits collide, or deadline alerts rely on manual polling.",
    impact:
      "Built collaborative drag-and-drop sprint boards with optimistic UI and designed a PostgreSQL triggers + BullMQ notification engine reducing missed task deadlines by an estimated 40%.",
    image: "/projects/nexus-pms.svg",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Socket.io", "Zustand", "BullMQ"],
    demoUrl: "https://nexus-pms-jade.vercel.app/",
    githubUrl: "https://github.com/abhishek-ab7/Product_management_system",
    slug: "/projects/project-management-system",
    stackWhy: [
      ["Next.js + Zustand", "Fast App Router workspace with lean Zustand client stores for responsive Kanban columns and sprint boards."],
      ["Socket.io", "Real-time collaborative board editing with optimistic UI updates and conflict resolution across concurrent users."],
      ["PostgreSQL Triggers + BullMQ", "Event-driven notification engine dispatching reliable background email and in-app deadline reminders."],
      ["TypeScript", "Shared contracts across board mutations, socket payloads, and job queue workers."],
    ],
    architecture: [
      "Next.js renders Kanban boards, sprint backlogs, task detail drawers, and team notification feeds.",
      "Zustand + optimistic UI apply drag-and-drop card moves immediately while Socket.io broadcasts updates to collaborators.",
      "PostgreSQL triggers capture task assignments and approaching deadlines, enqueueing jobs into BullMQ.",
      "BullMQ workers process email and in-app notification delivery reliably with retries.",
    ],
    challenges: [
      ["Concurrent drag-and-drop board collisions", "Combined optimistic UI updates with Socket.io reconciliation and server-authoritative ordering in PostgreSQL."],
      ["Preventing missed sprint deadlines", "Wired PostgreSQL triggers directly to BullMQ job queues for timely email and in-app alerts, cutting missed deadlines by ~40%."],
      ["Keeping complex board state predictable", "Centralized board, filter, and sprint slices in Zustand to minimize unnecessary component re-renders."],
    ],
    endpoints: ["GET /api/projects", "POST /api/tasks", "PATCH /api/tasks/reorder", "socket: board-update", "bullmq: notifications"],
    schema: ["User", "Project", "Sprint", "Task", "NotificationJob", "Membership"],
  },
  {
    id: "ecommerce",
    title: "Full-Stack E-Commerce Platform",
    eyebrow: "Payments · Admin · Orders",
    role: "Full-stack developer",
    description:
      "A production-style storefront with secure user sessions, product catalog, cart, Razorpay checkout, admin dashboard, and order management.",
    problem:
      "Small commerce teams need a reliable storefront that handles customer checkout, order state, and admin operations without manual coordination.",
    impact: "Reduced manual order-management effort by an estimated 25% through admin workflows and status visibility.",
    image: "/projects/project_1.png",
    tags: ["React", "Node.js", "MongoDB", "Redux", "Tailwind", "Razorpay"],
    demoUrl: "https://e-commerce-mauve-eight.vercel.app/",
    githubUrl: "https://github.com/abhishek-ab7/E-commerce",
    slug: "/projects/ecommerce",
    stackWhy: [
      ["React + Redux", "Predictable product, cart, session, and checkout state across a multi-step buying journey."],
      ["Node + Express", "Fast REST API development with route-level middleware for auth, users, products, orders, and admin actions."],
      ["MongoDB", "Flexible product/order documents that can evolve quickly while keeping commerce workflows simple."],
      ["Razorpay", "Payment integration aligned with Indian checkout expectations and order verification flows."],
    ],
    architecture: [
      "React client renders catalog, cart, checkout, and admin dashboard views.",
      "Express API separates auth, product, order, and payment route groups.",
      "JWT/session middleware protects customer and admin endpoints.",
      "MongoDB stores users, products, orders, payment state, and admin-managed status transitions.",
    ],
    challenges: [
      ["Payment state can become inconsistent", "Persist pending orders and verify successful payment server-side before marking an order as paid."],
      ["Admin and user permissions overlap", "Separate role checks from authentication so privileged dashboard routes stay isolated."],
      ["Cart state affects checkout reliability", "Centralize cart state and validate final order payload again on the server."],
    ],
    endpoints: ["POST /api/auth/login", "GET /api/products", "POST /api/orders", "POST /api/payments/verify", "PATCH /api/admin/orders/:id"],
    schema: ["User", "Product", "Cart", "Order", "Payment"],
  },
  {
    id: "location-tracking",
    title: "Live Location Tracking App",
    eyebrow: "Realtime · Maps · Geolocation",
    role: "Backend/realtime-focused developer",
    description:
      "A real-time map application that captures browser geolocation updates and broadcasts them to connected clients on an OpenStreetMap-powered interface.",
    problem:
      "Teams need low-friction visibility into moving users or assets without refreshing dashboards or polling APIs.",
    impact: "Designed a realtime broadcast pipeline for high-accuracy location updates and shared map visibility.",
    image: "/projects/project_2.png",
    tags: ["Node.js", "Express", "Socket.IO", "JavaScript", "Leaflet", "Geolocation API"],
    demoUrl: "https://live-location-tracking-rj87.onrender.com/",
    githubUrl: "https://github.com/abhishek-ab7/Live-Location-tracking",
    slug: "/projects/location-tracking",
    stackWhy: [
      ["Socket.IO", "Bidirectional event transport for live location updates without wasteful HTTP polling."],
      ["Leaflet", "Lightweight map rendering with OpenStreetMap support and strong browser compatibility."],
      ["Geolocation API", "Native browser access to latitude/longitude data with permission-aware UX."],
      ["Express", "Simple server layer to host client assets and coordinate realtime socket events."],
    ],
    architecture: [
      "Browser requests geolocation permission and watches coordinate changes.",
      "Client emits location payloads to a Socket.IO server with user/session identity.",
      "Server broadcasts normalized coordinates to active map subscribers.",
      "Leaflet updates markers and viewport state without full-page refreshes.",
    ],
    challenges: [
      ["Location streams can become noisy", "Throttle update frequency and send only useful coordinate deltas."],
      ["Users may deny permissions", "Design fallback states that explain why location access is needed."],
      ["Multiple users require marker identity", "Attach connection/user identifiers to broadcast events and marker state."],
    ],
    endpoints: ["GET /", "socket: connection", "socket: send-location", "socket: receive-location", "socket: disconnect"],
    schema: ["Connection", "UserMarker", "LocationEvent"],
  },
  {
    id: "chat",
    title: "Real-Time Chat Application",
    eyebrow: "Socket.IO · JWT · Messaging",
    role: "Full-stack realtime developer",
    description:
      "A private messaging app with JWT authentication, low-latency Socket.IO delivery, and MongoDB-backed chat history.",
    problem:
      "Users need private realtime conversations that remain available after reconnects and page refreshes.",
    impact: "Built a recoverable chat experience with persistent message history and realtime delivery semantics.",
    image: "/projects/Project_3.png",
    tags: ["React", "Material UI", "Node.js", "MongoDB", "Express", "Socket.IO", "JWT"],
    demoUrl: "https://mern-chat-bwlm.onrender.com/",
    githubUrl: "https://github.com/abhishek-ab7/MERN-Chat",
    slug: "/projects/chat",
    stackWhy: [
      ["Socket.IO", "Realtime message delivery, connection lifecycle events, and room/user channel patterns."],
      ["JWT", "Stateless authentication for protected chat APIs and session restoration."],
      ["MongoDB", "Flexible message documents and conversation history persistence."],
      ["React", "Componentized conversation list, message pane, and auth-driven UI states."],
    ],
    architecture: [
      "React manages auth, conversation selection, and realtime message state.",
      "Express exposes auth, user, conversation, and message APIs.",
      "Socket.IO maps connected users to delivery channels and emits message events.",
      "MongoDB persists users, conversations, and messages for recoverability.",
    ],
    challenges: [
      ["Messages must persist after realtime delivery", "Write message records to MongoDB and use socket events for live updates."],
      ["Private conversations need authorization", "Protect REST routes and socket actions with authenticated user context."],
      ["Reconnects can miss messages", "Load persisted conversation history on page refresh or reconnect."],
    ],
    endpoints: ["POST /api/auth/login", "GET /api/users", "GET /api/messages/:id", "POST /api/messages", "socket: send-message"],
    schema: ["User", "Conversation", "Message", "SocketSession"],
  },
];

export const skillGroups = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "C++", "SQL"],
    evidence: "Type-safe full-stack engineering in Next.js/Node.js, relational SQL modeling, and C++ competitive programming.",
  },
  {
    title: "Frontend Engineering",
    skills: ["Next.js 16", "React.js", "Redux", "Zustand", "Tailwind CSS", "D3.js", "Chart.js", "HTML5", "CSS3"],
    evidence: "Built CollabDoc, HabitFlow, Kanban PMS, CRM interfaces, and Bluestock's IPO tracking dashboard (10K+ DAU).",
  },
  {
    title: "Backend & Realtime",
    skills: ["Node.js", "Express.js", "REST APIs", "WebSockets", "Socket.io", "Yjs (CRDT)", "BullMQ", "Redis Pub/Sub"],
    evidence: "Engineered sub-50ms CRDT sync, RBAC middleware, BullMQ notification queues, and high-read CRM endpoints.",
  },
  {
    title: "Databases & Caching",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Supabase", "Prisma"],
    evidence: "Built Redis caching cutting latency 85% (800ms → 120ms), PostgreSQL triggers/version logs, and Supabase Realtime engines.",
  },
  {
    title: "DevOps & Tools",
    skills: ["Docker", "Podman", "GitHub Actions (CI/CD)", "Git", "Postman", "Linux (Fedora/Ubuntu)"],
    evidence: "Established GitHub Actions CI/CD with Jest/Vitest (80% coverage, deploy time 45m → 8m) and containerized workflows.",
  },
  {
    title: "Problem Solving & CS",
    skills: ["DSA", "CodeChef Top 1%", "Manthan Hackathon 6th", "TurboRepo", "Jest / Vitest"],
    evidence: "Rank 128 / 15,931 in CodeChef Starters 67 (top 1% globally) and 6th Place at Manthan 2022 National Hackathon.",
  },
];

export const experience = [
  {
    role: "Full-Stack Developer",
    company: "Ispecia Technologies Pvt Ltd.",
    period: "November 2025 – Present",
    location: "Dehradun, Uttarakhand",
    bullets: [
      "Architected a scalable monorepo CRM platform (TurboRepo) separating Next.js frontend and Node.js/Express backend — enabling independent deploys and reducing cross-team merge conflicts by ~60%.",
      "Built a Redis caching layer for high-read CRM APIs (10K+ req/day); slashed average response time 800ms → 120ms (85% improvement) and cut DB load by 65%.",
      "Designed granular RBAC system (JWT + custom middleware) managing Admin / Manager / User access, enforcing least-privilege across all sensitive CRM endpoints.",
      "Established CI/CD with GitHub Actions (Jest/Vitest); achieved 80% code coverage and reduced deployment time from 45 min → 8 min.",
    ],
  },
  {
    role: "SDE Intern",
    company: "Bluestock Fintech Pvt Ltd.",
    period: "March 2025 – April 2025",
    location: "Pune, Maharashtra",
    bullets: [
      "Built production-grade IPO tracking dashboard in React.js with Chart.js + D3.js — serving real-time market data to 10K+ daily active users.",
      "Optimised rendering via React.memo / useMemo; cut unnecessary re-renders by 35% and improved initial load time 2.8s → 2.2s (21% faster).",
    ],
  },
  {
    role: "Full-Stack Development Intern",
    company: "Microdot Tech Aspire Solutions (P) Ltd.",
    period: "June 2023 – August 2023",
    location: "Noida, Uttar Pradesh",
    bullets: [
      "Engineered MERN-stack apps with MongoDB schema optimisation and JWT-secured REST APIs across a 5-member team — drove 20% UX satisfaction increase and 10% engagement boost.",
    ],
  },
];

export const engineeringNotes = [
  {
    slug: "/blog/yjs-crdt-collabdoc-architecture",
    title: "Conflict-free CRDT sync with Yjs & PostgreSQL",
    summary: "How Yjs binary state vectors, Socket.io presence rooms, and PostgreSQL diff snapshots power sub-50ms collaboration.",
    tags: ["Yjs (CRDT)", "Socket.io", "PostgreSQL"],
    readTime: "6 min read",
  },
  {
    slug: "/blog/socketio-chat-architecture",
    title: "Designing Socket.IO flows for private chat",
    summary: "How authenticated users, socket sessions, message persistence, and reconnect behavior fit together.",
    tags: ["Socket.IO", "JWT", "MongoDB"],
    readTime: "5 min read",
  },
  {
    slug: "/blog/razorpay-ecommerce-payment-flow",
    title: "Payment lifecycle design for a MERN commerce app",
    summary: "A walkthrough of pending orders, payment verification, admin status changes, and failure states.",
    tags: ["Razorpay", "Orders", "REST APIs"],
    readTime: "6 min read",
  },
];

export const repoQuality = [
  "README with setup, architecture, API map, and screenshots",
  "Environment variables documented instead of hard-coded secrets",
  "Build and lint checks wired into CI",
  "Case-study links from deployed portfolio to source code",
  "Architecture diagrams close to implementation details",
];
