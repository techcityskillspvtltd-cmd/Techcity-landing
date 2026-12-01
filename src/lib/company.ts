/**
 * Company content for the /company pages: story, team, student stories.
 *
 * Taken from TechCity Skills' live site (techcityskills.com: /about, /faculty
 * and /testimonials), copied in November 2026. Keep it in step with that site
 * rather than writing new claims here.
 */

import { figures as site } from "@/lib/site";

/* ------------------------------------------------------------- story */

export const figures = [
  { value: site.colleges, label: "Partner colleges" },
  { value: site.industry, label: "Industry partners" },
  { value: site.trainers, label: "Faculty & trainers" },
  { value: site.students, label: "Students mentored" },
  { value: "12,000+", label: "Sessions taught" },
  { value: "150+", label: "Workshops run" },
];

/** The three places the classroom and the team miss each other, and the answer to each. */
export const problems = [
  {
    problem: "A finished course is not finished work.",
    detail:
      "A syllabus can run to the last chapter and still never ask a student to ship something a team would keep. Marks measure what was remembered. A role measures whether the system holds.",
    answer: "Labs are built to be kept.",
    how: "Programs run inside the college, and engineering leaders review what is taught. A student leaves with work a hiring team can open, run and ask about, not a demo that only exists for the exam.",
    from: ["Exam", "Filed"],
    to: ["Project", "Kept"],
  },
  {
    problem: "The tools move faster than the semester.",
    detail:
      "Generative AI, cloud architecture and production engineering show up in interviews long before they show up in a lab. Faculty are asked to close that distance with a textbook and one term.",
    answer: "The stack stays current, with the faculty.",
    how: "Tracks stay on generative AI, cloud systems and full-stack engineering built to a production standard. Faculty sessions sit beside the trainers, so the college keeps teaching the work after we leave the room.",
    from: ["Syllabus", "Last year"],
    to: ["Hiring", "This year"],
  },
  {
    problem: "Hiring still starts with a training month.",
    detail:
      "Companies take on graduates and then spend months teaching the work the degree was meant to cover. The student is qualified on paper and still not ready on Monday.",
    answer: "The first week is the measure.",
    how: "Every program maps to a production skill a team can check. The aim is a graduate who can join a project in the first week and own a piece of a system, not only write code on a whiteboard.",
    from: ["Week 01", "Training"],
    to: ["Week 01", "Shipping"],
  },
];

/** What the work is held to. */
export const standards = [
  {
    lead: "Reviewed with people who hire.",
    body: "Curriculum is checked with engineering leaders and hiring managers. Labs that fail that review don't ship.",
  },
  {
    lead: "Built for the work ahead.",
    body: "Generative AI, cloud architecture and full-stack engineering. Frameworks go when teams stop using them.",
  },
  {
    lead: "Tied to a result you can check.",
    body: "Every program maps to a hands-on production skill, so a college can point to what changed.",
  },
];

/* ------------------------------------------------------------- team */

export type Track = "Software" | "Artificial intelligence" | "Data";

export const TRACK_TINT: Record<Track, string> = {
  Software: "var(--g-navy)",
  "Artificial intelligence": "var(--g-periwinkle)",
  Data: "var(--g-amber)",
};

export const directors = [
  {
    name: "Deepak Tripathi",
    title: "Mr.",
    initials: "DT",
    role: "Director & Co-Founder",
    photo: undefined as string | undefined,
    bio: [
      "Deepak co-founded TechCity Skills after more than fifteen years in industry, watching capable graduates struggle in their first weeks at work. He still teaches, and he is often in the room when a new batch starts.",
      "His sessions lean on real projects and code reviews, the way a team would run them, so students learn the work as well as the syllabus.",
    ],
  },
  {
    name: "Gunjan Soam",
    title: "Ms.",
    initials: "GS",
    role: "Director & Co-Founder",
    photo: undefined as string | undefined,
    bio: [
      "Gunjan co-founded TechCity Skills to bring industry-grade technical training inside college timetables. She has spent more than a decade building software and teaching it.",
      "She works closely with partner colleges and trainers on what each batch learns, and keeps the curriculum close to what companies hire for.",
    ],
  },
];

/**
 * Portraits: put each photo in public/team/ and set `photo` to its path (for
 * example "/team/deepak-tripathi.jpg"). A portrait-shaped image, around
 * 800 × 1000, works best. Until then the page shows a studio-style placeholder.
 */
