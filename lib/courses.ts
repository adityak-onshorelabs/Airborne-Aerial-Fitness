/**
 * "Train with Airborne" — Aerial Fitness Certified Teacher Training Courses.
 *
 * To ADD a course: copy one entry below and edit it. Put its brochure PDF in
 * public/brochures and set `brochure` to its path.
 * To REMOVE a course: delete its entry, or set `hidden: true` to keep it here
 * without showing it on the site.
 *
 * Prices: leave `price` as null. It is only shown when filled in, and the
 * client has not confirmed course prices for the website yet.
 */

export type Course = {
  /** URL-safe id, also used to pre-select the course in the sign-up form. */
  id: string;
  level: string;
  title: string;
  subtitle?: string;
  dates: string;
  time: string;
  location: string;
  hours: number;
  includes: string[];
  eligibility: string[];
  /** Path under public/, or null if there is no brochure yet. */
  brochure: string | null;
  /** Shown only when set. Keep null until the client confirms. */
  price: string | null;
  /** true = kept in the list but not shown on the site. */
  hidden?: boolean;
};

export const trainPage = {
  hero: {
    kicker: "Teacher Training",
    title: ["Train with", "Airborne"],
    lede: "Aerial Fitness Certified Teacher Training Courses by our founder, Zamina Ladiwala, accredited by the World Yoga Alliance (WYA).",
  },
  coursesIntro:
    "Hands-on, studio-based courses that take you from your first poses to teaching them with confidence.",
  signup: {
    title: "Sign up for a course.",
    body: "Leave your details and the course you're interested in. We'll call you with everything you need to know about registering.",
  },
};

export const courses: Course[] = [
  {
    id: "aerial-fitness-level-1",
    level: "Level 1",
    title: "Aerial Fitness Level 1",
    dates: "18–22 January 2027",
    time: "10am – 4pm",
    location: "Airborne studio, Todi Mills, Lower Parel",
    hours: 36,
    includes: [
      "Listing as an accredited Aerial Instructor with the World Yoga Alliance (WYA)",
      "Classroom and self-learning exercises",
      "Full instruction and training manual",
      "25 beginner poses, flows and drops",
      "How to teach poses",
      "Cueing and spotting skills",
      "Introduction to body mechanics and anatomy",
    ],
    eligibility: [
      "18 years or older",
      "A basic understanding of the human body",
      "Good people skills",
      "No earlier fitness certificate needed: beginners welcome",
      "Physically fit, with no injuries",
    ],
    brochure: "/brochures/TTC_January_level_1_2027.pdf",
    price: null,
  },
  {
    id: "aerial-fitness-level-2",
    level: "Level 2",
    title: "Aerial Fitness Level 2",
    subtitle: "Poses, Flows & Restorative Aerial Fitness",
    dates: "25–29 January 2027",
    time: "10am – 4pm",
    location: "Airborne studio, Todi Mills, Lower Parel",
    hours: 25,
    includes: [
      "World Yoga Alliance (WYA) accreditation",
      "Classroom and self-learning exercises",
      "Full training manual",
      "20 advanced poses and flows",
      "Restorative aerial fitness (low hammock)",
      "How to teach poses",
      "Cueing and spotting skills",
    ],
    eligibility: [
      "18 years or older",
      "A basic understanding of the human body",
      "Good people skills",
      "A basic aerial fitness certificate, OR Airborne Level 1, OR earlier aerial experience",
      "Physically fit, with no injuries",
    ],
    brochure: "/brochures/TTC_January_level_2_2027.pdf",
    price: null,
  },
  {
    // Details to come from the client. Hidden until then.
    id: "aerial-hoop",
    level: "Aerial Hoop",
    title: "Aerial Hoop TTC",
    dates: "To be announced",
    time: "To be announced",
    location: "Airborne studio, Todi Mills, Lower Parel",
    hours: 0,
    includes: [],
    eligibility: [],
    brochure: null,
    price: null,
    hidden: true,
  },
];

export const visibleCourses = courses.filter((c) => !c.hidden);
