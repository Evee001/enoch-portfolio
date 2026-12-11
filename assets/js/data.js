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
      title: "Swatchbook",
      kind: "python",
      blurb:
        "Drop in any image and get its 10 most common colours as a click-to-copy palette. NumPy counts every pixel, so the result is exact, not guessed.",
      stack: ["Python", "Flask", "NumPy", "Pillow"],
      image: "assets/img/swatchbook.webp",
      live: "https://swatchbook-enoch.vercel.app",
      code: "https://github.com/Evee001/swatchbook",
    },
    {
      title: "Typing Speed Test",
      kind: "frontend",
      blurb:
        "How fast do you really type? Live green and red feedback on every character, with WPM and accuracy. Rebuilt for the browser from my Python Tkinter app.",
      stack: ["JavaScript", "HTML", "CSS", "Python (original)"],
      image: "assets/img/typing-speed-test.webp",
      live: "https://typing-speed-test-enoch.vercel.app",
      code: "https://github.com/Evee001/typing-speed-test",
    },
    {
      title: "Write or Lose It",
      kind: "frontend",
      blurb:
        "A cure for writer's block: stop typing for 5 seconds and everything you wrote disappears. Hit your word goal and your words are safe.",
      stack: ["JavaScript", "HTML", "CSS", "Python (original)"],
      image: "assets/img/disappearing-text.webp",
      live: "https://disappearing-text-enoch.vercel.app",
      code: "https://github.com/Evee001/disappearing-text",
    },
    {
      title: "Watermark Studio",
      kind: "frontend",
      blurb:
        "Add a logo or text watermark to your photos with live sliders for size, opacity and position, or tile it across the image. Nothing is uploaded.",
      stack: ["JavaScript", "Canvas API", "Python (original)"],
      image: "assets/img/image-watermarker.webp",
      live: "https://image-watermarker-enoch.vercel.app",
      code: "https://github.com/Evee001/image-watermarker",
    },
    {
      title: "Cafe & Wifi Finder",
      kind: "python",
      blurb:
        "Work-friendly cafes rated for coffee, wifi and power sockets, with a validated add-a-cafe form. The online demo is read-only.",
      stack: ["Python", "Flask", "WTForms", "Bootstrap"],
      image: "assets/img/cafe-wifi-finder.webp",
      live: "https://cafe-wifi-finder-enoch.vercel.app/cafes",
      code: "https://github.com/Evee001/cafe-wifi-finder",
    },
    {
      title: "Front-end Playground",
      kind: "frontend",
      blurb:
        "Drum Kit, Simon, Dicee and three layout studies (Mondrian in CSS Grid, a Flexbox pricing table, an agency landing page) in one place.",
      stack: ["HTML", "CSS", "JavaScript", "jQuery"],
      image: "assets/img/frontend-playground.webp",
      live: "https://frontend-playground-enoch.vercel.app",
      code: "https://github.com/Evee001/frontend-playground",
    },
    {
      title: "LIGHT Book Launch",
      kind: "frontend",
      blurb:
        "Event site for the launch of LIGHT by Coach Dee: an envelope-style invite, live countdown, programme, add-to-calendar and WhatsApp RSVP.",
      stack: ["React", "Vite", "Bootstrap"],
      image: "assets/img/light-book.webp",
      live: "https://light-book-launch.vercel.app",
      code: "https://github.com/Evee001/light-book-launch",
    },
  ],

  // Smaller tools that live on GitHub only: { title, blurb, stack: [], code }
  lab: [
    {
      title: "Audio to Text",
      blurb: "Transcribe interviews and lectures locally with OpenAI Whisper. No upload, no API key.",
      stack: ["Python", "Whisper"],
      code: "https://github.com/Evee001/audio-to-text",
    },
    {
      title: "PDF to Audiobook",
      blurb: "Turn any PDF into an MP3, splitting text at sentence boundaries for smooth narration.",
      stack: ["Python", "pypdf", "TTS APIs"],
      code: "https://github.com/Evee001/pdf-to-audiobook",
    },
    {
      title: "Job Market Scraper",
      blurb: "What is each tech skill worth in the USA, Europe and Nigeria? Salary-by-skill data to CSV.",
      stack: ["Python", "BeautifulSoup"],
      code: "https://github.com/Evee001/job-market-scraper",
    },
    {
      title: "Book Scraper",
      blurb: "Walks every page of a catalogue and saves titles, prices, ratings and stock to CSV.",
      stack: ["Python", "requests", "BeautifulSoup"],
      code: "https://github.com/Evee001/book-scraper",
    },
  ],
});
