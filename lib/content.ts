/**
 * Evergreen copy + structured data for every section.
 * NO pricing, schedules, availability, offers, plan comparisons (brief §9).
 * Transactional intent always routes to the app.
 *
 * Image paths are centralized here so any asset can be swapped in one place.
 */

// ── Imagery ─────────────────────────────────────────────────────────────────
// Every photo on the site is a REAL Airborne photo, served from public/photos.
// No AI-generated or stock imagery (client review, Dec 2026). Sources: the
// client's "website pictures" Drive folder (adult aerial, functional, yoga,
// kids aerial) and the teacher-training brochures (founder shoot + a hammock
// class). Files are resized to ≤2000px with camera/GPS metadata stripped. To
// swap a photo, drop the file into public/photos and repoint a slot below.
//
// Classes with no real photo yet (Pilates, trampoline, dance) use
// the client's own class icon artwork (public/icons, from the "AAF - Window
// (3)" icon set) instead. Any slot that points at an /icons/ file is rendered
// as an artwork plate (contained, on a paper ground) rather than a cropped
// photo: see isArtwork() and the Plate component.
const PHOTO = {
  // Brochures: hammock class in the studio (wide) + founder shoot.
  classWide: "/photos/studio-class-hammock.jpg",
  classWide2: "/photos/studio-class-hammock-2.jpg",
  inversionStudio: "/photos/aerial-inversion-studio.jpg",
  pose: (n: number) => `/photos/aerial-pose-${String(n).padStart(2, "0")}.jpg`,
  // Drive: adult aerial fitness.
  adultSplit: "/photos/aerial-adult-split.jpg",
  adultSplit2: "/photos/aerial-adult-split-2.jpg",
  adultLunge: "/photos/aerial-adult-lunge.jpg",
  adultHammock: "/photos/aerial-adult-hammock-purple.jpg",
  adultBackbend: "/photos/aerial-adult-backbend.jpg",
  adultSeated: "/photos/aerial-adult-seated.jpg",
  adultInversion: "/photos/aerial-adult-inversion.jpg",
  // Drive: hoop & silk (client upload, Dec 2026).
  hoop: "/photos/aerial-hoop.jpg",
  silk: "/photos/aerial-silk.jpg",
  // Drive: functional training.
  functionalGroup: "/photos/functional-group.jpg",
  functionalKettlebell: "/photos/functional-kettlebell.jpg",
  functionalSquat: "/photos/functional-squat.jpg",
  functionalPullup: "/photos/functional-pullup.jpg",
  // Drive: yoga.
  yogaWarrior: "/photos/yoga-warrior.jpg",
  yogaTree: "/photos/yoga-tree.jpg",
  yogaLunge: "/photos/yoga-lunge.jpg",
  // Drive: kids aerial (01–10).
  kids: (n: number) => `/photos/kids-aerial-${String(n).padStart(2, "0")}.jpg`,
} as const;

// The client's class icon artwork (transparent WebP, extracted from the PDF).
export const ART = {
  aerialFitness: "/icons/aerial-fitness.webp",
  aerialSilk: "/icons/aerial-silk.webp",
  aerialHoop: "/icons/aerial-hoop.webp",
  functional: "/icons/functional-training.webp",
  pilates: "/icons/pilates.webp",
  trampoline: "/icons/trampoline.webp",
  yoga: "/icons/yoga.webp",
} as const;
export type ArtKey = keyof typeof ART;

/** True when an image slot holds icon artwork rather than a photo. */
export const isArtwork = (src: string) => src.startsWith("/icons/");

// App screenshots + device mockup (real app UI, hosted on ImageKit).
const APP = {
  app1: "https://ik.imagekit.io/adityakamarouthu/Onshorelabs/Airborne/IMG_3969.PNG",
  app2: "https://ik.imagekit.io/adityakamarouthu/Onshorelabs/Airborne/IMG_3970.PNG",
  app3: "https://ik.imagekit.io/adityakamarouthu/Onshorelabs/Airborne/IMG_3971.PNG",
  appMockup:
    "https://ik.imagekit.io/adityakamarouthu/Onshorelabs/Airborne/mockups/Shot-2.png",
} as const;

