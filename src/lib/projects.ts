export type ProjectStatus = "ongoing" | "completed" | "upcoming";

/** One course inside a campus program. */
export type Course = {
  name: string;
  /** How long it ran, as the company records it ("2 months", "20 days"). */
  length?: string;
  /** A one-off workshop rather than a running course. */
  workshop?: boolean;
  /** A faculty development program (for the college's teachers). */
  fdp?: boolean;
};

export type Project = {
  title: string;
  /** The partner college, exactly as named in lib/partners. */
  college: string;
  /** Campus city; left out when it isn't confirmed yet. */
  city?: string;
  /** [lat, lon] of the campus city (the globe skips projects without one). */
  at?: [number, number];
  /** Course names, short, for chips and the globe. */
  tracks: string[];
  courses: Course[];
  /** Overall length of the engagement, when the record gives one. */
  length?: string;
  /** Calendar dates, when known ("Aug–Dec 2025"). */
  dates?: string;
  /** First month, as YYYY-MM, when known (News). */
  start?: string;
  status: ProjectStatus;
};

/*
 * Every campus program, from the company's project record (About TechCity,
 * November 2026): what was taught at each college and for how long. Dates are
 * kept only where the earlier site recorded them for the same college and the
 * same run; the rest are undated until the company confirms them.
 */

const CITY: Record<string, [number, number]> = {
  Faridabad: [28.41, 77.32],
  Ambala: [30.38, 76.78],
  Gurugram: [28.46, 77.03],
  Banda: [25.48, 80.33],
  Ghaziabad: [28.67, 77.45],
  Lucknow: [26.85, 80.95],
  Phagwara: [31.22, 75.77],
  Rajpura: [30.48, 76.59],
  Mohali: [30.7, 76.72],
  Prayagraj: [25.44, 81.85],
  Bengaluru: [12.97, 77.59],
  "Greater Noida": [28.47, 77.5],
  Indore: [22.72, 75.86],
  Pune: [18.52, 73.86],
  Pilani: [28.37, 75.6],
  Jaipur: [26.91, 75.79],
  Dehradun: [30.32, 78.03],
  Kanpur: [26.45, 80.33],
  Noida: [28.54, 77.39],
  Chandigarh: [30.73, 76.78],
  Hyderabad: [17.39, 78.49],
  Bhopal: [23.26, 77.41],
  Meerut: [28.98, 77.71],
  Ayodhya: [26.8, 82.2],
  Tumakuru: [13.34, 77.1],
  Sahibabad: [28.68, 77.36],
};

const c = (name: string, length?: string): Course => ({ name, length });
const ws = (name: string): Course => ({ name, workshop: true });

const p = (
  status: ProjectStatus,
  title: string,
  college: string,
  city: string | undefined,
  courses: Course[],
  more: { length?: string; dates?: string; start?: string; tracks?: string[] } = {},
): Project => ({
  title,
  college,
  city,
  at: city ? CITY[city] : undefined,
  tracks: more.tracks ?? courses.map((x) => x.name),
  courses,
  length: more.length,
  dates: more.dates,
  start: more.start,
  status,
});

