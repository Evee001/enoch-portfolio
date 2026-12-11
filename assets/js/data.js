/*
 * Site content. Edit this file to add projects or update links.
 * A project only shows once it has a live link or a code link.
 */
window.SITE = Object.freeze({
  contact: [
    { name: "Email", handle: "enochvictor10@gmail.com", href: "mailto:enochvictor10@gmail.com" },
    { name: "GitHub", handle: "github.com/Evee001", href: "https://github.com/Evee001" },
    { name: "LinkedIn", handle: "in/enoch-victor-910390196", href: "https://www.linkedin.com/in/enoch-victor-910390196" },
    { name: "Instagram", handle: "@oladeji.enoch", href: "https://instagram.com/oladeji.enoch" },
  ],

  // kind: "web" (full web app), "python" (Python tool), "frontend" (HTML/CSS/JS)
  projects: [
    {
      title: "Lead Triage Console",
      kind: "web",
      blurb:
        "Upload a messy lead CSV and get a ranked, de-duplicated call list in seconds. Claude reads each lead's notes and scores intent, with a keyword fallback so it never breaks.",
      stack: ["Python", "Flask", "Claude API", "JavaScript"],
      image: "assets/img/lead-triage.webp",
      live: "https://lead-triage-console-tau.vercel.app",
      code: "https://github.com/Evee001/Lead-triage-console",
    },
    {
      title: "ISP Watchdog",
      kind: "web",
      blurb:
        "Are you getting the speed you pay for? It measures your real connection, compares it with your plan, and drafts a post calling your provider out when they under-deliver.",
      stack: ["JavaScript", "Edge Functions", "Python", "Selenium"],
      image: "assets/img/isp-watchdog.webp",
      live: "https://isp-watchdog.vercel.app",
      code: "https://github.com/Evee001/isp-watchdog",
    },
    {
      title: "My Daily System",
      kind: "web",
      blurb:
        "A daily planner that turns habits and projects into a timed schedule, with streaks, Google Calendar sync and accounts that sync across devices.",
      stack: ["React", "Supabase", "Tailwind"],
      image: "assets/img/daily-planner.webp",
      live: "https://daily-planner-personal.vercel.app",
      code: "",
    },
    {
      title: "Life in Weeks",
      kind: "web",
      blurb:
        "How much of the rest of your life is actually yours? Set your sleep, work, commute and scrolling, and see the weeks left for purposeful living.",
      stack: ["JavaScript", "Canvas", "Vitest"],
      image: "assets/img/life-in-weeks.webp",
      live: "https://life-in-weeks-indol.vercel.app",
      code: "https://github.com/Evee001/life-in-weeks",
    },
    {
      title: "Scripture Meditation",
      kind: "web",
      blurb:
        "A quiet flashcard tool for memorizing scripture, with themed collections, progress that saves itself, favourites and several Bible translations.",
      stack: ["React", "TypeScript", "Serverless API"],
      image: "assets/img/scripture-meditation.webp",
      live: "https://scripture-meditation.vercel.app",
      code: "",
    },
    {
      title: "LIGHT Book Launch",
      kind: "frontend",
      blurb:
        "Event site for the launch of LIGHT by Coach Dee: an envelope-style invite, live countdown, programme, add-to-calendar and WhatsApp RSVP.",
      stack: ["React", "Vite", "Bootstrap"],
      image: "assets/img/light-book.webp",
      live: "",
      code: "https://github.com/Evee001/light-book-launch",
    },
  ],

  // Smaller tools that live on GitHub only: { title, blurb, stack: [], code }
  lab: [],
});