export const IMG = {
  hero: PHOTO.classWide,
  brand: PHOTO.adultBackbend,
  // Wide banner slots (PageHero, SignatureAerial plate).
  aerialSignature: PHOTO.classWide2,
  aerialDetail: PHOTO.adultInversion,
  aerialSilkHoop: PHOTO.adultHammock,
  aerialFitness: PHOTO.adultHammock,
  aerialSilk: PHOTO.silk,
  aerialHoop: PHOTO.hoop,
  adults: PHOTO.adultSplit,
  kids: PHOTO.kids(3),
  // Kids page triptych.
  kidsGallery: [PHOTO.kids(6), PHOTO.kids(5), PHOTO.kids(4)],
  // Founder, from the teacher-training brochure.
  train: PHOTO.pose(10),
  facilities: PHOTO.classWide2,
  studioLowerParel: PHOTO.classWide,
  studioMazgaon: PHOTO.classWide2,
  appShotA: APP.app1,
  appShotB: APP.app2,
  appShotC: APP.app3,
  // Pre-rendered 3-phone device mockup (real frames, transparent bg).
  appMockup: APP.appMockup,
  finalCta: PHOTO.inversionStudio,
  strength: PHOTO.classWide,
  // Vertical triptych for the "How it works" session flow.
  sessionShots: [PHOTO.adultLunge, PHOTO.functionalSquat, PHOTO.yogaTree],
  formats: {
    silkHoop: PHOTO.adultHammock,
    aerialFitness: PHOTO.adultHammock,
    silk: PHOTO.silk,
    hoop: PHOTO.hoop,
    pilates: ART.pilates,
    functional: PHOTO.functionalKettlebell,
    dance: PHOTO.classWide, // no dance photo or icon yet: generic studio shot
    trampoline: ART.trampoline,
    yoga: PHOTO.yogaWarrior,
    kidsAerial: PHOTO.kids(2),
  },
  community: [
    PHOTO.adultSplit2,
    PHOTO.kids(5),
    PHOTO.functionalPullup,
    PHOTO.kids(8),
    PHOTO.adultSeated,
    PHOTO.kids(9),
    PHOTO.yogaLunge,
    PHOTO.kids(10),
    PHOTO.adultInversion,
    PHOTO.kids(7),
  ],
} as const;

/**
 * Class name → the client's icon artwork shown on class cards. Names match the
 * formats list below and the Zuno class types. Silk and Hoop are separate
 * cards; the booking system still has one "Aerial Silk & Hoop" class type,
 * which shows both icons. Kids uses
 * the Aerial Fitness icon until the client picks a kids icon. Dance has no icon
 * in the set yet → falls back to the old line icon (see ClassIcon).
 */
export const classArt: Record<string, readonly ArtKey[]> = {
  "Aerial Fitness": ["aerialFitness"],
  "Aerial Silk & Hoop": ["aerialSilk", "aerialHoop"],
  "Aerial Silk": ["aerialSilk"],
  "Aerial Hoop": ["aerialHoop"],
  "Mat Pilates": ["pilates"],
  Pilates: ["pilates"],
  "Functional Training": ["functional"],
  "Trampoline Fitness": ["trampoline"],
  Yoga: ["yoga"],
  "Kids Aerial Fitness": ["aerialFitness"],
};

export const heroContent = {
  eyebrow: "Aerial-led boutique fitness · Mumbai",
  title: ["Discover", "Fitness Against", "Gravity"],
  subtitle:
    "Mumbai's premium boutique fitness studio for aerial fitness, movement, strength, and confidence.",
  primaryCta: "Download the App",
  secondaryCta: "Explore Airborne",
  qrLabel: "Scan to download the Airborne app",
};

export const brandIntro = {
  eyebrow: "More than a workout",
  title: "A new way to move.",
  body:
    "Airborne is a premium boutique studio built around movement, strength, confidence, and community. Aerial fitness is our signature, and it opens into a full world of formats for adults and children, each led by expert coaches in an environment designed to feel calm, safe, and unmistakably premium.",
  pillars: [
    { k: "Expert-led", v: "Coaches who progress you safely, at your pace." },
    { k: "Multi-format", v: "Aerial, Pilates, functional, dance, yoga and more." },
    { k: "Adults & kids", v: "Thoughtful programs for every age and level." },
    { k: "Community", v: "A studio that feels like somewhere you belong." },
  ],
};

