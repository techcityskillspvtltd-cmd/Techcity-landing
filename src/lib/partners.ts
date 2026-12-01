/**
 * Partner colleges and industry partners: the home page's Partners section and
 * the /partners/colleges and /partners/industries pages.
 *
 * College logos are the pre-trimmed copies in public/logos/ticker;
 * industry logos are in public/partners (froyo-mark.png is the Froyo mark
 * cropped from its white-on-dark wordmark so it reads on a white tile).
 *
 * `founded` and `fact` come from public sources (the institutions' own sites,
 * government compendiums and well-sourced directories), checked in November
 * 2026. Where sources disagreed on a year it is left out rather than guessed.
 * Accreditation grades and rankings are left out on purpose: they expire and
 * sources often conflict.
 *
 * The partner list itself follows the company's record (About TechCity,
 * November 2026). A partner without a logo file yet (`src` left out) shows its
 * `short` name on a tile instead (components/partner-mark); drop the logo in
 * public/logos/ticker or public/partners and set `src` when it arrives.
 */

export type Kind = { label: string; color: string };

export const KIND = {
  university: { label: "University", color: "#1C257D" },
  institute: { label: "Institute", color: "#6B7BE6" },
  technology: { label: "Technology", color: "#F59E0B" },
  training: { label: "Training", color: "#3B47C4" },
} satisfies Record<string, Kind>;

export type Partner = {
  name: string;
  /** Logo file; until there is one, the tile shows `short`. */
  src?: string;
  /** Short name for the logo tile and tight spots ("BITS Pilani"). */
  short?: string;
  /** City and state for colleges; what they do for industry partners. */
  detail: string;
  kind: Kind;
  /** Year founded, when public sources agree. */
  founded?: number;
  /** One short, sourced line about the partner. */
  fact?: string;
};

/** City and state are left out where the company hasn't confirmed the campus yet. */
export type College = Partner & { city?: string; state?: State };
export type State =
  | "Uttar Pradesh"
  | "Haryana"
  | "Punjab"
  | "Rajasthan"
  | "Karnataka"
  | "Uttarakhand"
  | "Madhya Pradesh"
  | "Maharashtra"
  | "Bihar";

const college = (
  name: string,
  src: string | undefined,
  city: string | undefined,
  state: State | undefined,
  kind: Kind,
  founded: number | undefined,
  fact: string | undefined,
  short?: string,
): College => ({
  name,
  src,
  short,
  city,
  state,
  detail: city && state ? `${city}, ${state}` : "Campus to be confirmed",
  kind,
  founded,
  fact,
});