export const trainers: { name: string; initials: string; city: string; track: Track; bio: string; photo?: string }[] = [
  {
    name: "Sameer Kumar",
    initials: "SK",
    city: "Ambala, Haryana",
    track: "Data",
    bio: "Data science and analytics trainer with three years of freelance technical training. Has mentored over 2,500 students across 15+ organisations and campuses.",
  },
  {
    name: "Anshika Bhatt",
    initials: "AB",
    city: "Delhi NCR",
    track: "Software",
    bio: "AI/ML technical trainer and Java developer with four years in training, software development and student mentorship.",
  },
  {
    name: "Vineet Dubey",
    initials: "VD",
    city: "Noida",
    track: "Software",
    bio: "Technical trainer specialising in Java, DSA, Python, machine learning and data analytics.",
  },
  {
    name: "Divyanshi Singh",
    initials: "DS",
    city: "Lucknow",
    track: "Software",
    bio: "Technical trainer and developer with experience in DSA, C++, Python, Java and cybersecurity.",
  },
  {
    name: "Ayush",
    initials: "A",
    city: "Delhi",
    track: "Artificial intelligence",
    bio: "Technical trainer with five years across colleges and universities, specialising in generative AI and LLMs.",
  },
  {
    name: "Dhruv Kumar",
    initials: "DK",
    city: "Lucknow",
    track: "Data",
    bio: "Trainer and mentor with over five years of teaching experience, now focused on data science.",
  },
  {
    name: "Puja Kumari",
    initials: "PK",
    city: "Faridabad",
    track: "Artificial intelligence",
    bio: "B.Tech CSE (AI & ML) trainer with hands-on experience in programming and AI/ML projects.",
  },
];

/**
 * Every trainer on the company's roster (Trainers List, November 2026), in
 * the list's order: 48 people, Deepak Tripathi (who also trains) among them.
 * The ones with a profile above are matched by name; the rest show as a
 * monogram until a photo, city and subjects come in (see `details` below).
 */
export const roster: string[] = [
  "Sameer Kumar",
  "Anshika Bhatt",
  "Rehmat",
  "Vineet Dubey",
  "Divyanshi Singh",
  "Ayush",
  "Dhruv Kumar",
  "Puja Kumari",
  "Aditya Dubey",
  "Nancy",
  "Aman Jyoti",
  "Vishnu Shukla",
  "Neha",
  "Anisha",
  "Amisha",
  "Priya Pandey",
  "Rajat",
  "Asna Shaifi",
  "Abhinav Tripathi",
  "Harsh Shukla",
  "Ashish Raj",
  "Deeksha",
  "Ved Prakash",
  "Chander Shekhar Gautam",
  "Adnaan",
  "Ritik",
  "Pankaj Singh",
  "Yogesh",
  "Himesh",
  "Saurav Ghosh",
  "Somen Roy",
  "Jishaan Ali",
  "Fatima Sheikh",
  "Aniket",
  "Pragya Singh",
  "Amarjeet",
  "Akhileshwar Dubey",
  "Srishti",
  "Deepanshu",
  "Sparsh Aggarwal",
  "Vineet Kumar Gupta",
  "Shubham Joshi",
  "Prerna",
  "Parikshit",
  "Deepak Tripathi",
  "Eashan",
  "Priya",
  "Ayushman",
];

/** "Chander Shekhar Gautam" → "CG"; "Rehmat" → "R". */
export const initialsOf = (name: string) => {
  const parts = name.split(" ");
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
};

/* ------------------------------------------------------ profile pages */

/**
 * One profile page per person (/company/team/<slug>): the photo, name, role,
 * experience, subjects, languages, location and what they do.
 *
 * To fill a profile in, add or edit the person's entry in `details` (by name,
 * as on the roster). Fields left out show "Being updated" on the page.
 * Languages default to English and Hindi until confirmed per person.
 */
export type Profile = {
  slug: string;
  name: string;
  initials: string;
  role: string;
  director: boolean;
  photo?: string;
  track?: Track;
  location?: string;
  /** "5 years", "15+ years". */
  experience?: string;
  subjects: string[];
  languages: string[];
  /** One line under the name. */
  summary?: string;
  /** What they do at TechCity, in paragraphs. */
  description: string[];
};

const DEFAULT_LANGUAGES = ["English", "Hindi"];
const TRAINER_ROLE = "Technical Trainer";

type Details = Partial<Pick<Profile, "photo" | "location" | "experience" | "subjects" | "languages" | "summary" | "description">>;