export const signatureAerial = {
  eyebrow: "Our signature",
  title: "Aerial Fitness, Elevated",
  body:
    "Suspended from hammocks, hoops and silks, aerial fitness builds real strength, flexibility, and control while you learn to move with the ground beneath you and the air around you. It looks extraordinary. It feels like flying. And it starts from the very first, fully guided session.",
  points: [
    {
      k: "Beginners welcome",
      v: "No experience needed. Every journey starts on the ground with a coach beside you.",
    },
    {
      k: "Adults & children",
      v: "Dedicated adult and kids aerial programs, each paced for the age and level.",
    },
    {
      k: "Strength & flexibility",
      v: "Serious full-body conditioning, not just beautiful shapes in the air.",
    },
    {
      k: "Safety first",
      v: "Inspected rigging, small batches, and coaches trained to keep you secure.",
    },
  ],
  cta: "Begin Your Airborne Journey",
};

// Dedicated /aerial page. Evergreen, no pricing/schedules — CTAs route to app.
export const aerialPage = {
  hero: {
    eyebrow: "Our signature discipline",
    title: ["Aerial Fitness,", "Elevated"],
    lede:
      "Suspended from hammocks, hoops and silks, aerial fitness builds real strength, flexibility, and control while you learn to move with the ground beneath you and the air around you. It looks extraordinary. It feels like flying. And it starts from the very first, fully guided session.",
  },
  disciplines: {
    eyebrow: "Three ways to fly",
    title: "Aerial Hammock, Hoop & Silk",
    body:
      "Three aerial activities, each teaching the body something the others can't.",
    items: [
      {
        name: "Aerial Hammock",
        line: "Where every aerialist begins. A soft hammock supports you through stretches, inversions and strength work, building the foundation for everything in the air.",
        img: IMG.aerialFitness,
        focal: "object-center",
      },
      {
        name: "Aerial Hoop",
        line: "A steel ring suspended in the air. Hoop rewards control and shapes, teaching you to hold, balance, and flow through poses with precision and grace.",
        img: IMG.aerialHoop,
        focal: "object-center",
      },
      {
        name: "Aerial Silk",
        line: "Two lengths of fabric become wraps, climbs, and dramatic drops. Silk builds grip strength, body awareness, and the confidence to trust your own line.",
        img: IMG.aerialSilk,
        focal: "object-center",
      },
    ],
  },
  gains: {
    eyebrow: "What you'll build",
    title: "Strength you can see. Confidence you can feel.",
    body:
      "Aerial is serious full-body conditioning disguised as something beautiful. Here's what shows up, session after session.",
    items: [
      { k: "Full-body strength", v: "Every hold recruits your back, core, and grip — real strength, not just shapes." },
      { k: "Flexibility & mobility", v: "Active, controlled range that carries into everything else you do." },
      { k: "Body control", v: "Learn precisely where your body is in space, and how to move it with intent." },
      { k: "Confidence", v: "Do something you once thought impossible. It changes how you carry yourself." },
    ],
  },
  journey: {
    eyebrow: "From zero",
    title: "You start on the ground.",
    body:
      "No experience needed. Every member begins fully guided, close to the floor, building the basics before we ever ask for height.",
    steps: [
      { n: "01", k: "Ground basics", v: "Grip, posture, and your first supported wraps — feet never far from the floor." },
      { n: "02", k: "Guided height", v: "Climbs and holds introduced only once your body is ready, coach beside you." },
      { n: "03", k: "Your first pose", v: "Piece the fundamentals together into a shape that felt impossible on day one." },
    ],
  },
  safety: {
    eyebrow: "Safety first",
    title: "Held to a standard you can trust.",
    points: [
      "Rigging inspected and load-rated before every session",
      "Small-batch classes — real eyes on you, always",
      "Coaches trained to spot and progress you safely",
      "Crash mats and supported progressions throughout",
    ],
  },
  cta: "Begin Your Airborne Journey",
};