export const colleges: College[] = [
  college(
    "Ajay Kumar Garg Engineering College",
    "/logos/ticker/akgec.webp",
    "Ghaziabad",
    "Uttar Pradesh",
    KIND.institute,
    1998,
    "AICTE-approved engineering college affiliated to AKTU, Lucknow.",
  ),
  college(
    "KIET University",
    "/logos/ticker/kiet.webp",
    "Ghaziabad",
    "Uttar Pradesh",
    KIND.university,
    1998,
    "Set up by the Krishna Charitable Society, with a first intake of 180 students.",
  ),
  college(
    "Echelon Institute of Technology",
    "/logos/ticker/echelon.webp",
    "Faridabad",
    "Haryana",
    KIND.institute,
    2007,
    "Began as an electronics and communication engineering department.",
  ),
  college(
    "Chitkara University",
    "/logos/ticker/chitkara.webp",
    "Rajpura",
    "Punjab",
    KIND.university,
    2010,
    "A university since 2010; its engineering institute dates to 2002.",
  ),
  college(
    "Inmantec Institutions",
    "/logos/ticker/inmantec.webp",
    "Ghaziabad",
    "Uttar Pradesh",
    KIND.institute,
    1995,
    "Management, computer applications, law, education and pharmacy.",
  ),
  college(
    "KCNIT Group of Institutions",
    "/logos/ticker/kcnit.webp",
    "Banda",
    "Uttar Pradesh",
    KIND.institute,
    2002,
    "Founded under the Banda Education Centre; B.Tech, MBA, BCA and polytechnic.",
  ),
  college(
    "St. Andrews Institute of Technology and Management",
    "/logos/ticker/st-andrews.webp",
    "Gurugram",
    "Haryana",
    KIND.institute,
    undefined,
    "AICTE-approved and affiliated to Maharshi Dayanand University, Rohtak.",
  ),
  college(
    "Chandigarh University",
    "/logos/ticker/chandigarh.webp",
    "Mohali",
    "Punjab",
    KIND.university,
    2012,
    "Established under the Chandigarh University Act, 2012.",
  ),
  college(
    "Shobhit University",
    "/logos/ticker/shobhit.webp",
    "Meerut",
    "Uttar Pradesh",
    KIND.university,
    2006,
    "Deemed to be a university since 2006; its founding society dates to 1989.",
  ),
  college(
    "Jai Prakash Vishwavidyalaya",
    "/logos/ticker/jpu-chapra.webp",
    "Chapra",
    "Bihar",
    KIND.university,
    1990,
    "State university named after Loknayak Jai Prakash Narayan.",
  ),
  college(
    "Adhunik Group of Institutions",
    "/logos/ticker/adhunik.webp",
    "Ghaziabad",
    "Uttar Pradesh",
    KIND.institute,
    2005,
    "Affiliated to AKTU, Lucknow, and CCS University, Meerut.",
  ),
  college(
    "School of Management Sciences",
    "/logos/ticker/sms-lucknow.webp",
    "Lucknow",
    "Uttar Pradesh",
    KIND.institute,
    undefined,
    "The Lucknow campus of the School of Management Sciences, Varanasi.",
  ),
  college(
    "Lovely Professional University",
    "/logos/ticker/lpu.webp",
    "Phagwara",
    "Punjab",
    KIND.university,
    2005,
    "Established by an act of the Punjab legislature; teaching began in 2006.",
  ),
  college(
    "Birla Institute of Technology and Science, Pilani",
    "/logos/ticker/bits-pilani.webp",
    "Pilani",
    "Rajasthan",
    KIND.university,
    1964,
    "Deemed university with campuses in Pilani, Goa, Hyderabad and Dubai.",
    "BITS Pilani",
  ),
  college(
    "UPES",
    "/logos/ticker/upes.svg",
    "Dehradun",
    "Uttarakhand",
    KIND.university,
    2003,
    "University of Petroleum and Energy Studies, a private university in Dehradun.",
    "UPES",
  ),
  college(
    "Christ University",
    "/logos/ticker/christ.webp",
    "Bengaluru",
    "Karnataka",
    KIND.university,
    1969,
    "Deemed to be university; it began as Christ College in 1969.",
    "Christ",
  ),
  college(
    "Manav Rachna University",
    "/logos/ticker/manav-rachna.webp",
    "Faridabad",
    "Haryana",
    KIND.university,
    undefined,
    "Private university, part of the Manav Rachna group of institutions.",
    "Manav Rachna",
  ),
  college(
    "Maharishi Markandeshwar University",
    "/logos/ticker/mmu.webp",
    "Ambala",
    "Haryana",
    KIND.university,
    undefined,
    "Deemed to be university at Mullana, Ambala.",
    "MMU",
  ),
  college(
    "Poornima College of Engineering",
    "/logos/ticker/poornima.webp",
    "Jaipur",
    "Rajasthan",
    KIND.institute,
    undefined,
    "Engineering college in Jaipur, part of the Poornima group.",
    "Poornima",
  ),
  college(
    "Shri Vaishnav Vidyapeeth Vishwavidyalaya",
    "/logos/ticker/svvv.webp",
    "Indore",
    "Madhya Pradesh",
    KIND.university,
    undefined,
    "Private state university in Indore.",
    "SVVV",
  ),
  college(
    "MIT World Peace University",
    "/logos/ticker/mit-wpu.webp",
    "Pune",
    "Maharashtra",
    KIND.university,
    undefined,
    "Private university in Pune, part of the MIT group founded in 1983.",
    "MIT-WPU",
  ),
  college("IILM University", "/logos/ticker/iilm.webp", "Greater Noida", "Uttar Pradesh", KIND.university, undefined, undefined, "IILM"),
  college("KCC Institute of Technology and Management", "/logos/ticker/kcc.webp", "Greater Noida", "Uttar Pradesh", KIND.institute, undefined, undefined, "KCC"),
  college("I.T.S Mohan Nagar", "/logos/ticker/its.webp", "Ghaziabad", "Uttar Pradesh", KIND.institute, 1995, undefined, "ITS"),
  college("Viren Swarup Institute of Computer Studies", "/logos/ticker/vsics.webp", "Kanpur", "Uttar Pradesh", KIND.institute, 1998, undefined, "VSICS"),
  college(
    "Allenhouse Group of Institutions",
    "/logos/ticker/allenhouse.webp",
    "Kanpur",
    "Uttar Pradesh",
    KIND.institute,
    undefined,
    "B.Tech, MCA, MBA, BBA and BCA at its Rooma campus in Kanpur.",
    "Allenhouse",
  ),
  college("Axis Colleges", "/logos/ticker/axis.webp", "Kanpur", "Uttar Pradesh", KIND.institute, undefined, undefined, "Axis"),
  college("BBS Group of Institutions", "/logos/ticker/bbs.webp", "Prayagraj", "Uttar Pradesh", KIND.institute, undefined, undefined, "BBS"),
  college(
    "Siddaganga Institute of Technology",
    "/logos/ticker/siddaganga.webp",
    "Tumakuru",
    "Karnataka",
    KIND.institute,
    undefined,
    "Engineering institute in Tumakuru, Karnataka.",
    "SIT Tumakuru",
  ),
  college("Institute of Productivity and Management", "/logos/ticker/ipm.webp", undefined, undefined, KIND.institute, 1977, undefined, "IPM"),
  college("Lajpat Rai College", "/logos/ticker/lajpat-rai.webp", "Sahibabad", "Uttar Pradesh", KIND.institute, 1967, undefined, "Lajpat Rai"),
];