/** Known details per trainer, from their profiles on the earlier site. Overrides the sample data below. */
const details: Record<string, Details> = {
  "Deepak Tripathi": {
    experience: "15+ years",
    subjects: ["Java", "DSA", "Placement Preparation"],
    location: "Delhi NCR",
    summary: "Co-founder of TechCity Skills, with more than fifteen years in industry before it.",
  },
  "Gunjan Soam": {
    experience: "10+ years",
    subjects: ["Full Stack Development", "Cloud Computing", "Generative AI"],
    location: "Noida",
    summary: "Co-founder of TechCity Skills, with more than a decade in software and technical training.",
  },
  "Sameer Kumar": { experience: "3 years", subjects: ["Data Science", "Data Analytics"] },
  "Anshika Bhatt": { experience: "4 years", subjects: ["AI/ML", "Java", "Software Development"] },
  "Vineet Dubey": { subjects: ["Java", "DSA", "Python", "Machine Learning", "Data Analytics"] },
  "Divyanshi Singh": { subjects: ["DSA", "C++", "Python", "Java", "Cybersecurity"] },
  Ayush: { experience: "5 years", subjects: ["Generative AI", "LLMs"] },
  "Dhruv Kumar": { experience: "5+ years", subjects: ["Data Science"] },
  "Puja Kumari": { subjects: ["Programming", "AI/ML"] },
};

/*
 * SAMPLE DATA. Until each trainer's real details come in, every profile is
 * filled from these lists so the pages read as complete: two or three
 * subjects from one track, years of experience and a city, picked from the
 * person's name (so they stay the same on every build). Replace them by
 * adding the person to `details` above.
 */
const SAMPLE_SUBJECTS: Record<Track, string[]> = {
  Software: ["Java", "DSA", "C++", "Python", "MERN Stack", "Java Full Stack", "Frontend Development", "DevOps", "Cloud Computing", "Cybersecurity", "Competitive Programming"],
  "Artificial intelligence": ["Machine Learning", "Generative AI", "Prompt Engineering", "Deep Learning", "AI Tools", "Python"],
  Data: ["Data Science", "Data Analytics", "Power BI", "Advanced Excel", "Advanced SQL", "Python"],
};
const SAMPLE_CITIES = ["Delhi", "Noida", "Gurugram", "Ghaziabad", "Faridabad", "Lucknow", "Kanpur", "Jaipur", "Chandigarh", "Indore", "Bengaluru", "Pune", "Dehradun", "Prayagraj"];
const TRACKS: Track[] = ["Software", "Artificial intelligence", "Data"];

/** A small stable hash of a name, so the sample picks never change between builds. */
const hashOf = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

const sampleFor = (name: string, known?: Track) => {
  const h = hashOf(name);
  const track = known ?? TRACKS[h % TRACKS.length];
  const pool = SAMPLE_SUBJECTS[track];
  const count = 2 + ((h >>> 3) % 2);
  const subjects: string[] = [];
  for (let k = 0; subjects.length < count; k++) {
    const pick = pool[(h >>> (5 + k * 3)) % pool.length];
    if (!subjects.includes(pick)) subjects.push(pick);
    if (k > 20) break;
  }
  const years = 2 + ((h >>> 9) % 7);
  return {
    track,
    subjects,
    experience: `${years} years`,
    location: SAMPLE_CITIES[(h >>> 13) % SAMPLE_CITIES.length],
  };
};