// Bespoke section unique to /classes — how a class actually runs.
export const classesFlow = {
  eyebrow: "How it works",
  title: "Every class, the same care.",
  body:
    "Formats differ, the standard doesn't. Here's the shape of a session, whichever discipline you walk in for.",
  steps: [
    { n: "01", k: "Warm & mobilise", v: "Coaches open every session by prepping the body — no cold starts, no shortcuts." },
    { n: "02", k: "Guided work", v: "Small groups mean real corrections. You're coached, not just counted." },
    { n: "03", k: "Progress & cool", v: "Push a little further than last time, then close with mobility and breath." },
  ],
  levels: {
    title: "Meet yourself where you are.",
    items: [
      { k: "Beginner", v: "New to it all. Fundamentals, slow and supported." },
      { k: "Improver", v: "Basics locked. Building strength, range, and vocabulary." },
      { k: "Advanced", v: "Refining, combining, and chasing the shapes you love." },
    ],
  },
};

// Bespoke /kids page — age bands, gains, and parent reassurance.
export const kidsPage = {
  hero: {
    eyebrow: "For the youngest flyers",
    title: ["Confidence,", "built in the air"],
    lede:
      "Dedicated kids aerial and movement programs focused on coordination, discipline, and joyful movement — always safe, always supported, always encouraging.",
  },
  ages: {
    eyebrow: "Age-right programs",
    title: "The right challenge, at every age.",
    body:
      "Children aren't small adults. Each band is paced for how kids grow, focus, and play.",
    bands: [
      { age: "4–6", k: "Little Flyers", v: "Play-led movement that builds balance, listening, and a love of being active." },
      { age: "7–10", k: "Junior Aerial", v: "First supported wraps and climbs, with big wins in confidence and coordination." },
      { age: "11–15", k: "Youth Aerial", v: "Real strength, discipline, and skill — shapes and sequences they're proud of." },
    ],
  },
  gains: {
    eyebrow: "What kids take home",
    title: "More than a class.",
    items: [
      { k: "Confidence", v: "Doing the 'impossible' rewires how a child sees themselves." },
      { k: "Coordination", v: "Whole-body control that shows up in every other sport and skill." },
      { k: "Focus & discipline", v: "Learning to try, adjust, and try again — patiently." },
      { k: "Joyful fitness", v: "Movement that feels like play, so the habit actually sticks." },
    ],
  },
  parents: {
    eyebrow: "For parents",
    title: "Safe hands, every session.",
    points: [
      "Coaches trained specifically for teaching children",
      "Rigging inspected and load-rated before every class",
      "Small batches — every child seen, every step of the way",
      "CCTV-secured studios and a calm, supervised environment",
    ],
    note: "For trials, age placement, prices and timings, download the Airborne app or chat with us on WhatsApp.",
  },
  cta: "Book a Kids Trial",
};

// Bespoke section unique to /studios — what a first visit feels like.
export const studioVisit = {
  eyebrow: "Your first visit",
  title: "Arrive as a guest. Leave as a regular.",
  body:
    "We've thought about the whole arc of a session, not just the hour on the apparatus.",
  steps: [
    { n: "01", k: "Arrive early", v: "Come 10 minutes ahead. Store your things, meet your coach, settle in." },
    { n: "02", k: "Change & prep", v: "Showers, changing rooms, and shoe racks — everything you need on site." },
    { n: "03", k: "Move", v: "Your class, in a clean, air-conditioned, CCTV-secured space." },
    { n: "04", k: "Reset & go", v: "Freshen up and head back into Mumbai lighter than you came." },
  ],
};

// Bespoke section unique to /why — the standards behind the brand.
export const whyPromise = {
  eyebrow: "Our promise",
  title: "The Airborne standard.",
  body:
    "Premium isn't a finish. It's a set of decisions we make on every rig, every batch, every session.",
  standards: [
    { k: "Coach-to-member ratio", v: "Small batches by design, so attention is on you — never lost in a crowd." },
    { k: "Certified coaching", v: "Trained, certified instructors who tailor progressions to your body." },
    { k: "Inspected rigging", v: "Load-rated equipment, checked before every single session." },
    { k: "Considered spaces", v: "Two studios built to feel calm, clean, and unmistakably premium." },
  ],
};

