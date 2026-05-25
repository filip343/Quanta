export const nav = {
  primary: [
    { href: "/how-it-works", label: "How it works" },
    { href: "/topics", label: "Topics" },
    { href: "/demo", label: "Demo" },
    { href: "/pricing", label: "Pricing" },
    { href: "/faq", label: "FAQ" },
    { href: "/about", label: "About" },
  ],
};

export const valueProps = [
  {
    title: "Patient",
    body: "It never sighs, never skips ahead. Ask the same question a dozen ways — you'll get a dozen patient explanations.",
  },
  {
    title: "Step by step",
    body: "Quanta won't just hand over an answer. It guides you through the reasoning, prompting you to think first.",
  },
  {
    title: "Always on",
    body: "Available at 11pm before a test, on a Sunday morning, in the back of a long bus ride. Whenever physics happens.",
  },
];

export const steps = [
  {
    n: "01",
    title: "Ask anything",
    body: "Type your question, paste a problem, or snap a photo of your homework. Quanta reads equations, diagrams, and messy handwriting.",
  },
  {
    n: "02",
    title: "Guided reasoning",
    body: "Instead of dumping a solution, Quanta walks back to the physics: which laws apply, what's known, what's missing — turning a problem into a method.",
  },
  {
    n: "03",
    title: "Worked example",
    body: "Once the path is clear, Quanta solves alongside you — narrating the algebra and flagging the moments students usually slip.",
  },
  {
    n: "04",
    title: "Practice that sticks",
    body: "Generates fresh problems that target the exact concept you just learned. Adapts difficulty as you go.",
  },
];

export type Topic = {
  slug: string;
  title: string;
  concepts: number;
  subtopics: string[];
  blurb: string;
  symbol: string;
};

export const topics: Topic[] = [
  {
    slug: "mechanics",
    title: "Mechanics",
    concepts: 48,
    subtopics: [
      "Kinematics",
      "Newton's laws",
      "Energy & work",
      "Momentum",
      "Rotational motion",
      "Gravitation",
    ],
    blurb:
      "From a ball rolling down a ramp to orbits around a planet. The foundation everything else builds on.",
    symbol: "F = ma",
  },
  {
    slug: "waves-optics",
    title: "Waves & Optics",
    concepts: 31,
    subtopics: [
      "Wave motion",
      "Sound & resonance",
      "Reflection & refraction",
      "Interference",
      "Diffraction",
      "Lenses & mirrors",
    ],
    blurb:
      "Why a guitar sounds the way it does and why rainbows curve the way they do. Patterns of vibration.",
    symbol: "v = fλ",
  },
  {
    slug: "electricity-magnetism",
    title: "Electricity & Magnetism",
    concepts: 42,
    subtopics: [
      "Electric fields",
      "Circuits",
      "Capacitance",
      "Magnetic fields",
      "Induction",
      "AC fundamentals",
    ],
    blurb:
      "The invisible force behind every wall socket, compass needle, and MRI scan. Quanta makes the field lines feel real.",
    symbol: "∮ E · dA",
  },
  {
    slug: "thermodynamics",
    title: "Thermodynamics",
    concepts: 24,
    subtopics: [
      "Temperature & heat",
      "Ideal gases",
      "Laws of thermodynamics",
      "Entropy",
      "Heat engines",
    ],
    blurb:
      "Why coffee cools, why engines waste energy, why time has a direction. The physics of stuff in bulk.",
    symbol: "ΔS ≥ 0",
  },
  {
    slug: "modern-physics",
    title: "Modern Physics",
    concepts: 27,
    subtopics: [
      "Special relativity",
      "Photoelectric effect",
      "Quantum basics",
      "Atomic structure",
      "Nuclear physics",
    ],
    blurb:
      "Where classical intuition starts to break. Quanta meets you with analogies, not jargon.",
    symbol: "E = mc²",
  },
];

export const transcript = [
  {
    role: "student" as const,
    text:
      "A ball is thrown at 20 m/s at 30° above the horizontal from a 15 m cliff. Where does it land? I keep getting confused with the y-direction.",
  },
  {
    role: "tutor" as const,
    text:
      "Good problem to work through — projectile motion always feels like juggling. Before we plug in numbers, let's separate the motion into x and y. What do you know about how those two directions behave independently?",
  },
  {
    role: "student" as const,
    text: "x has constant velocity, y has gravity pulling it down?",
  },
  {
    role: "tutor" as const,
    text:
      "Exactly. So we need two parallel stories. Let's set 'up' as positive and the launch point as y = 0, so the ground is at y = −15 m. The initial velocities are:",
  },
  {
    role: "tutor" as const,
    text: "v₀ₓ = 20·cos(30°) ≈ 17.3 m/s   ·   v₀ᵧ = 20·sin(30°) = 10 m/s",
    kind: "equation" as const,
  },
  {
    role: "tutor" as const,
    text:
      "The y-equation is the one that decides when the ball lands. Try writing y(t) using v₀ᵧ, g = 9.8 m/s², and the condition y = −15.",
  },
  {
    role: "student" as const,
    text: "y(t) = 10t − ½(9.8)t² = −15?",
  },
  {
    role: "tutor" as const,
    text:
      "Perfect. Solve that quadratic — keep the positive root since negative time means before the throw. You should get t ≈ 2.95 s. Then horizontal distance is just v₀ₓ · t. Want to finish, or should I?",
  },
];

