export type Service = {
  id: string;
  no: string;
  name: string;
  headline: string;
  description: string;
  tech: string[];
  cta: string;
};

export const services: Service[] = [
  {
    id: "app",
    no: "01",
    name: "App Development",
    headline: "Apps people actually want to open.",
    description:
      "From startup MVPs to production-ready mobile applications, we design and build fast, intuitive and scalable experiences.",
    tech: ["Flutter", "Android", "iOS", "Firebase", "REST APIs"],
    cta: "Build an app",
  },
  {
    id: "web",
    no: "02",
    name: "Web Development",
    headline: "Websites with main-character energy.",
    description:
      "High-performance websites and digital platforms designed to look sharp, load fast and turn attention into action.",
    tech: ["React", "Next.js", "TypeScript", "Tailwind", "Cloud"],
    cta: "Build the web",
  },
  {
    id: "network",
    no: "03",
    name: "Networking & IT",
    headline: "Keep everything connected.",
    description:
      "Reliable networking, infrastructure and IT systems designed to keep businesses connected, secure and ready to scale.",
    tech: ["Networking", "Infrastructure", "Security", "Cloud", "Support"],
    cta: "Connect it",
  },
  {
    id: "marketing",
    no: "04",
    name: "Digital Marketing",
    headline: "Attention is the new currency.",
    description:
      "Creative campaigns and digital strategies designed to make brands discoverable, memorable and impossible to ignore.",
    tech: ["Social", "SEO", "Campaigns", "Analytics", "Branding"],
    cta: "Get noticed",
  },
  {
    id: "crm",
    no: "05",
    name: "CRM & Web Apps",
    headline: "Turn chaos into systems.",
    description:
      "Custom CRM platforms and web applications that automate workflows, organize data and help businesses operate smarter.",
    tech: ["CRM", "Automation", "Dashboards", "APIs", "Database"],
    cta: "Build the system",
  },
  {
    id: "ugc",
    no: "06",
    name: "UGC & Content Upscaling",
    headline: "Make content hit different.",
    description:
      "We transform raw content and UGC into polished, scroll-stopping digital content built for modern audiences.",
    tech: ["UGC", "Editing", "Short-form", "Social", "Content"],
    cta: "Upgrade content",
  },
];

export const storyBeats = [
  { no: "01", text: "You have the idea." },
  { no: "02", text: "We shape it." },
  { no: "03", text: "We build it." },
  { no: "04", text: "You launch it." },
  { no: "05", text: "We scale it." },
];

export const whyPoints = [
  {
    no: "01",
    title: "Speed",
    text: "Good ideas shouldn't spend six months waiting for permission.",
  },
  {
    no: "02",
    title: "Design × Engineering",
    text: "Beautiful isn't enough. Functional isn't enough. We do both.",
  },
  {
    no: "03",
    title: "Built to scale",
    text: "We build foundations, not temporary fixes.",
  },
  {
    no: "04",
    title: "No template energy",
    text: "Your business isn't a template. Your technology shouldn't be either.",
  },
  {
    no: "05",
    title: "Built with intent",
    text: "Every pixel, component and line of code has a reason.",
  },
];

export const processSteps = [
  { no: "01", title: "Discover", text: "We figure out what actually needs solving." },
  { no: "02", title: "Strategy", text: "We turn the problem into a clear digital direction." },
  { no: "03", title: "Design", text: "We make the experience feel right before making it real." },
  { no: "04", title: "Build", text: "Design becomes code." },
  { no: "05", title: "Launch", text: "Ship it. Learn. Improve." },
  { no: "06", title: "Scale", text: "Once it works, we make it bigger." },
];

export const labPresets = [
  {
    prompt: "I need an app",
    reply: "Interesting. Let's build one.",
    spec: [
      ["Project type", "Mobile application"],
      ["Stack", "Flutter + Firebase"],
      ["Focus", "UX + Performance + Scalability"],
      ["Next move", "Start with discovery."],
    ],
  },
  {
    prompt: "I need a website",
    reply: "Say less. Let's make it fast.",
    spec: [
      ["Project type", "Marketing / product website"],
      ["Stack", "React + TypeScript + Tailwind"],
      ["Focus", "Speed + Story + Conversion"],
      ["Next move", "Lock the narrative, then design."],
    ],
  },
  {
    prompt: "I need a CRM",
    reply: "Chaos in. Systems out.",
    spec: [
      ["Project type", "Custom CRM platform"],
      ["Stack", "Web app + Database + APIs"],
      ["Focus", "Workflows + Data clarity + Roles"],
      ["Next move", "Map the current process first."],
    ],
  },
  {
    prompt: "I want digital marketing",
    reply: "Attention is buildable too.",
    spec: [
      ["Project type", "Growth & content system"],
      ["Stack", "Social + SEO + Analytics"],
      ["Focus", "Positioning + Reach + Retention"],
      ["Next move", "Audit the current presence."],
    ],
  },
  {
    prompt: "I want to automate my business",
    reply: "Good. Robots do the boring part.",
    spec: [
      ["Project type", "Automation layer"],
      ["Stack", "APIs + Dashboards + Integrations"],
      ["Focus", "Time saved + Fewer errors"],
      ["Next move", "List the repetitive tasks."],
    ],
  },
];

export const contacts = [
  { name: "Sheik Abdul Majeeth K M", phone: "6381586863" },
  { name: "Yedhunandhan S P", phone: "8190055950" },
  { name: "Sakthivel B", phone: "9360370025" },
];

export const EMAIL = "adminsysiox@gmail.com";