/** States with a partner campus, most campuses first. */
export const states: State[] = (() => {
  const n = new Map<State, number>();
  colleges.forEach((c) => c.state && n.set(c.state, (n.get(c.state) ?? 0) + 1));
  return [...n.entries()].sort((a, b) => b[1] - a[1]).map(([s]) => s);
})();

export type Industry = Partner & {
  group: "training" | "technology";
  /** Featured partners get a larger card with more facts. */
  facts?: string[];
};

export const industry: Industry[] = [
  {
    name: "HCL GUVI",
    src: "/partners/hcl-guvi.webp",
    detail: "Tech upskilling and certification",
    kind: KIND.training,
    group: "training",
    founded: 2014,
    fact: "Programming courses in Tamil, Hindi, Telugu and more.",
    facts: ["Incubated at IIT Madras and IIM Ahmedabad", "Majority-owned by the HCL Group since 2022", "Courses in Indian languages"],
  },
  {
    name: "Chetu",
    src: "/partners/chetu.png",
    detail: "AI and digital transformation",
    kind: KIND.technology,
    group: "technology",
    founded: 2000,
    fact: "Custom software development, with development centres in Noida.",
    facts: ["Custom software and AI development", "Headquartered in Florida, USA", "Development centres in Noida"],
  },
  {
    name: "Hitbullseye",
    src: "/partners/hitbullseye.png",
    detail: "Aptitude and placement preparation",
    kind: KIND.training,
    group: "training",
    fact: "Chandigarh-based test preparation and campus placement training.",
  },
  {
    name: "VTS Infosoft",
    src: "/partners/vts-infosoft.webp",
    detail: "Digital transformation",
    kind: KIND.technology,
    group: "technology",
    fact: "Microsoft Dynamics 365 and ERP implementation, based in Delhi-NCR.",
  },
  { name: "Victory Tech Solutions", src: "/partners/victory.webp", detail: "Technology solutions", kind: KIND.technology, group: "technology" },
  { name: "epiTech Infosystems", src: "/partners/epitech.png", detail: "IT services", kind: KIND.technology, group: "technology" },
  { name: "Froyo Technologies", src: "/partners/froyo-mark.png", detail: "Technology services", kind: KIND.technology, group: "technology" },
  { name: "Hadwik Data Solutions", src: "/partners/hadwick.jpeg", detail: "IT training and placement", kind: KIND.training, group: "training" },
  { name: "Edcept", src: "/partners/edcept.svg", detail: "Education services", kind: KIND.training, group: "training" },
  { name: "My Edu Galaxy", src: "/partners/my-edu-galaxy.svg", detail: "Education services", kind: KIND.training, group: "training" },
  {
    name: "IBM",
    src: "/partners/ibm.svg",
    detail: "Technology and consulting",
    kind: KIND.technology,
    group: "technology",
    founded: 1911,
    fact: "Global technology and consulting company.",
  },
  { name: "Board Infinity", src: "/partners/board-infinity.svg", short: "Board Infinity", detail: "Career and upskilling platform", kind: KIND.training, group: "training" },
  { name: "FacePrep", src: "/partners/faceprep.svg", short: "FacePrep", detail: "Campus placement preparation", kind: KIND.training, group: "training" },
  { name: "WorkIndia", src: "/partners/workindia.webp", short: "WorkIndia", detail: "Jobs and hiring platform", kind: KIND.technology, group: "technology" },
  { name: "Pro Edu Learn", src: "/partners/pro-edu-learn.webp", short: "Pro Edu Learn", detail: "Education services", kind: KIND.training, group: "training" },
  { name: "Gaukranti Education", short: "Gaukranti", detail: "Education services", kind: KIND.training, group: "training" },
  { name: "etrain India", src: "/partners/etrain.webp", short: "etrain India", detail: "Training services", kind: KIND.training, group: "training" },
  { name: "Grastech", src: "/partners/grastech.webp", short: "Grastech", detail: "Technology services", kind: KIND.technology, group: "technology" },
  { name: "Pheme Software", src: "/partners/pheme.webp", short: "Pheme", detail: "Software development", kind: KIND.technology, group: "technology" },
];