export const formats = {
  eyebrow: "The complete studio",
  title: "More Ways to Move",
  body:
    "Aerial is where Airborne begins, not where it ends. Explore the full range of formats, each held to the same premium standard.",
  // Same activities and order as the app's "Explore Classes" carousel. The app's
  // one "Aerial Silk & Hoop" class (Level 2) is shown here as two cards.
  items: [
    {
      name: "Aerial Fitness",
      audience: "Adults",
      level: "Level 1",
      line: "Aerial hammock basics and foundation. Supported stretches, inversions and strength work: where every flyer starts.",
      img: IMG.formats.aerialFitness,
    },
    {
      name: "Aerial Hoop",
      audience: "Adults",
      level: "Level 2",
      line: "Basic to advanced climbs, holds and shapes on a suspended steel ring, for flyers ready to go beyond the hammock.",
      img: IMG.formats.hoop,
    },
    {
      name: "Aerial Silk",
      audience: "Adults",
      level: "Level 2",
      line: "Basic to advanced climbs, wraps and drops on two lengths of fabric that build grip, control and real strength.",
      img: IMG.formats.silk,
    },
    {
      name: "Dance Fitness",
      audience: "Adults",
      level: "Level 1",
      line: "High-energy, easy-to-follow choreography that lifts your heart rate and makes cardio feel like fun.",
      img: IMG.formats.dance,
    },
    {
      name: "Functional Training",
      audience: "Adults",
      level: "Level 1",
      line: "Core stability and balance training, with strength that carries into everyday movement.",
      img: IMG.formats.functional,
    },
    {
      name: "Kids Aerial Fitness",
      audience: "Kids",
      level: "Level 1",
      line: "The basics of the aerial hammock for children: confidence, coordination and strength through safe, supported play.",
      img: IMG.formats.kidsAerial,
    },
    {
      name: "Mat Pilates",
      audience: "Adults",
      level: "Level 1",
      line: "Core strength and stability through precise, controlled mat work that keeps you strong and mobile.",
      img: IMG.formats.pilates,
    },
    {
      name: "Trampoline Fitness",
      audience: "Adults",
      level: "Level 1",
      line: "Full-body strength and endurance training on a mini trampoline: low-impact, high-energy cardio.",
      img: IMG.formats.trampoline,
    },
    {
      name: "Yoga",
      audience: "Adults",
      level: "Level 1",
      line: "Flexibility first: breath, balance and mindful stretching to lengthen, restore and recover.",
      img: IMG.formats.yoga,
    },
  ],
  cta: "Explore in the App",
};

export const adultsKids = {
  eyebrow: "For every age",
  title: "Built for adults. Loved by kids.",
  adults: {
    label: "Adults",
    img: IMG.adults,
    line: "Strength, flexibility, and confidence, at a pace that meets you where you are.",
    points: [
      "Strength & conditioning",
      "Flexibility & mobility",
      "Confidence & self-expression",
      "Beginner-friendly progression",
    ],
  },
  kids: {
    label: "Kids",
    img: IMG.kids,
    line: "Coordination, discipline, and joyful movement in a safe, supportive space.",
    points: [
      "Confidence & coordination",
      "Discipline & focus",
      "Safe, guided movement",
      "Encouraging, expert instruction",
    ],
  },
};

export const whyAirborne = {
  eyebrow: "Why Airborne",
  title: "Premium in every detail.",
  body:
    "The difference is in how it feels: expert coaching, real safety standards, and small batches, inside two beautifully considered Mumbai studios.",
  reasons: [
    { k: "Expert-led coaching", v: "Certified coaches who tailor every session." },
    { k: "Safety-first aerial", v: "Inspected equipment and careful, guided progression." },
    { k: "Beginner-friendly", v: "Programs designed to start you from zero." },
    { k: "Small-batch classes", v: "Attention on you, never lost in a crowd." },
    { k: "Premium environment", v: "Studios that feel calm, clean, and considered." },
    { k: "Adults & kids", v: "Thoughtful programming across every age." },
    { k: "Multiple formats", v: "Aerial, Pilates, functional, dance, yoga and more." },
    { k: "Two Mumbai studios", v: "Lower Parel and Mazgaon, close to you." },
  ],
};