export const plans = [
  {
    name: "Free",
    price: "$0",
    tagline: "Plenty to learn from on a normal week.",
    features: [
      "10 questions per day",
      "Mechanics, waves, and circuits",
      "Step‑by‑step explanations",
      "Practice problems",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Plus",
    price: "$14",
    per: "/month",
    tagline: "Everything, no daily ceiling, exam mode.",
    features: [
      "Unlimited questions",
      "All five topic areas",
      "Photo & diagram input",
      "Exam-prep mode (AP, IB, A‑Level)",
      "Adaptive practice sets",
      "Progress dashboard",
    ],
    cta: "Go Plus",
    featured: true,
  },
];

export const compare = [
  { feature: "Questions per day", free: "10", plus: "Unlimited" },
  { feature: "Topic coverage", free: "Core 3", plus: "All 5" },
  { feature: "Photo input", free: "—", plus: "Yes" },
  { feature: "Exam-prep mode", free: "—", plus: "AP, IB, A-Level" },
  { feature: "Adaptive practice", free: "—", plus: "Yes" },
  { feature: "Progress dashboard", free: "Basic", plus: "Full" },
];

export const faqs = [
  {
    group: "About Quanta",
    items: [
      {
        q: "Is Quanta just ChatGPT with a physics costume?",
        a: "No — Quanta is built around a teaching loop, not a single answer. It refuses to skip the reasoning step, generates fresh practice problems calibrated to where you struggled, and is tuned on high‑school physics curricula (AP, IB, A‑Level, and most national programs).",
      },
      {
        q: "What level is it for?",
        a: "Designed for grades 9–12 / years 10–13. It can stretch up to first‑year university for the modern‑physics and mechanics modules, and down to advanced middle schoolers.",
      },
      {
        q: "Can it read my handwriting?",
        a: "Yes. Snap a photo of your problem — diagram, equation, messy scratch work — and Quanta will parse it before responding.",
      },
    ],
  },
  {
    group: "For Parents",
    items: [
      {
        q: "Will my kid just use this to cheat?",
        a: "We built Quanta so this is hard to do. It defaults to Socratic prompts rather than direct answers, asks the student to attempt each step, and there's an Exam Integrity mode that disables direct‑answer flow entirely.",
      },
      {
        q: "How does it compare to a human tutor?",
        a: "It doesn't replace one — but it patches the gap between weekly tutoring sessions. Available at 11pm before a test in a way no human can be, and an order of magnitude cheaper.",
      },
      {
        q: "Is it safe?",
        a: "No ads, no third‑party trackers, no model training on student conversations. Parent dashboard available on the Plus plan.",
      },
    ],
  },
  {
    group: "Billing",
    items: [
      {
        q: "Can I cancel anytime?",
        a: "Yes. One click in settings, no email back‑and‑forth.",
      },
      {
        q: "Do you offer school plans?",
        a: "We're piloting classroom licenses for the 2026–27 school year — reach out via the contact page if you'd like to be in the pilot.",
      },
    ],
  },
  {
    group: "Academic Integrity",
    items: [
      {
        q: "Where's the line between learning and cheating?",
        a: "Quanta is designed for understanding, not submitting. We recommend students use Quanta on practice problems and review, then attempt graded work on their own. Most teachers we've spoken with consider it analogous to a worked‑solution book — only patient and interactive.",
      },
      {
        q: "Can teachers tell if work was done with Quanta?",
        a: "We don't watermark output, but because Quanta's solutions show full reasoning, work produced after using it tends to look more thorough than a quick answer dump — which is the point.",
      },
    ],
  },
];

export const team = [
  {
    name: "Maya Lindqvist",
    role: "Physics + curriculum",
    bio: "Ten years teaching IB Physics in Stockholm. Designs the teaching loop.",
  },
  {
    name: "Daniel Cho",
    role: "AI & engineering",
    bio: "Previously at a research lab working on tutoring models. Builds the brain.",
  },
  {
    name: "Priya Raman",
    role: "Product & design",
    bio: "Self‑taught her way through A‑Level physics on YouTube. Builds what she wished existed.",
  },
];
