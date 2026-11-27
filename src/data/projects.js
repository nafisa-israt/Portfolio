export const projects = [
  {
    id: "bazar-dor",
    name: "Bazar Dor (বাজার দর)",
    image: "/projects/bazar-dor.png",
    short:
      "A Bangla daily market price tracker for rice, lentils, vegetables, fish, meat and more.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    description:
      "Bazar Dor is a Bangla web app that shows the daily prices of everyday essentials in Bangladesh, including rice, lentils, oil, vegetables, fish, meat, eggs, dairy and spices. Products are grouped into categories, each product shows its unit and how much its price went up or down in percentage, and the home page highlights the items whose price increased today. Every product also has its own detail page.",
    live: "https://bazar-dor-ten-brown.vercel.app",
    github: "", // paste your client repo link
    challenges: [
      "Designing a clean Bangla-first interface that stays readable on small mobile screens even with many products and categories.",
      "Showing price changes (up, down, no change) clearly with colors and arrows, and creating dynamic product pages for every item.",
    ],
    improvements: [
      "Connect a real price source or admin dashboard so prices update automatically.",
      "Add price history charts and market-wise price comparison.",
      "Add search, favourites and price alerts.",
    ],
  },
  {
    id: "fitlog",
    name: "FitLog",
    image: "/projects/fitlog.png",
    short:
      "A bold, dark workout library where you pick lifts and build today's plan.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    description:
      "FitLog is a dark, no-nonsense gym companion. Users browse a library of twelve lifts that cover every major muscle group, see the duration, calories and rating of each workout, add workouts to today's plan or save them, and watch their weekly work add up on the My Plan page. Live Plan and Saved counters in the navbar update as they go.",
    live: "https://fit-log-app-self.vercel.app/",
    github: "https://github.com/nafisa-israt/fit-log-app", 
    challenges: [
      "Managing shared state so the Plan and Saved counters in the navbar update instantly when a workout is added from any page.",
      "Creating a bold dark theme with a strong hero banner and workout cards that look good on every screen size.",
    ],
    improvements: [
      "Add user accounts and a database so plans are saved across devices.",
      "Add set, rep and weight logging with progress charts.",
      "Add search and filters by muscle group and difficulty.",
    ],
  },
  {
    id: "booknook",
    name: "BookNook (বইঘর)",
    image: "/projects/booknook.png",
    short:
      "An online library where readers discover, borrow and share books.",
    stack: ["Next.js", "Tailwind CSS", "Express.js", "MongoDB"],
    description:
      "BookNook is an online little library for readers. Visitors can explore books by genre such as novels, poetry, history, science and children's literature, browse the full collection, add their own books, manage them on the My Books page, and keep track of borrowed books on the My Borrows page. The interface is bilingual with Bangla and English text.",
    live: "https://booknook-nafisa7.vercel.app/",
    github: "https://github.com/nafisa-israt/booknook",
    challenges: [
      "Keeping book availability and each user's borrowed list in sync between the Next.js client and the Express/MongoDB server.",
      "Deploying the client and server separately and connecting them correctly with environment variables and API error handling.",
    ],
    improvements: [
      "Add search, filters and pagination for the book collection.",
      "Add due dates and return reminders for borrowed books.",
      "Add book reviews and ratings.",
    ],
  },
  {
    id: "wedplan",
    name: "WedPlan",
    image: "/projects/wedplan.png",
    short:
      "A wedding planning platform to discover trusted vendors and book services.",
    stack: [
      "Next.js",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
    ],
    description:
      "WedPlan is a wedding planning platform where customers discover wedding services in categories like venues, photography, decoration, catering, makeup and fashion. They can search, filter by category or location, sort by price, and send booking requests that they track from their dashboard. Vendors manage their services and booking requests, admins approve services before they go live, and Stripe handles secure payments with role-based access.",
    live: "https://wedplan-client-omega-beryl.vercel.app/",
    github: "https://github.com/nafisa-israt/wedplan-client",
    challenges: [
      "Implementing role-based access for customers, vendors and admins with protected routes and separate dashboards.",
      "Integrating authentication and Stripe payments and keeping booking status consistent between client and server.",
    ],
    improvements: [
      "Add real-time chat between customers and vendors.",
      "Add reviews and ratings after a completed booking.",
      "Add vendor availability calendars and email notifications.",
    ],
  },
];