export const facilities = {
  eyebrow: "The studio experience",
  title: "Considered, clean, and calm.",
  body:
    "Every touchpoint is designed to feel premium, from the moment you arrive to the moment you leave lighter than you came.",
  items: [
    "Air conditioning",
    "Shower",
    "Changing room",
    "Washroom",
    "Shoe racks",
    "Wi-Fi",
    "CCTV secured",
    "Clean, safe environment",
  ],
};

export const locations = {
  eyebrow: "Two studios",
  title: "Come find us in Mumbai.",
  facilityTags: ["AC", "Showers", "Changing room", "Wi-Fi", "CCTV"],
  cta: "Open in Google Maps",
};

export const appDownload = {
  eyebrow: "One app for everything",
  title: "Your Airborne Journey, In One App",
  body:
    "The website is where you fall for Airborne. The app is where you live it. Explore memberships, browse schedules, book your sessions, and manage everything in one place.",
  capabilities: [
    "Explore memberships",
    "View live schedules",
    "Book sessions",
    "Join waitlists",
    "Manage your membership",
    "Access member offers",
    "Track upcoming sessions",
  ],
  cta: "Download the App",
  microcopy: "Free to download · iOS and Android",
};

export const community = {
  eyebrow: "The Airborne community",
  title: "Movement, shared.",
  body:
    "Real members, real moments. A glimpse of what it feels like to move with us.",
  // PLACEHOLDER testimonials — clearly isolated, easy to replace before launch.
  // Do not present as verified quotes at public launch until confirmed (brief §10).
  testimonials: [
    {
      quote:
        "I walked in convinced I was too stiff and too scared. Six weeks later I'm upside down and grinning.",
      who: "Member · Lower Parel",
      placeholder: true,
    },
    {
      quote:
        "It's the only workout my daughter and I both look forward to. Different classes, same studio we love.",
      who: "Member · Mazgaon",
      placeholder: true,
    },
    {
      quote:
        "The coaching is genuinely premium. Small groups, real attention, and I've never felt safer trying something this new.",
      who: "Member · Lower Parel",
      placeholder: true,
    },
  ],
};

export const faqs = {
  eyebrow: "Good to know",
  title: "Questions, answered.",
  items: [
    {
      q: "Do I need previous aerial experience?",
      a: "Not at all. Most of our members start with zero experience. Every session is fully guided and begins from the ground up.",
    },
    {
      q: "Is aerial fitness suitable for beginners?",
      a: "Yes. Our beginner programs are built specifically for first-timers, progressing you safely and at your own pace.",
    },
    {
      q: "Is aerial fitness safe?",
      a: "Safety is central to everything we do: inspected rigging, small-batch classes, and coaches trained to keep you secure at every step.",
    },
    {
      q: "Are classes available for children?",
      a: "Yes. We run dedicated kids aerial and movement programs focused on confidence, coordination, and safe, supported play.",
    },
    {
      q: "Where are the studios located?",
      a: "We have two Mumbai studios, in Lower Parel and Mazgaon. You'll find addresses and directions on the Studios page.",
    },
    {
      q: "How do I book a class or a trial?",
      a: "Booking and trials live in the Airborne app. Download it to book your first session in a few taps, or chat with us on WhatsApp and we'll help you get started.",
    },
    {
      q: "Where can I find prices and class timings?",
      a: "Prices, packages and class timings change through the year, so we keep them in the Airborne app where they're always current. You can also chat with us on WhatsApp or request a call back and we'll share them with you.",
    },
    {
      q: "Do you run aerial teacher training?",
      a: "Yes. Our founder, Zamina Ladiwala, runs Aerial Fitness Certified Teacher Training Courses accredited by the World Yoga Alliance (WYA). See Train with Airborne for upcoming courses.",
    },
  ],
  // From the client's "First Class Dos & Don'ts" poster.
  firstClass: {
    title: "Your first class.",
    items: [
      {
        q: "What should I wear?",
        a: "Comfortable, cotton-blend fitness clothes that won't get caught in the fabric. Avoid zippers and sleeveless tops. Bring water and an open mind.",
      },
      {
        q: "Can I eat before class?",
        a: "Avoid a heavy meal right before class. A full stomach can be uncomfortable when you're inverted.",
      },
      {
        q: "Can I wear jewellery?",
        a: "Please remove all jewellery and avoid long nails. They can get caught in the fabric, get in the way of your movement or damage the fabric.",
      },
      {
        q: "What if I have an injury or a medical condition?",
        a: "Let your instructor know about any existing injuries, health issues or medical conditions before the class starts.",
      },
    ],
  },
  // From the client's "Please Note" and "Rules & Regulations" posters.
  policies: {
    title: "Studio policies & rules.",
    items: [
      {
        q: "When do I pay?",
        a: "All payments are made in advance, before you attend any class. Pay before your membership starts, and renew on or before the last class of your current membership.",
      },
      {
        q: "Does my trial class count towards a membership?",
        a: "Yes. If you enrol within 48 hours of your trial class, your trial payment is adjusted against your membership fee.",
      },
      {
        q: "What is your refund policy?",
        a: "No refunds are issued for memberships or individual classes once payment has been made. Memberships are non-transferable and non-extendable, except when the studio cancels a session.",
      },
      {
        q: "What if I can't make it to a class?",
        a: "Inform your trainer at least 2 hours before the class, otherwise it counts as a class attended. You can make up a missed class in any other existing batch, subject to availability.",
      },
      {
        q: "What about shoes?",
        a: "Strictly no outside shoes inside the studio. For Functional Training and Trampoline Fitness, please carry clean indoor shoes used only for the session. Thank you for helping us keep the studio clean and safe for everyone.",
      },
      {
        q: "Do you take photos or videos during class?",
        a: "We sometimes capture moments during sessions. If you'd like to opt out, please let your trainer know beforehand.",
      },
    ],
  },
};

