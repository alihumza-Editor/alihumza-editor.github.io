/* ------------------------------------------------------------------
   ALL YOUR DETAILS LIVE IN THIS ONE FILE.
   Change the text here and every page updates.
   Lines marked  // ← CHANGE  still need your input.
------------------------------------------------------------------- */
const YT = (id) => "https://www.youtube.com/watch?v=" + id;
const YTS = (id) => "https://www.youtube.com/shorts/" + id;
const A = "assets/media/";
const clip = (name) => ({ video: A + name + ".mp4", poster: A + name + ".jpg" });

window.SITE = {
  name: {
    full: "Ali Hamza",
    big: "HAMZA",                 // the giant word on the home page + footer
  },
  handle: "ALIHAMZA",             // bottom-left of the footer
  title: "Ali Hamza — AI Motion Graphics Designer",

  location: { city: "New Delhi", country: "India" },
  availability: ["Available all around", "Worldwide"],
  roles: ["AI Motion Graphics Designer", "Video Editor"],
  footerRoles: ["AI Motion Graphics Designer +", "Video Editor"],

  links: {
    email: "ali001hamza@gmail.com",
    instagram: "https://www.instagram.com/itshamzaonly/",
    whatsapp: "https://wa.me/919319157782",      // from your resume phone number
    phone: "+91 93191 57782",                    // shown in the header, About, CTA and footer
    tel: "+919319157782",
    resume: "resume/resume.html?v=1210",
  },

  menu: [
    { label: "Home", href: "index.html" },
    { label: "Work", href: "work.html" },
    { label: "About", href: "index.html#about" },
    { label: "Contact", href: "contact.html" },
  ],

  /* ---------- HOME: hero ---------- */
  heroPhoto: A + "me-banner.jpg",
  heroLines: [
    "I design motion at TestMu AI",
    "the shorts, the long-forms,",
    "and the edits that make both land.",
  ],
  tagline: "Edits that feel intentional, not decorative. Video, crafted with obsession.",

  /* ---------- HOME: clients strip (logo cards) ----------
     logo = white/transparent file in assets/logos; color = the card fill on hover.
     A brand without a logo file shows its name instead. */
  intro: {
    label: ["01", "Clients", "Brands + products"],
  },
  brands: [
    { name: "TestMu AI", logo: "assets/logos/testmu.svg", color: "#1c4dff", wide: true },
    { name: "KaneAI", logo: "assets/logos/kaneai.png", color: "#6a3cff" },
    { name: "HyperExecute", logo: "assets/logos/hyperexecute.png", color: "#00b37e" },
    { name: "Stickyy", logo: "assets/logos/stickyy.png", wide: true, color: "#1229d9" },
    { name: "Blenders Pride", logo: "assets/logos/blenders-pride.png", color: "#7a1f2b" },
    { name: "Hyatt", logo: "assets/logos/hyatt.svg", wide: true, color: "#2a2a6e" },
    { name: "Andaz", logo: "assets/logos/andaz.png", wide: true, color: "#111111" },
    { name: "Gulshan Group", logo: "assets/logos/gulshan.png", wide: true, color: "#a0782c" },
    { name: "Sunday Hotels", logo: "assets/logos/sunday.png", wide: true, color: "#8a6a4a" },
    { name: "Dey's Photography", logo: "assets/logos/deys.png", color: "#444444" },
    { name: "Cham Beauty", logo: "assets/logos/cham.png", wide: true, color: "#b07a1e" },
    { name: "Velomora", logo: "assets/logos/velomora.png", wide: true, color: "#5a3a3a" },
  ],

  /* ---------- HOME: portfolio ---------- */
  portfolio: {
    label: ["02", "Selected work", "2026"],
    title: ["Fresh", "cuts"],
    sub: "Every video gets its own look. Palette, type, motion and sound, built from the footage up.",
    /* which projects show on the home page, in this order (slugs from the projects list below) */
    home: ["our-next-big-step", "ai-agent-evaluation-metrics", "iphone-simulator-lime"],
  },

  /* ---------- HOME: long-form spiral ----------
     Click a card to open it big. Title, date, run time and link come from the projects list below (p = its slug).
     clip  = loop in assets/orbit (cut by tools/cut_orbit.py)
     look  = "band" (words on top) | "strip" (words down the side) | "full" (video edge to edge)
     line  = the two lines printed on the card, color = card + light colour, ink = text on that colour
     stats = two true numbers for the open card */
  longform: {
    label: ["03", "Long-form", "16:9"],
    title: ["Long-form,", "in orbit"],
    sub: "Fourteen YouTube explainers and demos, circling one light. Scroll or drag to spin, click a card to open it.",
    brand: ["Ali Hamza", "Motion designer and editor, New Delhi"],
    items: [
      { p: "uat-testing-explained", clip: "uat", name: "UAT, Explained", look: "band", line: ["The last check", "before launch"], color: "#f2412c", ink: "#ffffff",
        text: "User acceptance testing for someone who has never run one. Key words sit huge behind the speaker, and one fictional expense app carries every example.",
        stats: [["10 min", "run time"], ["4 sec", "for the hook to land"]] },
      { p: "iphone-simulator-lime", clip: "iphonesim-lime", name: "iPhone on Windows", look: "strip", line: ["No Mac?", "No problem."], color: "#b4f03a", ink: "#0d1204",
        text: "Lime accents on outdoor backdrops, liquid-glass cards and huge words behind the speaker. Every device control is synced to the line that describes it.",
        stats: [["6 min", "run time"], ["2 looks", "from one shoot"]] },
      { p: "best-usability-testing-tools", clip: "usability", name: "Usability Tools", look: "full", line: ["Watch a real", "person use it"], color: "#8b45ff", ink: "#ffffff",
        text: "Four platforms for teams who have never run a usability test. Purple highlight captions, title words behind the speaker and a paper grid for every tool.",
        stats: [["12 min", "run time"], ["15", "chapter cards"]] },
      { p: "five-qa-tools-saas", clip: "five-qa", name: "5 QA Tools", look: "band", line: ["The QA stack,", "on one grid"], color: "#ff6a13", ink: "#1a0b02",
        text: "A Swiss grid of paper, ink and orange, picked by the client from a Pinterest board. Each tool gets its own grid card.",
        stats: [["6 min", "run time"], ["5 tools", "one grid"]] },
      { p: "ai-agent-evaluation-metrics", clip: "agent-eval", name: "AI Agent Metrics", look: "full", line: ["Is your agent", "actually good?"], color: "#5546ff", ink: "#ffffff",
        text: "Three phone recordings became one clear explainer. Every metric gets its own motion card, so the talk never sits on a static shot.",
        stats: [["11 min", "run time"], ["3 clips", "from a phone, one story"]] },
      { p: "user-story-to-playwright", clip: "user-story-pw", name: "Story to Tests", look: "band", line: ["One user story,", "running tests"], color: "#1f9d6b", ink: "#ffffff",
        text: "From a user story to running tests with AI. Silence is trimmed everywhere except while a prompt is being typed, so every prompt can be read.",
        stats: [["7.7 min", "run time"], ["2 prompts", "kept in full"]] },
      { p: "best-codeless-testing-tools", clip: "codeless", name: "Codeless Testing", look: "band", line: ["No code.", "Eight chapters."], color: "#eadfce", ink: "#1d1712",
        text: "One desk take, eight chapters. The speaker snaps into a grid while dark glass cards with live toggles and checklists build alongside.",
        stats: [["13 min", "run time"], ["8", "chapters"]] },
      { p: "kane-cli-vs-playwright-mcp", clip: "kane-vs-pwmcp", name: "Kane vs Playwright", look: "full", line: ["Two ways to", "drive a browser"], color: "#2a80ff", ink: "#ffffff",
        text: "Two ways to let an AI agent drive a browser. Comparison panels build next to the speaker, so each point lands beside the tool it is about.",
        stats: [["9 min", "run time"], ["2 tools", "side by side"]] },
      { p: "top-5-e2e-testing-tools", clip: "top5", name: "Top 5 E2E Tools", look: "band", line: ["Five tools,", "one countdown"], color: "#86a9cc", ink: "#0a121b",
        text: "Three recorded parts merged into one countdown. Tool names sit huge behind the speaker, and every join hides under a graphic.",
        stats: [["11 min", "run time"], ["3 parts", "merged into one"]] },
      { p: "kaneai-test-authoring", clip: "test-authoring", name: "Test Authoring", look: "band", line: ["Write tests in", "plain English"], color: "#ffb01f", ink: "#1e1403",
        text: "Writing tests in plain English, from intro to live demo. A dotted bone canvas where the speaker shuffles between full, right and left frames.",
        stats: [["7 min", "run time"], ["16", "motion scenes in the intro"]] },
      { p: "iphone-simulator", clip: "iphonesim", name: "iPhone Simulator", look: "strip", line: ["No Xcode", "needed"], color: "#a9dcf5", ink: "#08141b",
        text: "An on-camera explainer and a separate screen demo, cut to feel like one continuous take in a steel and ice palette.",
        stats: [["6 min", "run time"], ["2 sources", "one take"]] },
      { p: "parallel-playwright-flaky", clip: "pw-flaky", name: "Still Flaky", look: "full", line: ["Green alone,", "red together"], color: "#c25cff", ink: "#ffffff",
        text: "Part one of a series on flaky tests. Code moments are built as clean cards beside the speaker, with a chapter card for every idea.",
        stats: [["12.6 min", "run time"], ["Part 1", "of the flaky series"]] },
      { p: "ivr-testing", clip: "ivr", name: "IVR Testing", look: "strip", line: ["Press 1", "for bugs"], color: "#ffd84a", ink: "#191303",
        text: "Testing phone menus the way callers use them. Call flows and keypads animate as the speaker walks through them, on the TestMu AI site look.",
        stats: [["4 min", "run time"], ["16:9", "built for YouTube"]] },
      { p: "real-time-testing", clip: "realtime-testing", name: "Real Time Testing", look: "band", line: ["18 minutes,", "cut to nine"], color: "#17c2b0", ink: "#03211e",
        text: "An 18-minute screen recording cut to nine, with eased zooms and orange spotlights on the part of the screen that matters.",
        stats: [["9 min", "run time"], ["18 min", "of raw recording"]] },
    ],
  },

  /* ---------- HOME: Shorts strip ----------
     Hover (or tap) a strip to open it up. Click opens the Short on YouTube.
     Order = left to right. */
  shorts: {
    label: ["04", "Shorts", "9:16"],
    title: ["Shorts,", "on repeat"],
    sub: "Sixty seconds, one idea, one look. Pick a strip to open it, then click to watch the full Short.",
    items: [
      { ...clip("short-pwcli"), title: "Playwright CLI for Coding Agents: 5 Commands", side: "Playwright CLI", link: YTS("Gj3qhUU_Pa8") },
      { ...clip("short-blackbox"), title: "What Is Black Box Testing?", side: "Black Box Testing", link: YTS("v0ycZy6QQXA") },
      { ...clip("short-android"), title: "Android Emulator Online", side: "Android Emulator", link: YTS("9fpNkWMox54") },
      { ...clip("short-pwmcp"), title: "Playwright MCP + Claude Code", side: "Playwright MCP", link: YTS("hvIFm4330Bc") },
      { ...clip("short-system"), title: "System Testing in 60 Seconds", side: "System Testing", link: YTS("CMqprahkP-0") },
      { ...clip("short-kavita-opus"), title: "Claude Opus 5.5, Explained", side: "Claude Opus 5.5", link: "assets/full/kavita-opus.mp4" },
      { ...clip("short-kavita-kanecli"), title: "Kane CLI vs Playwright CLI", side: "Kane vs Playwright", link: "assets/full/kavita-kanecli.mp4" },
      { ...clip("short-harshit-ignite"), title: "Microsoft Ignite 2026: MAI + Copilot", side: "Microsoft Ignite", link: "assets/full/harshit-ignite.mp4" },
      { ...clip("short-harshit-appium"), title: "Appium in 90 Seconds", side: "Appium", link: "assets/full/harshit-appium.mp4" },
    ],
  },

  /* ---------- HOME: brand reels ----------
     shape: "wide" for 16:9 films, "square" for 1:1 (default is a 9:16 reel).
     One row per brand. Add a brand = add an object; add a reel = add to its reels list.
     video/poster = muted loop on the card, full = the file that plays with sound.
     more: true = left off the home page (still in the 3D ring on the Work page). */
  brandReels: {
    label: ["05", "Brand reels", "Clients + Freelance"],
    title: ["Brand", "reels"],
    sub: "Reels for brands and freelance clients outside the day job. Each one plays muted here; click to watch it with sound.",
    brands: [
      {
        name: "Good Indian", note: "Active Tee Collection",
        reels: [
          { ...clip("gi-reel-1"), title: "Active Tee, colourways", full: "assets/full/gi-reel-1.mp4" },
          { ...clip("gi-reel-2"), title: "Active Tee, the crew", full: "assets/full/gi-reel-2.mp4" },
          { ...clip("gi-launch"), title: "When you feel off", full: "assets/full/gi-launch.mp4" },
        ],
      },
      {
        name: "Sticky India", note: "Agency showreel + reel",
        reels: [
          { ...clip("sticky-showreel"), title: "Stickyy showreel", shape: "wide", full: "assets/full/sticky-showreel.mp4" },
          { ...clip("sticky-agency"), title: "We are Stickyy", full: "assets/full/sticky-agency.mp4" },
        ],
      },
      {
        name: "Sunday Hotels", note: "Launches, events + destinations",
        reels: [
          { ...clip("sunday-launch"), title: "Hotel launch night", full: "assets/full/sunday-launch.mp4" },
          { ...clip("sunday-postevent"), title: "Post-event reel", full: "assets/full/sunday-postevent.mp4" },
          { ...clip("sunday-jaipur"), title: "Colors of Jaipur", full: "assets/full/sunday-jaipur.mp4" },
          { ...clip("sunday-vadodara"), title: "Vadodara long weekend", full: "assets/full/sunday-vadodara.mp4", more: true },
          { ...clip("sunday-daakroom"), title: "Daakroom x Sunday", full: "assets/full/sunday-daakroom.mp4", more: true },
          { ...clip("sunday-techpanda"), title: "Tech Panda x Kenzani", full: "assets/full/sunday-techpanda.mp4", more: true },
          { ...clip("sunday-mixology"), title: "Merch station + mixology", full: "assets/full/sunday-mixology.mp4", more: true },
          { ...clip("sunday-staycations"), title: "Long staycations, Chandigarh", full: "assets/full/sunday-staycations.mp4" },
          { ...clip("sunday-daakroom2"), title: "Daakroom: retro mania", full: "assets/full/sunday-daakroom2.mp4", more: true },
        ],
      },
      {
        name: "VCJ Bespoke Jewellery", note: "Freelance · Collection films",
        reels: [
          { ...clip("vcj-mohenjodaro"), title: "Mohenjodaro Gold Collection", shape: "wide", full: "assets/full/vcj-mohenjodaro.mp4" },
          { ...clip("vcj-empress"), title: "Exquisite Empress Diamond Collection", shape: "wide", full: "assets/full/vcj-empress.mp4" },
        ],
      },
      {
        name: "Freelance", note: "Ads, VSLs + kinetic type",
        reels: [
          { ...clip("fl-perspective"), title: "Change Your Perspective", full: "assets/full/fl-perspective.mp4" },
          { ...clip("fl-environmanly"), title: "Environmanly", full: "assets/full/fl-environmanly.mp4" },
          { ...clip("fl-pocketfull"), title: "Pocketfull: Mutual funds", full: "assets/full/fl-pocketfull.mp4" },
          { ...clip("fl-earnvsl"), title: "Earn VSL", full: "assets/full/fl-earnvsl.mp4" },
          { ...clip("fl-grow"), title: "GROW", full: "assets/full/fl-grow.mp4", more: true },
          { ...clip("fl-trading"), title: "Trading facts", full: "assets/full/fl-trading.mp4", more: true },
        ],
      },
    ],
  },

  /* ---------- HOME: logo animation wall ----------
     shape: "wide" (16:9) or "tall" (9:16).  full = the file that opens when a tile is clicked. */
  logos: {
    label: ["06", "Logo animation", "Idents"],
    title: ["Logo", "animation"],
    sub: "Idents, start screens and end slides for the LambdaTest to TestMu AI rebrand, plus client logo reveals. Click one to play it full size.",
    items: [
      { ...clip("logo-end"), title: "End slide", note: "6 s", shape: "wide", full: A + "logo-end.mp4" },
      { ...clip("logo-film"), title: "Brand film", note: "32 s", shape: "tall", full: "assets/full/testmu-brand-film.mp4" },
      { image: A + "logo-start-loop.jpg", poster: A + "logo-start-loop.jpg", title: "Start screen", note: "4 s", shape: "wide", full: A + "logo-start.mp4" },
      { image: A + "logo-text-loop.jpg", poster: A + "logo-text-loop.jpg", title: "Logo + wordmark", note: "6 s", shape: "wide", full: A + "logo-text.mp4" },
      { ...clip("logo-showcase"), title: "Logo showcase", note: "9 s", shape: "tall", full: A + "logo-showcase.mp4" },
      { ...clip("logo-lotus"), title: "Lotus Professional", note: "8 s", shape: "wide", full: A + "logo-lotus-full.mp4" },
      { ...clip("logo-stickyy"), title: "Stickyy", note: "7 s", shape: "wide", full: A + "logo-stickyy-full.mp4" },
    ],
  },

  /* ---------- HOME: about ----------
     photos = the three poster layers in the About section.
     cut = the cut-out version (person only). Leave cut out to show the photo as a duotone instead.
     color = poster colour, word = the big word behind the cut-out. */
  about: {
    label: ["07", "Who am I", "Motion Designer"],
    title: ["More about", "Hamza"],
    /* the 35 s "about me" reel, shown under the heading (plays muted; tap for sound) */
    reel: { src: A + "about-reel.mp4", poster: A + "about-reel.jpg" },
    photos: [
      { src: A + "me-lift.jpg", cut: A + "me-lift-cut.webp", name: "Lift", color: "#c6ff3a", word: "HAMZA", pos: "50% 30%" },
      { src: A + "me-sun.jpg", cut: A + "me-sun-cut.webp", name: "Sunlight", color: "#ffb627", word: "FRAME", pos: "50% 30%" },
      { src: A + "me-mirror.jpg", cut: A + "me-mirror-cut.webp", name: "Mirror", color: "#ff4a2e", word: "MOTION", pos: "50% 45%" },
      { src: A + "me-portrait.jpg", name: "Portrait", color: "#5b7cff", word: "EDIT", pos: "50% 50%" },
    ],
    heading: ["I'm an AI motion graphics designer at TestMu AI.", "The shorts, the long-forms, and the motion behind both."],
    paragraphs: [
      "I trained in animation and started out cutting social campaigns for hotel, lifestyle and beauty brands. Today most of my work is SaaS and developer content, where the subject is usually a screen, so the edit has to do the storytelling.",
      "Every video gets its own look, designed from the footage up, and an AI-assisted Remotion toolkit keeps the turnaround fast.",
    ],
  },

  /* ---------- HOME: stats (top of the Experience section) ---------- */
  stats: {
    items: [                                           // ← CHANGE if your real numbers differ
      { value: 150, suffix: "+", label: "Videos edited" },
      { value: 1500, suffix: "+", label: "Hours in the timeline" },
      { value: 4, suffix: "+", label: "Years of experience" },
      { value: 400, suffix: "+", label: "SFX cues in the library" },
    ],
  },

  /* ---------- HOME: experience ---------- */
  experience: {
    label: ["08", "Experience", "Since 2019"],
    title: "Experience",
    items: [
      {
        company: "TestMu AI (formerly LambdaTest)",
        role: "AI Motion Graphics Designer",
        years: "2024 - Present",
        text: "Design and edit Shorts, long-form tutorials, product demos, brand films and logo animations for the TestMu AI channels. From raw takes to final motion, captions and sound.",
      },
      {
        company: "Sticky India",
        role: "Freelance Video Editor",
        years: "2023 - 2024",
        text: "Freelanced on campaign motion for Lotus Professionals and Sunday Hotel. Created over 40+ reels that drove brand engagement.",
      },
      {
        company: "Dey's Photography",
        role: "Video Editor",
        years: "2019 - 2020",
        text: "Managed a 4-member team and completed 40+ video projects. Led the editing of wedding films, reels and event content.",
      },
    ],
  },

  /* ---------- HOME: toolkit (icon grid inside the Experience section) ----------
     icon = a key from toolIcons in site.js */
  tools: {
    title: "Toolkit",
    items: [
      { name: "Claude Code", role: "AI co-pilot", icon: "claude" },
      { name: "Remotion", role: "Code-driven motion", icon: "remotion" },
      { name: "After Effects", role: "Motion & compositing", icon: "ae" },
      { name: "Premiere Pro", role: "Editing", icon: "pr" },
      { name: "Higgsfield", role: "AI video", icon: "higgsfield" },
      { name: "Figma", role: "Storyboards & UI", icon: "figma" },
      { name: "Illustrator", role: "Vector assets", icon: "ai" },
      { name: "Photoshop", role: "Stills & thumbnails", icon: "ps" },
      { name: "Midjourney", role: "AI images", icon: "midjourney" },
      { name: "Envato", role: "Stock & templates", icon: "envato" },
    ],
  },

  /* ---------- HOME: Slack wall ----------
     Paste REAL messages from your team here. {me} becomes a highlighted @mention.
     The section stays hidden while this list is empty.
     Example: { topic: "Project name", date: "08 Dec 2026", text: "{me} great work on this one.", name: "Teammate name", channel: "youtube-work" }, */
  slack: {
    label: ["09", "Kind words", "Slack"],
    title: "Straight from Slack",
    me: "Hamza",
    /* Slack profile photos (people not listed here show initials) */
    photos: {
      "Kavita Joshi": "assets/slack/kavita-joshi.jpg", "Saiby Jaiswal": "assets/slack/saiby-jaiswal.jpg",
      "Payam": "assets/slack/payam.jpg", "Devansh": "assets/slack/devansh.jpg",
      "Pulkit Saxena": "assets/slack/pulkit-saxena.jpg", "Harshit": "assets/slack/harshit.jpg",
      "Kavya": "assets/slack/kavya.jpg", "Yaseen Sheikh": "assets/slack/yaseen-sheikh.jpg",
    },                                       // the name Slack shows for you in @mentions
    /* Real messages from the LambdaTest / TestMu AI Slack, quoted as written (long posts trimmed with …).
       {me} = @Hamza, {@Name} = another highlighted mention. replies = several messages in one thread card. */
    items: [
      { topic: "TestMu AI rebrand", date: "03 Feb 2026", channel: "rebranding", thread: true, replies: [
        { name: "Kavita Joshi", text: "Great job {me}" },
        { name: "Poornima Pandey", text: "Superb {me}" },
        { name: "Saiby Jaiswal", text: "Awesome video {@Kavita Joshi} {@Poornima Pandey} {me} {@Yatish Jhamb}" },
      ] },
      { topic: "YouTube Shorts", date: "09 Dec 2026", text: "{me} {@Sarthak} Crazy speed !! Thank you guyss !!", name: "Payam", channel: "youtube-work" },
      { topic: "Milestone · 100K views", date: "01 Apr 2026", big: true, text: "Happy to share that we've successfully hit our target of 100K organic views for March … thanks to {me} and {@Jai Tomar} for the great editing work", name: "Kavita Joshi", channel: "marketing" },
      { topic: "TestMu AI rebrand", date: "30 Jan 2026", text: "{me} great job! And thank you {@Poornima Pandey} for the detailed briefing.", name: "Kavita Joshi", channel: "rebranding" },
      { topic: "YouTube video", date: "14 Apr 2026", channel: "youtube-work", thread: true, replies: [
        { name: "Kavita Joshi", text: "{me} great video" },
        { name: "Poornima Pandey", text: "{me} Video looks great! Thank you" },
      ] },
      { topic: "Product launch", date: "16 Oct 2025", text: "{@Yaseen Sheikh} and {me} - For delivering an amazing product video!", name: "Devansh", channel: "general" },
      { topic: "Milestone · 2 lakh", date: "23 Sep 2026", big: true, text: "…reaching it before the month closed feels really great. … a big thanks to {@Yaseen Sheikh} {@Sarthak} {me} {@Tushar Sahu} {@Naman Shukla} for all the help and contribution that made this possible.", name: "Kavita Joshi", channel: "marketing" },
      { topic: "YouTube video", date: "05 Aug 2026", text: "Great video {me}", name: "Kavita Joshi", channel: "youtube-work" },
      { topic: "Best Month badge", date: "03 Dec 2025", text: "Happy to share that we've earned a \u201cBest Month\u201d badge! … {me} for the editing support", name: "Kavita Joshi", channel: "on-page-content-improv" },
      { topic: "Podcast episode", date: "14 Jul 2026", text: "{me} Thanks, this looks great!", name: "Pulkit Saxena", channel: "marketing-graphics" },
      { topic: "YouTube growth", date: "13 Apr 2026", big: true, text: "Special thanks to … the entire design team who has been nothing less than a backbone from thumbnails experiment to motion design … {me} … Lets keep up the amazing work.", name: "Harshit", channel: "general" },
      { topic: "YouTube video", date: "07 Apr 2026", text: "{me} Thanks bro, great work!", name: "Poornima Pandey", channel: "youtube-work" },
      { topic: "Team shoutout", date: "31 Oct 2026", text: "Awesome job team {@Netra Mehra} {@Kavita Joshi} {@Yaseen Sheikh} {me} {@Sarthak} {@Tushar Sahu}!!", name: "Harshit", channel: "marketing_internal" },
      { topic: "Product video", date: "26 May 2025", text: "thank you {@Yaseen Sheikh} {me} for delivering such an amazing video!", name: "Devansh", channel: "dm:Group message" },
      { topic: "YouTube milestone", date: "05 Jun 2026", big: true, text: "Huge thanks to {@Harshit} for the constant push and guidance … {@Yaseen Sheikh} {me} {@Jai Tomar} … Great work, everyone!", name: "Poornima Pandey", channel: "marketing" },
      { topic: "Enterprise campaign", date: "18 Feb 2025", text: "This looks amazing, {me} & {@Saiby Jaiswal}!", name: "Kavya", channel: "enterprise-marketing" },
      { topic: "YouTube video", date: "19 Feb 2026", text: "Great job! {me}", name: "Poornima Pandey", channel: "youtube-work" },
      { topic: "Team shoutout", date: "23 Sep 2026", text: "Awesome job Team {@Kavita Joshi} {me} {@Naman Shukla} {@Tushar Sahu} {@Sarthak}", name: "Yaseen Sheikh", channel: "marketing" },
      { topic: "Analyst videos", date: "11 Sep 2026", text: "Thank you to {me} for help edit the videos where needed!", name: "Kavya", channel: "general" },
      { topic: "Video edit", date: "24 Feb 2026", text: "Great job {@Poornima Pandey} {me}.", name: "Harshit", channel: "engineering" },
      { topic: "Team shoutout", date: "17 Jul 2026", text: "Kudos to {@Yatish Jhamb} {me} {@Yaseen Sheikh} {@Naman Shukla} {@Tushar Sahu} {@Sparsh} for all the amazing stuff", name: "Kavita Joshi", channel: "marketing" },
      { topic: "Video edit", date: "22 May 2026", text: "Great job {me} {@Yaseen Sheikh} … Thank you so much", name: "Kavita Joshi", channel: "marketing_internal" },
      { topic: "Year in review", date: "27 Dec 2024", text: "{me} Thank you for the wonderful memories and contributions you made in 2024.", name: "Gayatri Sood", channel: "dm:Direct message" },
      { topic: "Shoutout", date: "23 Jan 2026", text: "Awesome work {me}", name: "Poornima Pandey", channel: "general" },
    ],
  },

  /* ---------- FOOTER call-to-action ---------- */
  cta: {
    title: ["Let's work", "together"],
    /* cut + color make the small poster above the footer. Remove cut to show the plain photo. */
    media: { image: A + "me-contact.jpg", alt: "Ali Hamza" },
    line: "Shorts & long-form for SaaS and tech. Call, WhatsApp or mail.",
  },

  /* ---------- CONTACT page ---------- */
  contact: {
    title: "Ring a bell!",
    sub: "Reach out and let's create something amazing together. Let's achieve greatness.",
    formTitle: "Fill this form out",
  },

  /* ---------- WORK page filters ---------- */
  types: [
    { key: "long", label: "Long-form" },
    { key: "short", label: "Shorts" },
    { key: "film", label: "Brand films" },
    { key: "motion", label: "Motion" },
    { key: "logo", label: "Logo animation" },
  ],

  /* ---------- PROJECTS (home cards, work page, project pages) ----------
     card = the muted hook loop, cut from the best-edited moments.
     link = the full video. A YouTube link opens in a new tab; a file in assets/full plays in the page.
     type = which Work-page filter it belongs to. */
  projects: [
    {
      slug: "uat-testing-explained", type: "long",
      title: "UAT Testing Explained",
      category: "Long-form | Explainer",
      date: "December 2026",
      subtitle: "A 10-minute explainer with a hook that lands in four seconds",
      year: "2026", client: "TestMu AI", format: "16:9 · 10 min",
      link: "",                                         // ← CHANGE  add the YouTube link once it is published
      card: clip("uat-card"),
      sections: [
        { h: "Brief", p: "Explain user acceptance testing to someone who has never run one, and keep them watching for ten minutes." },
        { h: "Design", p: "Coral red against a grey studio. Key words sit huge behind the speaker's head, and one fictional expense app carries every example from start to finish." },
        { h: "Edit", p: "The hook asks the title question in the first four seconds. After that the video alternates between speaker, full-screen type slides and UI cards so no layout stays long enough to go stale." },
      ],
    },
    {
      slug: "best-codeless-testing-tools", type: "long",
      title: "Best Codeless Testing Tools",
      category: "Long-form | Explainer",
      date: "November 2026",
      subtitle: "A 13-minute buyer's guide where the speaker locks into a grid",
      year: "2026", client: "TestMu AI", format: "16:9 · 13 min",
      link: YT("tww898dfKyY"),
      card: clip("long-codeless"),
      sections: [
        { h: "Brief", p: "One desk take, thirteen minutes, eight chapters. The viewer should always know where they are and why the next tool matters." },
        { h: "Design", p: "A warm paper canvas with a purple accent lifted from the room light. The speaker's frame snaps into a grid cell, and dark glass cards with live toggles and checklists build beside her." },
        { h: "Edit", p: "Spoken headings are replaced by short chapter cards, pauses are trimmed without clipping a word, and a very quiet voice track is cleaned and brought up to broadcast loudness." },
      ],
    },
    {
      slug: "multi-agent-platform", type: "motion",
      title: "Multi-Agent Platform",
      category: "Motion | Product animation",
      date: "January 2026",
      subtitle: "A 66-second product animation for the TestMu AI website",
      year: "2026", client: "TestMu AI", format: "4:3 · 66 s",
      link: "assets/full/multi-agent-platform.mp4",
      card: clip("motion-multiagent"),
      sections: [
        { h: "Brief", p: "Show the four stages of the platform (planning, authoring, executing, analysing) as one looping animation for the website." },
        { h: "Design", p: "Product windows float over soft landscape plates, so the interface reads as calm and spacious instead of dense. A single cursor leads the eye from one stage to the next." },
        { h: "Edit", p: "Every screen is rebuilt and animated step by step: prompts type in, test steps fill, runs pass. The piece ends where it starts, so it loops cleanly on the page." },
      ],
    },
    {
      slug: "our-next-big-step", type: "film",
      title: "Our Next Big Step",
      category: "Brand film | Rebrand",
      date: "January 2026",
      subtitle: "The founders' film that announced TestMu AI",
      year: "2026", client: "TestMu AI", format: "16:9 · 3.6 min",
      link: "assets/full/our-next-big-step.mp4",
      card: clip("film-bigstep"),
      sections: [
        { h: "Brief", p: "Announce that LambdaTest is becoming TestMu AI, in the founders' own words, for launch day." },
        { h: "Design", p: "The new logo opens and closes the film. In between: office b-roll, interviews from several camera angles and animated name cards in the new brand style." },
        { h: "Edit", p: "Several founder interviews are woven into one story. Office and team b-roll covers every join, so the film moves like one conversation, and the end ident lands on the last line." },
      ],
    },
    {
      slug: "best-usability-testing-tools", type: "long",
      title: "Best Usability Testing Tools",
      category: "Long-form | Explainer",
      date: "December 2026",
      subtitle: "A 12-minute comparison that opens on a 40-second hover",
      year: "2026", client: "TestMu AI", format: "16:9 · 12 min",
      link: YT("Jju57j993jA"),
      card: clip("long-usability"),
      sections: [
        { h: "Brief", p: "Compare four usability testing platforms for teams who have never run a usability test, and make the case for doing one in the first twenty seconds." },
        { h: "Design", p: "Purple highlight captions over a purple-lit room, title words set behind the speaker's head, and a paper grid where each tool gets its own card." },
        { h: "Edit", p: "The cut was made in Premiere; the motion pass replaces fifteen spoken headings with chapter cards and removes retakes and pauses at the joins." },
      ],
    },
    {
      slug: "best-mcp-servers", type: "long",
      title: "Best MCP Servers for Test Automation",
      category: "Long-form | Explainer",
      date: "November 2026",
      subtitle: "A 12-minute guide drawn as one growing node map",
      year: "2026", client: "TestMu AI", format: "16:9 · 12 min",
      link: YT("Ff1wBeo7mus"),
      card: clip("long-mcp"),
      sections: [
        { h: "Brief", p: "Show what MCP servers actually add to an AI coding agent, for an audience that has heard the term but never wired one up." },
        { h: "Design", p: "The hook types a real prompt into chips beside the speaker. From there one node map grows through the video: agent, MCP servers, then browser, CI logs and accessibility." },
        { h: "Edit", p: "Twenty-three Premiere clips became one continuous piece, with chapter cards in place of spoken headings and eight pauses trimmed." },
      ],
    },
    {
      slug: "a-new-era-of-software-quality", type: "film",
      title: "A New Era of Software Quality",
      category: "Brand film | Interview",
      date: "January 2026",
      subtitle: "A co-founder on why the product needed a new name",
      year: "2026", client: "TestMu AI", format: "16:9 · 2.8 min",
      link: YT("TIsIAr1mQYs"),
      card: clip("film-newera"),
      sections: [
        { h: "Brief", p: "One interview, cut for the rebrand launch, explaining what changes for the product." },
        { h: "Design", p: "The logo ident opens the film, an animated name card introduces the speaker, and a small brand bug sits in the corner throughout." },
        { h: "Edit", p: "Two camera angles keep a single-speaker interview moving, with every cut placed on a change of thought." },
      ],
    },
    {
      slug: "how-the-community-shaped-testmu-ai", type: "film",
      title: "How the Community Shaped TestMu AI",
      category: "Brand film | Interview",
      date: "January 2026",
      subtitle: "Two co-founders in conversation about the people behind the name",
      year: "2026", client: "TestMu AI", format: "16:9 · 2.3 min",
      link: YT("k33hBrsckHI"),
      card: clip("film-community"),
      sections: [
        { h: "Brief", p: "A relaxed two-person conversation for launch week, about how the testing community shaped the new brand." },
        { h: "Design", p: "Matching name cards slide in for both speakers, and the film is bookended by the logo ident and end slide." },
        { h: "Edit", p: "A wide two-shot and a side angle are intercut so the conversation feels natural, with reactions kept in rather than trimmed away." },
      ],
    },
    {
      slug: "rebrand-announcement", type: "film",
      title: "Rebrand Announcement",
      category: "Brand film | Announcement",
      date: "January 2026",
      subtitle: "A 65-second piece to camera that turns from black-and-white to colour",
      year: "2026", client: "TestMu AI", format: "16:9 · 65 s",
      link: "assets/full/rebrand-announcement.mp4",
      card: clip("motion-rebrand"),
      sections: [
        { h: "Brief", p: "A short announcement to camera for the move from LambdaTest to TestMu AI." },
        { h: "Design", p: "It opens in black-and-white under a handwritten title, then breaks into colour as the new name arrives. Logo stings and a branded name card carry the new identity." },
        { h: "Edit", p: "Rewind and glitch transitions mark the old name, clean cuts mark the new one, and the closing line is set as type beside the speaker." },
      ],
    },
    {
      slug: "sanity-vs-smoke-testing", type: "long",
      title: "Sanity Testing vs Smoke Testing",
      category: "Long-form | Explainer",
      date: "December 2026",
      subtitle: "The difference, with examples, in nine minutes",
      year: "2026", client: "TestMu AI", format: "16:9 · 9 min",
      link: YT("V_vAcoce7QY"),
      card: { tile: ["Sanity", "vs", "Smoke"] },       // ← CHANGE  swap for a hook loop once the render is cut
      sections: [
        { h: "About", p: "A nine-minute explainer on when a team runs a smoke test and when it runs a sanity test, built around worked examples." },
      ],
    },
    {
      slug: "top-5-e2e-testing-tools", type: "long",
      title: "Top 5 E2E Testing Tools",
      category: "Long-form | Explainer",
      date: "November 2026",
      subtitle: "An 11-minute explainer with tool names set behind the speaker",
      year: "2026", client: "TestMu AI", format: "16:9 · 11 min",
      link: YT("dvlnwroyhWo"),
      card: clip("long-top5"),
      sections: [
        { h: "Brief", p: "Three recorded parts merged into a single countdown of five tools, each needing its own moment without the video feeling like five separate videos." },
        { h: "Design", p: "Tool names sit huge behind the speaker's head, bubble labels point at him from the side, and a warm paper canvas holds the comparison cards and node maps." },
        { h: "Edit", p: "Joins between the three parts are hidden under graphics, and chapter cards reset the viewer's attention at every tool." },
      ],
    },
    {
      slug: "iphone-simulator-lime", type: "long",
      title: "iPhone Simulator on Windows",
      category: "Long-form | Product Demo",
      date: "December 2026",
      subtitle: "Test on an iPhone from any Windows PC, in a lime and liquid-glass look",
      year: "2026", client: "TestMu AI", format: "16:9 · 6 min",
      link: "assets/full/iphonesim-lime.mp4",
      card: clip("long-iphonesim-lime"),
      sections: [
        { h: "Brief", p: "Explain what an iPhone simulator is, then walk through every device control on TestMu AI, from rotate and geolocation to the Safari Web Inspector." },
        { h: "Design", p: "Lime accents on outdoor backdrops, Apple-style liquid glass cards, huge words behind the speaker's head and a lime ribbon that wraps the phone." },
        { h: "Edit", p: "Each demo step is synced to the line that describes it. Cards reveal through a lime block wipe, and the speaker morphs from full frame into a glass tile." },
      ],
    },
    {
      slug: "iphone-simulator", type: "long",
      title: "iPhone Simulator",
      category: "Long-form | Product Demo",
      date: "December 2026",
      subtitle: "A 6-minute product walkthrough with the demo synced to the voice",
      year: "2026", client: "TestMu AI", format: "16:9 · 6 min",
      link: YT("fDaprjQ2eoU"),
      card: clip("long-iphonesim"),
      sections: [
        { h: "Brief", p: "An on-camera explainer and a separate screen demo had to feel like one continuous take." },
        { h: "Design", p: "A steel and ice palette lifted from the set. The opening builds the idea with simple phone illustrations before the real product appears." },
        { h: "Edit", p: "Each demo step is anchored to the sentence that describes it, with smooth zooms into the part of the screen that matters." },
      ],
    },
    {
      slug: "testmu-brand-film", type: "logo",
      title: "LambdaTest Is Now TestMu AI",
      category: "Logo animation | Brand film",
      date: "January 2026",
      subtitle: "A 32-second vertical film that ends on the new logo",
      year: "2026", client: "TestMu AI", format: "9:16 · 32 s",
      link: "assets/full/testmu-brand-film.mp4",
      card: clip("logo-film"),
      sections: [
        { h: "Brief", p: "Introduce the new name on vertical screens in half a minute, with no voice-over." },
        { h: "Design", p: "Dunes, clouds, a window onto the Earth and an astronaut: each line of copy gets its own world, joined by a single line of light that becomes the logo reveal." },
        { h: "Edit", p: "Type is timed to the light streak so every scene change feels like one continuous move upward." },
      ],
    },
    {
      slug: "testmu-end-slide", type: "logo",
      title: "TestMu AI End Slide",
      category: "Logo animation | End slide",
      date: "January 2026",
      subtitle: "The six-second sign-off used at the end of videos",
      year: "2026", client: "TestMu AI", format: "16:9 · 6 s",
      link: A + "logo-end.mp4",
      card: clip("logo-end"),
      sections: [
        { h: "About", p: "A welcome line fades up, colour bars sweep across and resolve into the wordmark, which then settles to clean white on black." },
      ],
    },
    {
      slug: "testmu-start-screen", type: "logo",
      title: "TestMu AI Start Screen",
      category: "Logo animation | Start screen",
      date: "January 2026",
      subtitle: "Four seconds from the old logo to the new one",
      year: "2026", client: "TestMu AI", format: "16:9 · 4 s",
      link: A + "logo-start.mp4",
      card: clip("logo-start-loop"),
      sections: [
        { h: "About", p: "The LambdaTest mark dims, a line of light crosses the frame, and the TestMu AI wordmark arrives on a field of colour bars." },
      ],
    },
    {
      slug: "testmu-logo-wordmark", type: "logo",
      title: "Logo + Wordmark",
      category: "Logo animation | Ident",
      date: "December 2025",
      subtitle: "The mark drawn in light, then filled",
      year: "2025", client: "TestMu AI", format: "16:9 · 6 s",
      link: A + "logo-text.mp4",
      card: clip("logo-text-loop"),
      sections: [
        { h: "About", p: "Edges of the mark catch the light in 3D, rotate into place and fill to solid, with the wordmark revealed underneath." },
      ],
    },
    {
      slug: "testmu-logo-showcase", type: "logo",
      title: "Logo Showcase",
      category: "Logo animation | Showcase",
      date: "January 2026",
      subtitle: "One mark across five worlds",
      year: "2026", client: "TestMu AI", format: "9:16 · 9 s",
      link: A + "logo-showcase.mp4",
      card: clip("logo-showcase"),
      sections: [
        { h: "About", p: "The mark holds its position while the world behind it changes: city, hills, watercolour, moon and desert, ending on the full wordmark." },
      ],
    },
    {
      slug: "ai-agent-evaluation-metrics", type: "long",
      title: "AI Agent Evaluation Metrics",
      category: "Long-form | Explainer",
      date: "November 2026",
      subtitle: "How to tell whether an AI agent is actually good",
      year: "2026", client: "TestMu AI", format: "16:9 · 11 min",
      link: "assets/full/agent-eval.mp4",
      card: clip("long-agent-eval"),
      sections: [
        { h: "Brief", p: "Three phone recordings had to become one clear explainer on the metrics teams use to judge AI agents." },
        { h: "Edit", p: "The clips are reordered to follow the script, and every metric gets its own motion card so the talk never sits on a static shot." },
      ],
    },
    {
      slug: "kane-cli-vs-playwright-mcp", type: "long",
      title: "Kane CLI vs Playwright MCP",
      category: "Long-form | Comparison",
      date: "October 2026",
      subtitle: "Two ways to let an AI agent drive a browser, side by side",
      year: "2026", client: "TestMu AI", format: "16:9 · 9 min",
      link: "assets/full/kane-vs-pwmcp.mp4",
      card: clip("long-kane-vs-pwmcp"),
      sections: [
        { h: "Brief", p: "Compare Kane CLI and Playwright MCP for testers deciding which one to wire into their agent." },
        { h: "Design", p: "The speaker moves between full frame and split layouts while comparison panels build beside her, so each point lands next to the tool it is about." },
      ],
    },
    {
      slug: "ivr-testing", type: "long",
      title: "IVR Testing",
      category: "Long-form | Explainer",
      date: "October 2026",
      subtitle: "Testing phone menus the way callers use them",
      year: "2026", client: "TestMu AI", format: "16:9 · 4 min",
      link: "assets/full/ivr.mp4",
      card: clip("long-ivr"),
      sections: [
        { h: "Brief", p: "Explain IVR testing to a QA audience that has never tested a phone menu." },
        { h: "Design", p: "Built on the TestMu AI site look and assets, with call flows and menus animated as the speaker walks through them." },
      ],
    },
    {
      slug: "kaneai-test-authoring", type: "long",
      title: "Test Authoring with KaneAI",
      category: "Long-form | Product demo",
      date: "October 2026",
      subtitle: "Writing tests in plain English, from intro to live demo",
      year: "2026", client: "TestMu AI", format: "16:9 · 7 min",
      link: "assets/full/test-authoring.mp4",
      card: clip("long-test-authoring"),
      sections: [
        { h: "Design", p: "A bone dotted canvas where the speaker shuffles between full, right and left frames, with sixteen motion scenes in the intro." },
        { h: "Edit", p: "The demo keeps the product in focus with highlight boxes only, and the format became a reusable speaker-plus-demo template." },
      ],
    },
    {
      slug: "accessibility-testing-demo", type: "long",
      title: "Accessibility Testing Walkthrough",
      category: "Long-form | Product demo",
      date: "October 2026",
      subtitle: "An intro, five product demos and a conclusion",
      year: "2026", client: "TestMu AI", format: "16:9 · 6.5 min",
      link: "assets/full/a11y-demo.mp4",
      card: clip("long-a11y-demo"),
      sections: [
        { h: "Edit", p: "The voice-over is merged onto five product demos, with eased zooms and spotlights that follow every click." },
      ],
    },
    {
      slug: "five-qa-tools-saas", type: "long",
      title: "5 QA Tools Every SaaS Needs",
      category: "Long-form | Explainer",
      date: "November 2026",
      subtitle: "A Swiss-grid guide to the QA stack",
      year: "2026", client: "TestMu AI", format: "16:9 · 6 min",
      link: "assets/full/five-qa.mp4",
      card: clip("long-five-qa"),
      sections: [
        { h: "Design", p: "A Swiss Grid look of paper, ink and TestMu orange, picked by the client from a Pinterest board, with each tool on its own grid card." },
      ],
    },
    {
      slug: "best-accessibility-testing-tools", type: "long",
      title: "Best Accessibility Testing Tools",
      category: "Long-form | Explainer",
      date: "November 2026",
      subtitle: "Ten chapters, one grid",
      year: "2026", client: "TestMu AI", format: "16:9 · 9.6 min",
      link: "assets/full/a11y-tools.mp4",
      card: clip("long-a11y-tools"),
      sections: [
        { h: "Edit", p: "Spoken headings become chapter cards, pauses are trimmed without clipping words, and the speaker snaps into a grid beside each tool." },
      ],
    },
    {
      slug: "parallel-playwright-flaky", type: "long",
      title: "Why Parallel Playwright Tests Are Still Flaky",
      category: "Long-form | Explainer",
      date: "November 2026",
      subtitle: "Part one of a series on flaky tests",
      year: "2026", client: "TestMu AI", format: "16:9 · 12.6 min",
      link: "assets/full/pw-flaky.mp4",
      card: clip("long-pw-flaky"),
      sections: [
        { h: "Edit", p: "A Premiere cut turned into a motion-led explainer, with chapter cards and code moments built as clean cards beside the speaker." },
      ],
    },
    {
      slug: "llm-as-a-judge", type: "long",
      title: "LLM as a Judge",
      category: "Long-form | Explainer",
      date: "December 2026",
      subtitle: "Using one model to grade another",
      year: "2026", client: "TestMu AI", format: "16:9 · 13.5 min",
      link: "assets/full/llm-judge.mp4",
      card: clip("long-llm-judge"),
      sections: [
        { h: "About", p: "A long-form explainer on how teams use a language model to evaluate AI output, with the concepts built as motion graphics around the speaker." },
      ],
    },
    {
      slug: "vibe-testing-tools", type: "long",
      title: "Vibe Testing Tools 2026",
      category: "Long-form | Explainer",
      date: "November 2026",
      subtitle: "Testing tools for vibe-coded apps",
      year: "2026", client: "TestMu AI", format: "16:9 · 12.4 min",
      link: "assets/full/vibe-testing.mp4",
      card: clip("long-vibe-testing"),
      sections: [
        { h: "About", p: "A tool-by-tool guide for teams shipping AI-built apps, with every tool introduced on its own card." },
      ],
    },
    {
      slug: "test-planning", type: "long",
      title: "Test Planning Tutorial",
      category: "Long-form | Tutorial",
      date: "September 2026",
      subtitle: "A YouTube tutorial with a glass-panel hook",
      year: "2026", client: "TestMu AI", format: "16:9 · 9.8 min",
      link: "assets/full/test-planning.mp4",
      card: clip("long-test-planning"),
      sections: [
        { h: "Design", p: "A reframed speaker with frosted glass panels and blue-violet gradient type in the hook, light-leak cuts and a name lower third." },
      ],
    },
    {
      slug: "user-story-to-playwright", type: "long",
      title: "User Story to Playwright Tests",
      category: "Long-form | Product demo",
      date: "October 2026",
      subtitle: "From a user story to running tests with AI",
      year: "2026", client: "TestMu AI", format: "16:9 · 7.7 min",
      link: "assets/full/user-story-pw.mp4",
      card: clip("long-user-story-pw"),
      sections: [
        { h: "Edit", p: "Silence is trimmed everywhere except while prompts are being typed, so viewers can read every prompt the speaker writes." },
      ],
    },
    {
      slug: "real-time-testing", type: "long",
      title: "Real Time Testing Walkthrough",
      category: "Long-form | Product demo",
      date: "October 2026",
      subtitle: "An 18-minute screen recording cut to nine",
      year: "2026", client: "TestMu AI", format: "16:9 · 9 min",
      link: "assets/full/realtime-testing.mp4",
      card: clip("long-realtime-testing"),
      sections: [
        { h: "Edit", p: "Three voice clips laid over the screen recording with an edit list, eased zooms and orange spotlights on the part of the screen that matters." },
      ],
    },
    {
      slug: "claude-opus-short", type: "short",
      title: "Claude Opus 5.5, Explained",
      category: "Short | 9:16",
      date: "September 2026",
      subtitle: "A model launch in under 90 seconds",
      year: "2026", client: "TestMu AI", format: "9:16 · 84 s",
      link: "assets/full/kavita-opus.mp4",
      card: clip("sq-kavita-opus"),
      sections: [
        { h: "Design", p: "A light look with navy type and lime box wipes sampled from the set, a terracotta spark motif and eased zooms." },
        { h: "Sound", p: "Soft synth sound design on every wipe and reveal, mixed low under the voice." },
      ],
    },
    {
      slug: "kane-cli-vs-playwright-cli-short", type: "short",
      title: "Kane CLI vs Playwright CLI",
      category: "Short | 9:16",
      date: "September 2026",
      subtitle: "A head-to-head in 80 seconds",
      year: "2026", client: "TestMu AI", format: "9:16 · 82 s",
      link: "assets/full/kavita-kanecli.mp4",
      card: clip("sq-kavita-kanecli"),
      sections: [
        { h: "Design", p: "Dusk office footage with white and shirt-yellow kinetic type, a segmented ring, yellow box wipes and orbiting icon tiles." },
        { h: "Sound", p: "Synthesised hits and whooshes timed to every type move." },
      ],
    },
    {
      slug: "microsoft-ignite-short", type: "short",
      title: "Microsoft Ignite 2026: MAI + Copilot",
      category: "Short | 9:16",
      date: "November 2026",
      subtitle: "Every Ignite announcement in 84 seconds",
      year: "2026", client: "TestMu AI", format: "9:16 · 84 s",
      link: "assets/full/harshit-ignite.mp4",
      card: clip("sq-harshit-ignite"),
      sections: [
        { h: "Design", p: "An Ignite Grid look built on Microsoft's four squares, heavy display type behind the speaker and real product logos." },
        { h: "Edit", p: "Benchmarks, leaderboards and toggles animate on each claim, with impact shakes on the big lines and a full SFX pass." },
      ],
    },
    {
      slug: "appium-short", type: "short",
      title: "Appium in 90 Seconds",
      category: "Short | 9:16",
      date: "October 2026",
      subtitle: "Mobile test automation explained on a light stage",
      year: "2026", client: "TestMu AI", format: "9:16 · 87 s",
      link: "assets/full/harshit-appium.mp4",
      card: clip("sq-harshit-appium"),
      sections: [
        { h: "Design", p: "A light studio stage with white objects, soft shadows, navy type and a single purple accent, with one vector phone used for Android and iOS." },
        { h: "Edit", p: "Speaker and cutaways never share the screen; soft zoom-blur cuts move between them." },
      ],
    },
    {
      slug: "playwright-cli-short", type: "short",
      title: "Playwright CLI for Coding Agents: 5 Commands",
      category: "Short | 9:16",
      date: "December 2026",
      subtitle: "The five commands an AI agent uses most, in one minute",
      year: "2026", client: "TestMu AI", format: "9:16 · 63 s",
      link: YTS("Gj3qhUU_Pa8"),
      card: clip("sq-pwcli"),
      sections: [
        { h: "Brief", p: "Show the five Playwright CLI commands a coding agent uses most: open, snapshot, click, fill and screenshot." },
        { h: "Design", p: "A soft pink look with bold magenta keyword captions, live command chips and numbered full-screen slides for each command." },
        { h: "Edit", p: "Each command gets its own beat: the typed command, then what it does, like the snapshot list where every element gets a short ref." },
      ],
    },
    {
      slug: "black-box-testing-short", type: "short",
      title: "What Is Black Box Testing?",
      category: "Short | 9:16",
      date: "December 2026",
      subtitle: "Three of eight techniques in 60 seconds",
      year: "2026", client: "TestMu AI", format: "9:16 · 54 s",
      link: YTS("v0ycZy6QQXA"),
      card: clip("sq-blackbox"),
      sections: [
        { h: "Brief", p: "Explain black box testing through three techniques a tester can use the same day." },
        { h: "Design", p: "Ink glass cards with a teal accent taken from the painting on the wall. Technique names sit behind the speaker's head." },
        { h: "Edit", p: "Number-line pins and a decision table carry the examples, each timed to the word that names it." },
      ],
    },
    {
      slug: "android-emulator-short", type: "short",
      title: "Android Emulator Online",
      category: "Short | 9:16",
      date: "December 2026",
      subtitle: "Testing an app in the browser, in one minute",
      year: "2026", client: "TestMu AI", format: "9:16 · 62 s",
      link: YTS("9fpNkWMox54"),
      card: clip("sq-android"),
      sections: [
        { h: "Brief", p: "Show that an Android emulator can run in a browser tab, and what a tester can do with it." },
        { h: "Design", p: "A dark, warm look with glass checklists above the speaker and browser-window slides for the product moments." },
        { h: "Edit", p: "The speaker breaks out of a browser frame for the hook, then feature cards tick off as she names them." },
      ],
    },
    {
      slug: "playwright-mcp-short", type: "short",
      title: "Playwright MCP + Claude Code",
      category: "Short | 9:16",
      date: "November 2026",
      subtitle: "Setup in one command",
      year: "2026", client: "TestMu AI", format: "9:16 · 60 s",
      link: YTS("hvIFm4330Bc"),
      card: clip("sq-pwmcp"),
      sections: [
        { h: "Brief", p: "Show how one command connects Claude Code to a real browser through Playwright MCP." },
        { h: "Design", p: "Aqua glass cards that match the speaker's dress, with prompts typed live inside them." },
        { h: "Edit", p: "The command, the prompt and the result each get their own card, so the setup reads as three clear steps." },
      ],
    },
    {
      slug: "system-testing-short", type: "short",
      title: "System Testing in 60 Seconds",
      category: "Short | 9:16",
      date: "December 2026",
      subtitle: "Where system testing sits, shown on one plum card",
      year: "2026", client: "TestMu AI", format: "9:16 · 58 s",
      link: YTS("CMqprahkP-0"),
      card: clip("sq-system"),
      sections: [
        { h: "Brief", p: "Place system testing between integration and UAT, and say what it checks, in under a minute." },
        { h: "Design", p: "A plum glass shell that morphs between a test-level ladder and environment cards, with lavender taken from the speaker's top." },
        { h: "Edit", p: "Cards sit below the chin on every take, and outlined keywords stack behind the head on the lines that matter." },
      ],
    },
    {
      slug: "cucumber-bdd-short", type: "short",
      title: "Cucumber BDD in 60 Seconds",
      category: "Short | 9:16",
      date: "December 2026",
      subtitle: "Given, When, Then, explained inside one morphing card",
      year: "2026", client: "TestMu AI", format: "9:16 · 60 s",
      link: YTS("PZirHk2XxgQ"),
      card: clip("sq-cucumber"),
      sections: [
        { h: "Brief", p: "Explain Cucumber and Gherkin to a tester in under a minute, without a single slide that looks like documentation." },
        { h: "Design", p: "A light glass card in Cucumber green that morphs as the explanation moves from feature file to steps, with the keyword of each line set huge behind the speaker." },
        { h: "Edit", p: "Two retakes removed, captions kept below the chin and clear of the face, and a sound cue on every card move." },
      ],
    },
    {
      slug: "pact-contract-testing-short", type: "short",
      title: "Contract Testing With Pact",
      category: "Short | 9:16",
      date: "December 2026",
      subtitle: "Consumer-driven contracts in 60 seconds",
      year: "2026", client: "TestMu AI", format: "9:16 · 60 s",
      link: YTS("QuTpEIgltZw"),
      card: clip("sq-pact"),
      sections: [
        { h: "Brief", p: "Explain why a consumer test should own the contract, using one request that the whole Short keeps returning to." },
        { h: "Design", p: "Paper cards and an amber accent, with ink words pinned high behind the speaker so they never touch her face." },
        { h: "Edit", p: "One order request, GET /orders/42, carries the whole explanation, with a sound cue on every card move." },
      ],
    },
  ],
};