export const projects: Project[] = [
  /* ------------------------------------------------------------ ongoing */
  p(
    "ongoing",
    "Aptitude, Java DSA, MERN, and AI/ML",
    "Echelon Institute of Technology",
    "Faridabad",
    [c("Aptitude"), c("Java DSA"), c("MERN"), c("AI/ML")],
    { dates: "Aug–Dec 2026", start: "2026-08" },
  ),
  p("ongoing", "A new term with LPU", "Lovely Professional University", "Phagwara", []),
  p("ongoing", "A new term with Chitkara", "Chitkara University", "Rajpura", []),
  p("ongoing", "A new term with VSICS", "Viren Swarup Institute of Computer Studies", "Kanpur", []),
  p("ongoing", "A first program with Lajpat Rai College", "Lajpat Rai College", "Sahibabad", []),

  /* ----------------------------------------------------------- upcoming */
  p(
    "upcoming",
    "Python Full Stack and SCADA",
    "St. Andrews Institute of Technology and Management",
    "Gurugram",
    [c("Python Full Stack"), c("SCADA")],
    { dates: "Jan–May 2027", start: "2027-01" },
  ),
  // New campuses for next term. PLACEHOLDER: the colleges and subjects below
  // stand in until the company confirms them; replace each college name and
  // course list as the agreements are signed.
  ...(
    [
      ["Noida", ["Generative AI", "MERN Stack"]],
      ["Chandigarh", ["Data Science", "Power BI"]],
      ["Hyderabad", ["Cloud and DevOps", "Java Full Stack"]],
      ["Kanpur", ["Python DSA", "Prompt Engineering"]],
      ["Banda", ["Java DSA", "AI Tools"]],
      ["Bhopal", ["Cybersecurity", "Advanced Excel"]],
      ["Meerut", ["Frontend Development", "Aptitude"]],
      ["Ghaziabad", ["MERN Stack", "Machine Learning"]],
      ["Faridabad", ["Data Analytics", "Advanced SQL"]],
      ["Jaipur", ["Cloud Computing using AWS", "Python"]],
      ["Ayodhya", ["Digital Literacy", "Soft Skills"]],
    ] as const
  ).map(([city, courses]) =>
    p("upcoming", `${courses[0]} and ${courses[1]} in ${city}`, "New partner campus", city, courses.map((n) => c(n)), {
      length: "Next term",
    }),
  ),

  /* ---------------------------------------------------------- completed */
  p(
    "completed",
    "Ten courses in one term, from Java to digital marketing",
    "Echelon Institute of Technology",
    "Faridabad",
    [
      c("OOP with Java"),
      c("Operating Systems using Linux"),
      c("Computer Organisation and Architecture"),
      c("Digital Literacy"),
      c("Digital Marketing"),
      ws("Quantitative Aptitude"),
      c("DSA using C++/Java"),
      c("Soft Skills"),
      c("Advanced Excel"),
      c("Java Programming"),
    ],
    { length: "3 months", dates: "Jan–Apr 2026", start: "2026-01" },
  ),
  p(
    "completed",
    "DSA, DevOps, cloud and Python Full Stack",
    "Lovely Professional University",
    "Phagwara",
    [c("DSA using C++"), c("DevOps"), c("Cloud Computing"), c("Python Full Stack"), c("Advanced Excel")],
    { length: "3 months" },
  ),
  p(
    "completed",
    "Machine learning with Python, and Java DSA",
    "Chitkara University",
    "Rajpura",
    [c("Machine Learning using Python"), c("DSA using Java")],
    { length: "2 months" },
  ),
  p(
    "completed",
    "Data analytics, Power BI, and five short courses",
    "St. Andrews Institute of Technology and Management",
    "Gurugram",
    [
      c("Data Analytics and Machine Learning", "3 months"),
      c("Power BI", "3 months"),
      c("Prompt Engineering", "1 month"),
      c("MS Office and AI Tools", "20 days"),
      c("Digital Marketing", "20 days"),
      c("Advanced Excel", "20 days"),
      c("DSA using C++", "15 days"),
    ],
    { dates: "Aug–Dec 2025", start: "2025-08" },
  ),
  p(
    "completed",
    "Java DSA, prompt engineering, data science and AI",
    "KCNIT Group of Institutions",
    "Banda",
    [
      c("Java DSA", "2 months"),
      c("AI, Data Warehousing and Data Mining", "1 month"),
      c("Data Science with ML", "20 days"),
      c("Prompt Engineering", "2 weeks"),
    ],
    { dates: "Jan–Jun 2026", start: "2026-01" },
  ),
  p(
    "completed",
    "Python for software engineering, SQL, AI tools and DevOps",
    "School of Management Sciences",
    "Lucknow",
    [
      c("Python for Software Engineering"),
      c("Programming Mindset"),
      c("Data Structures using Python"),
      c("Advanced SQL"),
      c("AI Tools"),
      c("DevOps"),
    ],
    { length: "3 months", dates: "Aug–Dec 2025", start: "2025-08" },
  ),
  p(
    "completed",
    "MERN, Java Full Stack, and four workshops",
    "Inmantec Institutions",
    "Ghaziabad",
    [
      c("MERN Stack", "1 month"),
      c("Java Full Stack", "1 month"),
      ws("Cloud Computing"),
      ws("AI Tools"),
      ws("Cybersecurity"),
      ws("DSA with C"),
    ],
    { dates: "Aug 2025–May 2026", start: "2025-08" },
  ),
  p(
    "completed",
    "Cloud on AWS, data analytics and data science",
    "Viren Swarup Institute of Computer Studies",
    "Kanpur",
    [c("Cloud Computing using AWS"), c("Data Analytics"), c("Data Science")],
    { length: "2 months" },
  ),
  p(
    "completed",
    "Excel, Power BI, frontend and prompt engineering",
    "I.T.S Mohan Nagar",
    "Ghaziabad",
    [c("Advanced Excel"), c("Power BI"), c("Frontend Development"), c("Prompt Engineering")],
    { length: "3 months" },
  ),
  p(
    "completed",
    "Data structures in C, and Java Full Stack",
    "KCC Institute of Technology and Management",
    "Greater Noida",
    [c("Data Structures using C", "3 months"), c("Full Stack using Java", "3 months")],
  ),
  p("completed", "A data science term", "Manav Rachna University", "Faridabad", [c("Data Science", "3 months")]),
  p("completed", "MERN Stack and machine learning", "BBS Group of Institutions", "Prayagraj", [c("MERN Stack"), c("Machine Learning")], {
    length: "30 days",
  }),
  p("completed", "Java and Python DSA", "Shri Vaishnav Vidyapeeth Vishwavidyalaya", "Indore", [c("Java DSA", "2 months"), c("Python DSA", "2 months")]),
  p("completed", "Machine learning", "Maharishi Markandeshwar University", "Ambala", [c("Machine Learning")], { length: "1 month" }),
  p("completed", "Advanced DSA in C++", "Siddaganga Institute of Technology", "Tumakuru", [c("Advanced DSA using C++", "40 days")]),
  p("completed", "Java DSA at IILM", "IILM University", "Greater Noida", [c("Java DSA", "1 month")]),
  p("completed", "Java DSA at MIT-WPU", "MIT World Peace University", "Pune", [c("Java DSA", "1 month")]),
  p("completed", "Object-oriented programming in C++", "Birla Institute of Technology and Science, Pilani", "Pilani", [c("OOP using C++", "1 month")]),
  p(
    "completed",
    "Frontend development and competitive programming",
    "Poornima College of Engineering",
    "Jaipur",
    [c("Frontend Development", "1 week"), c("Competitive Programming", "1 week")],
  ),
  p(
    "completed",
    "Mentorship for gaming, cloud and IoT students",
    "UPES",
    "Dehradun",
    [c("Mentorship: Graphics and Gaming"), c("Mentorship: Cloud Computing and IoT")],
    { length: "2 weeks" },
  ),
  p("completed", "Core Python", "KIET University", "Ghaziabad", [c("Core Python", "2 weeks")]),
  p("completed", "A data science with machine learning workshop", "Adhunik Group of Institutions", "Ghaziabad", [ws("Data Science using Machine Learning")]),
  p("completed", "A soft skills workshop", "Chandigarh University", "Mohali", [ws("Soft Skills")]),
  p("completed", "A cybersecurity workshop", "Institute of Productivity and Management", undefined, [ws("Cybersecurity")]),
  p("completed", "A digital marketing workshop", "Christ University", "Bengaluru", [ws("Digital Marketing")]),
  p("completed", "A faculty development program on smart learning", "Allenhouse Group of Institutions", "Kanpur", [{ name: "Smart Learning", fdp: true }]),
];

/** Tab order, labels and marker colours (brand tokens: amber, navy, periwinkle). */
export const projectStatuses: { id: ProjectStatus; label: string; color: string }[] = [
  { id: "ongoing", label: "Ongoing", color: "#F59E0B" },
  { id: "completed", label: "Completed", color: "#1C257D" },
  { id: "upcoming", label: "Upcoming", color: "#6B7BE6" },
];

/** "3 months", "Aug–Dec 2025", or the longest course, for the line under a card. */
export const whenOf = (p: Project) =>
  p.dates ?? p.length ?? (p.courses.length === 1 ? (p.courses[0].workshop ? "Workshop" : p.courses[0].fdp ? "Faculty program" : p.courses[0].length) : undefined);

/** Every distinct course taught, counted across all programs. */
export const courseCount = () => new Set(projects.flatMap((x) => x.courses.map((k) => k.name.toLowerCase()))).size;