// Where prices / timings used to be: send visitors to the app or WhatsApp.
export const pricesTimings = {
  title: "Prices & class timings",
  body: "Prices, packages and timings change through the year, so we keep them where they're always current: in the Airborne app. Prefer to talk? Chat with us on WhatsApp.",
};

// Video showcase: real class clips from the client's "website pictures" Drive
// folder, re-encoded for the web (H.264 MP4, ≤720px wide, faststart) into
// public/videos with a poster frame each. To add or swap one, put the MP4 and a
// poster JPG in public/videos and edit this list. A slot with `src: null`
// shows its poster with a "coming soon" tag.
export const videoShowcase = {
  eyebrow: "See it in motion",
  title: "This is Airborne.",
  body: "Real classes inside our studios: aerial flows, young flyers, strength and mobility, and yoga.",
  videos: [
    {
      title: "Aerial flow",
      src: "/videos/aerial-flow.mp4" as string | null,
      poster: "/videos/aerial-flow.jpg",
    },
    {
      title: "Kids aerial",
      src: "/videos/kids-aerial.mp4" as string | null,
      poster: "/videos/kids-aerial.jpg",
    },
    {
      title: "Strength & mobility",
      src: "/videos/strength-mobility.mp4" as string | null,
      poster: "/videos/strength-mobility.jpg",
    },
    {
      title: "Yoga",
      src: "/videos/yoga.mp4" as string | null,
      poster: "/videos/yoga.jpg",
    },
  ],
};

// Request a Call Back form.
export const callback = {
  eyebrow: "Talk to us",
  title: "Request a call back.",
  body: "Leave your details and our team will call you to answer questions, share prices and timings, and help you book a trial.",
  // "Interested in" options. Keep in step with the formats list.
  interests: [
    "Aerial Fitness",
    "Aerial Hoop",
    "Aerial Silk",
    "Dance Fitness",
    "Functional Training",
    "Kids Aerial Fitness",
    "Mat Pilates",
    "Trampoline Fitness",
    "Yoga",
    "Teacher Training Course",
    "Not sure yet",
  ],
};

export const finalCta = {
  title: "Ready to Move Differently?",
  body:
    "Download the Airborne app and book your first session. Mumbai is waiting to see you fly.",
  cta: "Download the App",
  qrLabel: "Scan to download",
};

export const footer = {
  brandLine:
    "Mumbai's premium boutique fitness studio, aerial-led, for movement, strength, and confidence.",
};
