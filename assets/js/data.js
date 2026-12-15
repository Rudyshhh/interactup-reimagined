/* InteractUp Reimagined - content data.
   Every fact here comes from InteractUp's public website (interactup.in, read 15 Dec 2026)
   or the public InteractUp Nexus listing. Anything not published there is marked placeholder: true. */
window.IU = window.IU || {};

IU.channels = {
  community: { label: "Official WhatsApp community", url: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0" },
  partnerships: { label: "Partnerships on WhatsApp (+91 83838 48516)", url: "https://wa.me/918383848516" },
  pitch: { label: "Pitch-deck form (Google Forms)", url: "https://forms.gle/HYiU5XBBmQqhFTzx6" },
  nutrients: { label: "Mind Nutrients invite form (Google Forms)", url: "https://forms.gle/HPDf9FKAobU9k91t7" },
  linkedin: { label: "LinkedIn", url: "https://www.linkedin.com/company/interactup" },
  instagram: { label: "Instagram", url: "https://www.instagram.com/interactup" },
  booth: { label: "Full 30-Second Speaker Booth on interactup.in", url: "https://www.interactup.in/#booth" },
  immersion: { label: "Immersion programme page on interactup.in", url: "https://www.interactup.in/immersion.html" }
};

IU.categories = {
  stage:   { label: "Soft skills & stage", hue: "#a78bfa" },
  careers: { label: "Hard skills & careers", hue: "#34d399" },
  build:   { label: "Execution & startups", hue: "#fbbf24" },
  global:  { label: "Wellness & global", hue: "#f472b6" }
};

/* The 13 initiatives, in InteractUp's own words (lightly shortened). */
IU.programmes = [
  { id: "core-community", name: "Core Student Community", short: "CS", cat: "stage",
    kicker: "Mock interviews & contests",
    desc: "Mock interviews, national speaking competitions and peer learning across every academic stream to build real-world confidence.",
    for: ["student"], format: "Online and on campus", cadence: "Ongoing", cost: "Free", channel: "community" },
  { id: "professionals", name: "InteractUp Professionals", short: "PR", cat: "careers",
    kicker: "Networking & career moves",
    desc: "Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions and insights. Domain circles span Engineering, Medical, Law, Management, Finance and Tech, plus a Saving & Investment community.",
    for: ["professional"], format: "Online and offline meetups", cadence: "Ongoing", cost: "Free", channel: "community" },
  { id: "fluency", name: "Fluency & Weekend Sessions", short: "FL", cat: "stage",
    kicker: "Soft & interpersonal skills",
    desc: "Weekly certified fluency batches, impromptu debates and interpersonal skill circles designed to eliminate stage fear, 100% free. Coaching batches are capped at 4 people.",
    for: ["student", "professional"], format: "Small online batches", cadence: "Weekly", cost: "Free", channel: "community" },
  { id: "mind-nutrients", name: "Mind Nutrients", short: "MN", cat: "careers",
    kicker: "Valuations, AI & strategy",
    desc: "Invite-only peer sessions where groups of 6 to 7 members each study a modern topic (AI workflows, policy and law, healthcare and tech systems, strategy, valuation) and teach it in 10 minutes.",
    for: ["student", "professional"], format: "Peer-teaching circle", cadence: "Weekly", cost: "Invite-only", channel: "nutrients" },
  { id: "live-projects", name: "Live Projects", short: "LP", cat: "build",
    kicker: "Audits, research & corporate",
    desc: "Multi-city industry assignments: mystery audits, fixed-asset audits, stock audits, market and youth research, campus activation and direct corporate collaborations, executed by trained student cohorts across Indian cities.",
    for: ["student", "company"], format: "On-ground, pan-India", cadence: "Per project", cost: "Free to join", channel: "community" },
  { id: "inspiretalk", name: "InspireTalk", short: "IT", cat: "careers",
    kicker: "Leaders & founders",
    desc: "Speaker sessions where industry leaders, VPs and founders share candid execution playbooks and career lessons.",
    for: ["student", "professional", "founder"], format: "Speaker sessions", cadence: "Announced in community", cost: "Free", channel: "community" },
  { id: "theatre", name: "Theatre Group", short: "TG", cat: "stage",
    kicker: "Stage acting & expression",
    desc: "Stage acting, storytelling and scriptwriting collectives that build vocal projection and natural stage presence.",
    for: ["student", "professional"], format: "Creative collective", cadence: "Ongoing", cost: "Free", channel: "community" },
  { id: "linkedin-branding", name: "LinkedIn Personal Branding", short: "LB", cat: "careers",
    kicker: "Profile & audience growth",
    desc: "Structured profile optimisation, organic LinkedIn reach growth, CV reviews and collaborative professional visibility.",
    for: ["student", "professional"], format: "Reviews and workshops", cadence: "Ongoing", cost: "Free", channel: "community" },
  { id: "blueprint", name: "Blueprint Syndicate", short: "BS", cat: "build",
    kicker: "Build & test new ideas",
    desc: "A collaborative innovation syndicate where builders design business models, prototype concepts and test new ideas live.",
    for: ["student", "founder"], format: "Build sessions", cadence: "Ongoing", cost: "Free", channel: "community" },
  { id: "startup-group", name: "Start-Up Group", short: "SU", cat: "build",
    kicker: "Funding expos & summits",
    desc: "A founder ecosystem connecting early-stage startups with funding expos, venture-capital pathways, pitch arenas and business exposure, plus weekly peer check-ins and co-founder matching.",
    for: ["founder"], format: "Check-ins, pitch arenas", cadence: "Weekly check-ins", cost: "Free", channel: "pitch" },
  { id: "connect-circle", name: "Connect Circle", short: "CC", cat: "global",
    kicker: "Friendships & wellbeing",
    desc: "Warm, supportive peer circles where strangers become real friends, helping members beat stress, isolation and loneliness. Includes offline city mixers.",
    for: ["student", "professional"], format: "Peer circles, city meetups", cadence: "Ongoing", cost: "Free", channel: "community" },
  { id: "social", name: "InteractUp Social", short: "SO", cat: "global",
    kicker: "Schools & community care",
    desc: "Grassroots social-welfare drives across schools and local communities, delivering education support and civic impact.",
    for: ["student", "professional"], format: "Volunteering drives", cadence: "Per drive", cost: "Free", channel: "community" },
  { id: "international", name: "InteractUp International", short: "IN", cat: "global",
    kicker: "Global delegates & summits",
    desc: "Monthly international youth conferences uniting delegates across countries for global dialogue, summits and cross-border exchanges.",
    for: ["student", "professional", "college"], format: "Online global meets", cadence: "Monthly", cost: "Free", channel: "community" }
];

IU.audiences = {
  student:      { label: "Student", line: "Any stream: engineering, medical, law, management, commerce, arts and sciences." },
  professional: { label: "Working professional", line: "Domain circles, meetups, referrals and side projects." },
  founder:      { label: "Founder or builder", line: "Pitching, co-founders, idea testing and funding exposure." },
  college:      { label: "College or university", line: "Campus chapters, competitions, R&D, internships and immersions." },
  company:      { label: "Company or brand", line: "Pan-India live projects, field audits and youth engagement." }
};

/* Opportunities: concrete things you can do next. type: learn | compete | work | volunteer | connect | partner */
IU.opportunities = [
  { id: "fluency-batch", title: "Join a free weekly fluency batch", type: "learn", who: ["student", "professional"], cost: "Free", cadence: "Weekly", programme: "fluency",
    status: "Rolling", steps: ["Join the official WhatsApp community", "Ask the admins for the next open batch slot", "Show up: batches are capped at 4 people"], channel: "community" },
  { id: "debates", title: "Speak in impromptu, Turncoat and extempore debates", type: "compete", who: ["student", "professional"], cost: "Free", cadence: "Weekends", programme: "fluency",
    status: "Rolling", steps: ["Warm up in the 30-second booth", "Join the community for the weekend schedule", "Pick a round: JAM, debate, mock press or storytelling"], channel: "community" },
  { id: "mock-interviews", title: "Mock interviews and national speaking competitions", type: "compete", who: ["student"], cost: "Free", cadence: "Announced", programme: "core-community",
    status: "Check announcements", steps: ["Join the community", "Watch Announcements for the next competition", "Register through the link the admins share"], channel: "community" },
  { id: "live-project", title: "Work on a pan-India live project", type: "work", who: ["student"], cost: "Free", cadence: "Per project", programme: "live-projects",
    status: "Check announcements", steps: ["Join the community", "Look out for a live-project call (audits, research, campus activation)", "Get trained, then execute on the ground in your city"], channel: "community" },
  { id: "internships", title: "Internship and freelancing pathways", type: "work", who: ["student", "professional"], cost: "Free", cadence: "Varies", programme: "core-community",
    status: "Check announcements", steps: ["Join the community", "Keep your CV and LinkedIn reviewed", "Apply to the pathways shared by the admins"], channel: "community" },
  { id: "core-committee", title: "Volunteer for the NGO and join the National Core Committee", type: "volunteer", who: ["student", "professional"], cost: "Free", cadence: "Tenure-based", programme: null,
    status: "Selection rounds", steps: ["Send a volunteering enquiry on WhatsApp", "Clear the selection process", "Serve a tenure; members receive an offer letter and a tenure certificate, and may earn a recommendation letter"], channel: "partnerships" },
  { id: "social-drive", title: "Volunteer in a school or community welfare drive", type: "volunteer", who: ["student", "professional"], cost: "Free", cadence: "Per drive", programme: "social",
    status: "Check announcements", steps: ["Join the community", "Sign up when a drive is announced in your city", "Support education and civic work on the ground"], channel: "community" },
  { id: "mind-nutrients-invite", title: "Apply for a Mind Nutrients invite", type: "learn", who: ["student", "professional"], cost: "Invite-only", cadence: "Weekly", programme: "mind-nutrients",
    status: "Applications open", steps: ["Fill the Mind Nutrients invite form", "Attend a weekend showcase", "Get your invite and teach a 10-minute topic"], channel: "nutrients" },
  { id: "pitch", title: "Pitch your startup and find a co-founder", type: "compete", who: ["founder", "student"], cost: "Free", cadence: "Weekly check-ins", programme: "startup-group",
    status: "Rolling", steps: ["Submit your idea outline or pitch deck", "List the skills you are looking for", "Get matched and join a weekend showcase"], channel: "pitch" },
  { id: "blueprint-build", title: "Prototype a business model with Blueprint Syndicate", type: "learn", who: ["founder", "student"], cost: "Free", cadence: "Ongoing", programme: "blueprint",
    status: "Rolling", steps: ["Join the community", "Bring an idea or join someone else's", "Prototype and test it live with other builders"], channel: "community" },
  { id: "international-meet", title: "Attend a monthly InteractUp International meet", type: "connect", who: ["student", "professional"], cost: "Free", cadence: "Monthly", programme: "international",
    status: "Monthly", steps: ["Join the community", "Register for the month's global meet", "Speak, network and collaborate across time zones"], channel: "community" },
  { id: "connect-circle", title: "Make friends in a Connect Circle or city mixer", type: "connect", who: ["student", "professional"], cost: "Free", cadence: "Ongoing", programme: "connect-circle",
    status: "Rolling", steps: ["Join the community", "Say hello in your city or interest circle", "Request an invite to the next offline mixer"], channel: "community" },
  { id: "linkedin-review", title: "Get your LinkedIn profile and CV reviewed", type: "learn", who: ["student", "professional"], cost: "Free", cadence: "Ongoing", programme: "linkedin-branding",
    status: "Rolling", steps: ["Join the community", "Share your profile for a structured review", "Post about your wins and grow your reach"], channel: "community" },
  { id: "theatre-join", title: "Act, write and tell stories with the Theatre Group", type: "learn", who: ["student", "professional"], cost: "Free", cadence: "Ongoing", programme: "theatre",
    status: "Rolling", steps: ["Join the community", "Ask for the Theatre Group", "Rehearse, write and perform"], channel: "community" },
  { id: "campus-chapter", title: "Launch an official InteractUp College Chapter", type: "partner", who: ["college"], cost: "Talk to the team", cadence: "Ongoing", programme: null,
    status: "Open to colleges", steps: ["Contact the partnerships team", "Agree the chapter scope (competitions, R&D, live projects, internships)", "Launch on campus with the National Committees"], channel: "partnerships" },
  { id: "immersion", title: "Book a University Immersion Programme, New Delhi", type: "partner", who: ["college"], cost: "From ₹3,000 per student per day", cadence: "2 to 7 days, 20+ students", programme: null,
    status: "On request", steps: ["Estimate your cohort budget", "Request a tailored proposal", "Run a 2 to 7 day immersion in New Delhi"], channel: "partnerships" },
  { id: "corporate-project", title: "Commission a pan-India live project or field audit", type: "partner", who: ["company"], cost: "Talk to the team", cadence: "Per project", programme: "live-projects",
    status: "Open to brands", steps: ["Contact the partnerships team", "Scope the track: mystery, fixed-asset or stock audit, research or activation", "Trained student cohorts execute across cities"], channel: "partnerships" },
  { id: "branded-competition", title: "Run a branded competition or youth-awareness drive", type: "partner", who: ["company", "college"], cost: "Talk to the team", cadence: "Per campaign", programme: null,
    status: "Open to brands", steps: ["Contact the partnerships team", "Design the competition or campus campaign together", "Reach students across 45+ campuses"], channel: "partnerships" }
];

IU.opTypes = { learn: "Learn", compete: "Compete", work: "Work", volunteer: "Volunteer", connect: "Connect", partner: "Partner" };

/* Events. Dates are only those published by InteractUp; others are recurring or TBA. */
IU.events = [
  { id: "fluency-may", title: "Fluency Chapters: Mon/Wed slots open", when: "2026-05", label: "May 2026", kind: "past", tag: "Fluency",
    desc: "Mrs. Shweta Shukla opened the final slots for intensive impromptu-speaking coaching batches, capped at 4 people." },
  { id: "bangalore-mixer", title: "Connect Circle: Bangalore city mixer", when: "2026-05", label: "May 2026", kind: "past", tag: "Connect Circle",
    desc: "An offline mixer for students and professionals across streams: referrals, CV diagnostics and real friendships." },
  { id: "five-thousand", title: "Community crosses 5,000 active builders", when: "2026-05", label: "May 2026", kind: "past", tag: "Milestone",
    desc: "InteractUp announced 5,000 active members, 400+ business case outlines solved and 300+ students helped past stage anxiety. The site now reports 6,000+ members." },
  { id: "nexus", title: "InteractUp Nexus National Hackathon", when: "2026-11-26", end: "2026-12-31", label: "26 Nov to 31 Dec 2026", kind: "dated", tag: "Hackathon",
    desc: "A three-round national build challenge. Round 1, the website reimagination challenge, runs 28 Nov to 19 Dec 2026 (23:59 IST). Round 2 runs 21 to 31 Dec 2026." },
  { id: "nexus-r1", title: "Nexus Round 1 submissions close", when: "2026-12-19T23:59:00+05:30", label: "19 Dec 2026, 23:59 IST", kind: "dated", tag: "Deadline",
    desc: "Final date to submit the Round 1 document with live site, source code, walkthrough video and concept.", countdown: true },
  { id: "nexus-r2", title: "Nexus Round 2", when: "2026-12-21", end: "2026-12-31", label: "21 to 31 Dec 2026", kind: "dated", tag: "Hackathon",
    desc: "The Round 2 challenge will be disclosed after Round 1." },
  { id: "summit-dec", title: "International Youth Summit, December edition", when: "2026-12", label: "December (date to be announced)", kind: "tba", tag: "Summit",
    desc: "A post-immersion pathway with global themes, discussions and cross-university collaboration. Exact date: placeholder, to be confirmed by InteractUp." },
  { id: "global-monthly", title: "InteractUp International global meet", when: null, label: "Every month", kind: "recurring", tag: "Global",
    desc: "Online monthly meets with delegates across countries." },
  { id: "weekly-fluency", title: "Fluency batches and weekend debates", when: null, label: "Every week", kind: "recurring", tag: "Fluency",
    desc: "Free weekly fluency batches and weekend impromptu debates." },
  { id: "mind-nutrients-weekly", title: "Mind Nutrients peer-teaching circle", when: null, label: "Every week", kind: "recurring", tag: "Mind Nutrients",
    desc: "Groups of 6 to 7 members teach one modern topic each in 10 minutes. Invite-only." },
  { id: "immersion", title: "University Immersion Programme, New Delhi Edition", when: null, label: "On request, 2 to 7 days", kind: "recurring", tag: "Immersion",
    desc: "Live market challenges, mind games, workshops and a Delhi cultural circuit for partner campuses." },
  { id: "calendar-2027", title: "2027 event calendar", when: "2027", label: "2027", kind: "tba", tag: "Placeholder", placeholder: true,
    desc: "Placeholder: InteractUp's 2027 competitions, summits and city meetups would be published here from one shared events file." }
];

IU.stats = [
  { n: 6000, suffix: "+", label: "community members" },
  { n: 45, suffix: "+", label: "campuses and chapters" },
  { n: 13, suffix: "", label: "specialised ecosystems" },
  { n: 400, suffix: "+", label: "business case outlines solved" },
  { n: 300, suffix: "+", label: "students helped past stage anxiety" }
];

IU.topics = [
  "Should every college have a mandatory public-speaking credit?",
  "The best piece of advice you ignored, and why",
  "Explain your city to someone from another planet",
  "Is a gap year a risk or an investment?",
  "Pitch a product that helps people make friends",
  "The one app you would delete forever",
  "What would you teach in 10 minutes to a stranger?",
  "Are internships more useful than exams?",
  "Describe a small win from this week as if it were breaking news",
  "AI will make public speaking more important, not less. Agree?",
  "The most underrated skill for a first job",
  "Sell me the last thing you ate"
];

IU.faqs = [
  { q: "How can I practise public speaking for free?", a: "Start with the 30-second warm-up on this page, then join the free weekly fluency batches, weekend debates and InteractUp International meets through the official WhatsApp community. Everything for students is free." },
  { q: "Can students and professionals outside India join?", a: "Yes. Alongside 45+ campus chapters across India, InteractUp International runs online monthly global meets and open speaking cohorts across time zones." },
  { q: "How does InteractUp help with stage fear?", a: "Supportive peer-led Connect Circles plus progressive live speaking rounds (JAM, debate, mock press, storytelling and theatre), with feedback on pace and filler words, so hesitant speakers build presence step by step." },
  { q: "How can a university or company partner?", a: "Universities can launch an official College Chapter for competitions, skill research, internships and international delegations, or book a New Delhi immersion. Companies collaborate on national events, youth engagement, market research and pan-India live audits." },
  { q: "Does this website collect my data?", a: "No. This concept site has no trackers, no analytics and no back end. Forms only build a summary in your own browser tab; you choose whether to send it through an official InteractUp channel." }
];