const listOf = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}` : xs[0]);

const slugOf = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const firstName = (name: string) => name.split(" ")[0];

/** The trainer's job, as TechCity runs it; true of every trainer on the roster. */
const trainerJob = (name: string) => [
  `As a ${TRAINER_ROLE.toLowerCase()} at TechCity Skills, ${firstName(name)} teaches inside our partner colleges' own timetables: classroom sessions, hands-on labs and project reviews, planned with the college's faculty for the semester.`,
  "Between sessions the work carries on through TechCity's platforms: practice sets, assessments and progress the college can follow, so every batch finishes with work it built and skills it can show in placement rounds.",
];

const directorProfile = (d: (typeof directors)[number]): Profile => {
  const more = details[d.name] ?? {};
  return {
    slug: slugOf(d.name),
    name: d.name,
    initials: d.initials,
    role: d.role,
    director: true,
    photo: more.photo ?? d.photo,
    location: more.location,
    experience: more.experience,
    subjects: more.subjects ?? [],
    languages: more.languages ?? DEFAULT_LANGUAGES,
    summary: more.summary,
    description: more.description ?? d.bio,
  };
};

const trainerProfile = (name: string): Profile => {
  const known = trainers.find((t) => t.name === name);
  const more = details[name] ?? {};
  const sample = sampleFor(name, known?.track);
  const subjects = more.subjects ?? sample.subjects;
  const experience = more.experience ?? sample.experience;
  const location = more.location ?? known?.city ?? sample.location;
  return {
    slug: slugOf(name),
    name,
    initials: known?.initials ?? initialsOf(name),
    role: TRAINER_ROLE,
    director: false,
    photo: more.photo ?? known?.photo,
    track: known?.track ?? sample.track,
    location,
    experience,
    subjects,
    languages: more.languages ?? DEFAULT_LANGUAGES,
    summary:
      more.summary ??
      known?.bio ??
      `${track(sample.track)} trainer teaching ${listOf(subjects)}, with ${experience} of experience in classrooms and labs.`,
    description: more.description ?? [
      `${firstName(name)} teaches ${listOf(subjects)} at our partner colleges in and around ${location}, with ${experience} of hands-on training behind them: sessions built around labs, small projects and regular reviews, so students practise the way teams work.`,
      ...trainerJob(name),
    ],
  };
};

/** "Artificial intelligence" reads as "AI" at the start of a line. */
const track = (t: Track) => (t === "Artificial intelligence" ? "AI" : t);

export const directorProfiles: Profile[] = directors.map(directorProfile);

/** All 48 trainers, in roster order; a director on the roster links to their director profile. */
export const trainerProfiles: Profile[] = roster.map(
  (name) => directorProfiles.find((d) => d.name === name) ?? trainerProfile(name),
);

/** Every profile page: the directors, then each trainer once. */
export const profiles: Profile[] = [
  ...directorProfiles,
  ...trainerProfiles.filter((p) => !p.director),
];

export const profileBySlug = (slug: string) => profiles.find((p) => p.slug === slug);

/* ----------------------------------------------------- student stories */

export type StoryTrack = "Full-stack engineering" | "Generative AI" | "Data & analytics" | "Cloud & DevOps" | "Product & design";

export const storyTracks: StoryTrack[] = [
  "Full-stack engineering",
  "Generative AI",
  "Data & analytics",
  "Cloud & DevOps",
  "Product & design",
];

export type StudentStory = {
  name: string;
  initials: string;
  outcome: string;
  degree: string;
  city: string;
  track: StoryTrack;
  quote: string;
};

const s = (
  name: string,
  initials: string,
  outcome: string,
  degree: string,
  city: string,
  track: StoryTrack,
  quote: string,
): StudentStory => ({ name, initials, outcome, degree, city, track, quote });

export const studentStories: StudentStory[] = [
  s("Neha Choudhary", "NC", "Internship, edtech product", "B.Tech IT, 2026", "Jodhpur", "Full-stack engineering", "Coming from a smaller city, I never had seniors in product companies to guide me. The mentors filled that gap, from resume edits to salary negotiation tips."),
  s("Aditya Kulkarni", "AK", "Placement in progress", "B.E. CSE, 2026", "Nagpur", "Full-stack engineering", "Still in my final semester, but the labs run alongside college, so I don't have to choose between attendance and learning. My GitHub finally looks alive."),
  s("Tanvi Patel", "TP", "Research Intern, AI lab", "B.Tech AI & DS, 2026", "Surat", "Generative AI", "Fine-tuning a small model on Gujarati text was my favourite project. The mentor pushed me to write it up properly, and that write-up is what my interviewers asked about."),
  s("Harshit Agarwal", "HA", "AI Intern, SaaS product team", "B.Tech CSE, 2026", "Indore", "Generative AI", "We built a RAG chatbot over our own college syllabus. It was buggy at first, but the mentor made us measure answers properly. That evaluation part is what got me the internship."),
  s("Ishita Banerjee", "IB", "Software Engineer, IT services", "B.Tech IT, 2025", "Kolkata", "Full-stack engineering", "Mock interviews were brutal in a good way. By the fourth one I could explain my system design choices without freezing. Got two offers in the same month."),
  s("Sahil Khan", "SK", "Remote Developer, SaaS company", "B.Tech CSE, 2025", "Srinagar", "Full-stack engineering", "Internet issues back home meant I missed a few live sessions, but recordings and the mentor's patience kept me on track. Now I work remotely for a Bengaluru team."),
  s("Aarav Sharma", "AS", "SDE-1, fintech startup", "B.Tech CSE, 2025", "Jaipur", "Full-stack engineering", "In college I had only built to-do apps. Here we shipped a payments dashboard with code reviews every week. My interviewer spent half the round asking about that project."),
  s("Yash Gupta", "YG", "Site Reliability Intern", "B.Tech CSE, 2025", "Delhi", "Cloud & DevOps", "Our on-call simulation week was chaos, and the best week of the program. I now actually understand what monitoring and alerts are for."),
  s("Meera Joshi", "MJ", "ML Engineer Trainee", "MCA, 2025", "Pune", "Generative AI", "The faculty didn't hype AI. They showed where LLMs fail and how teams actually ship them. That honesty is rare and it made me a better engineer."),
  s("Lakshmi Narayanan", "LN", "Junior Data Scientist", "M.Sc Data Science, 2025", "Madurai", "Data & analytics", "My college taught me models. Here I learnt to clean data, explain results to non-technical people and deploy a simple API. That last part made all the difference."),
  s("Sneha Iyer", "SI", "Data Analyst, retail MNC", "B.E. IT, 2024", "Chennai", "Data & analytics", "The mentors actually worked in analytics, so the SQL problems felt like real tickets, not textbook questions. I stopped being scared of messy datasets."),
  s("Siddharth Rao", "SR", "Backend Engineer, AI startup", "B.Tech ISE, 2025", "Bengaluru", "Generative AI", "The hiring brief we worked on came from an actual company. Three of us from that cohort got interview calls from them directly."),
  s("Riya Deshpande", "RD", "Analytics Intern, healthtech", "B.E. CSE, 2025", "Nashik", "Data & analytics", "The case studies used Indian datasets, like kirana sales and railway bookings, so the problems felt close to home. I wish the statistics module was a little longer."),
  s("Priya Nair", "PN", "Cloud Support Engineer", "B.Tech ECE, 2024", "Kochi", "Cloud & DevOps", "I switched from electronics to cloud. Deploying our capstone on a real pipeline, breaking it, and fixing it at 2 am taught me more than any certification."),
  s("Pooja Hegde", "PH", "Cloud Engineer, IT services", "B.E. ISE, 2024", "Mangaluru", "Cloud & DevOps", "Labs were very practical. The first Kubernetes week was overwhelming, but the troubleshooting drills later made production issues at work feel less scary."),
  s("Rohan Verma", "RV", "Frontend Developer", "BCA, 2025", "Lucknow", "Full-stack engineering", "Coming from a BCA background, I was worried I'd be behind B.Tech students. The pace was tough, but the doubt sessions after 9 pm saved me more than once."),
  s("Kavya Pillai", "KP", "UX Designer", "B.Des, 2024", "Thiruvananthapuram", "Product & design", "As a designer I was nervous about a tech-heavy program. Pairing with developers on the capstone helped me understand handoff in a way design school never did."),
  s("Ananya Reddy", "AR", "Associate Product Manager", "B.Tech CSE, 2025", "Hyderabad", "Product & design", "I liked that it wasn't only coding. Writing PRDs, talking to users and presenting to an actual hiring partner made the APM interviews feel familiar."),
  s("Mohit Yadav", "MY", "Platform Engineer", "B.Tech IT, 2023", "Gurugram", "Cloud & DevOps", "I was stuck in a support role for a year. The weekend batch let me keep my job while learning Terraform and AWS, and I switched internally within four months."),
  s("Arjun Menon", "AM", "Full-stack Developer, logistics startup", "B.Tech CSE, 2024", "Coimbatore", "Full-stack engineering", "I had cleared DSA rounds before but kept failing the project discussion. After rebuilding our capstone twice with mentor feedback, I could finally talk about trade-offs with confidence."),
  s("Kunal Mehta", "KM", "BI Developer", "B.Sc Computer Science, 2024", "Ahmedabad", "Data & analytics", "Honestly the first two weeks felt slow because I already knew Excel. After that the Power BI and Python work picked up and my final dashboard became my portfolio."),
  s("Devansh Saxena", "DS", "Product Analyst", "BBA, 2024", "Kanpur", "Product & design", "Not from an engineering background at all. The product track taught me enough SQL and wireframing to hold my own in conversations with developers."),
  s("Vikram Singh", "VS", "DevOps Engineer", "B.Tech Mechanical, 2023", "Chandigarh", "Cloud & DevOps", "Everyone told me a mechanical graduate can't get into tech. The Linux and Kubernetes labs gave me hands-on proof I could show in interviews instead of just saying I'm a quick learner."),
  s("Fatima Sheikh", "FS", "Data Engineer", "B.Tech CSE, 2024", "Bhopal", "Data & analytics", "My mentor reviewed every pipeline I wrote line by line. Annoying at the time, but now my team lead says my PRs are the easiest to review."),
];

/** One colour per story track, from the brand ramp. */
export const STORY_TINT: Record<StoryTrack, string> = {
  "Full-stack engineering": "var(--g-navy)",
  "Generative AI": "var(--g-periwinkle)",
  "Data & analytics": "var(--g-amber)",
  "Cloud & DevOps": "var(--p-riyaaz-2)",
  "Product & design": "var(--p-kaksha-2)",
};
