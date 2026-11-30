/**
 * The headline figures, in one place. The About section, every page's stats
 * row, the meta description and the share (OG) image all read from here, so
 * changing a number here changes it everywhere, the share image included.
 */
export const figures = {
  colleges: "30+",
  industry: "15+",
  trainers: "100+",
  students: "15K+",
  /** The same student figure written out, for sentences. */
  studentsFull: "15,000+",
  /** Subjects taught on campus. */
  subjects: "35+",
} as const;

export const site = {
  name: "TechCity Skills",
  legalName: "TechCity Skills Pvt. Ltd.",
  url: "https://techcityskills.com",
  /** Short line for the browser tab title (keep the full title under ~70 characters). */
  tagline: "Industry-aligned skilling that gets students hired",
  /** The home page hero line, used as the heading on the share (OG) image. */
  headline: "Industry-aligned skilling that makes students stand out, get hired and grow.",
  description: `Programs, trainers and platforms that take college students from classroom to career, built with ${figures.industry} industry partners across ${figures.colleges} partner colleges.`,
  longDescription:
    `TechCity Skills runs inside colleges, with their faculty, so students stand out, get hired and grow. Programs from classroom to career, on-campus trainers, faculty development, placement preparation and five learning platforms, built with ${figures.industry} industry partners and ${figures.trainers} faculty and trainers across ${figures.colleges} partner colleges, with ${figures.students} students mentored.`,
  email: "techcityskillspvt.ltd@gmail.com",
  phone: "+91 96506 57821",
  phoneE164: "+919650657821",
  logo: "/techcity-logo-bold.png",
  themeColor: "#FFFFFF",
  areaServed: [
    "Delhi NCR",
    "Uttar Pradesh",
    "Haryana",
    "Punjab",
    "Rajasthan",
    "Uttarakhand",
    "Madhya Pradesh",
    "Maharashtra",
    "Karnataka",
    "Bihar",
  ],
  products: [
    { name: "Setu", description: "Learning management for colleges", url: "https://setu.techcityskills.com" },
    { name: "Marg", description: "Learning paths and roadmaps", url: "https://marg.techcityskills.com" },
    { name: "Kaksha", description: "Cohort-based video courses", url: "https://kaksha.techcityskills.com" },
    { name: "Riyaaz", description: "Daily coding practice", url: "https://riyaaz.techcityskills.com" },
    { name: "Spardha", description: "Tests, assessments and campus contests", url: "https://spardha.techcityskills.com" },
  ],
  founders: ["Deepak Tripathi", "Gunjan Soam"],
  keywords: [
    "TechCity Skills",
    "university skilling",
    "college training partner",
    "industry-aligned curriculum",
    "campus placement preparation",
    "faculty development program",
    "on-campus trainers",
    "AI/ML training for colleges",
    "full-stack training",
    "cloud and DevOps training",
    "cybersecurity training",
    "data analytics training",
    "college LMS and ERP",
    "EdTech India",
    "Delhi NCR",
  ],
} as const;

/** Where students create their TechCity account (on Setu). */
export const signupUrl = "https://setu.techcityskills.com/signup";

/** Off-site links (http/https) open in a new tab. */
export const linkTarget = (href: string) =>
  /^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
