// All of the site's words live in this file.

export const site = {
  url: "https://www.sandeshkc.com",
  title: "Sandesh KC, AI product manager",
  description:
    "Technical product manager at Samsung. I take AI products from working prototype to daily use, side by side with data scientists and engineers.",
  email: "sandeshkc2876@gmail.com",
  location: "Austin, Texas",
  linkedin: "https://www.linkedin.com/in/sandesh-k-c/",
};

export const hero = {
  title: "I take AI products from prototype to daily use",
  intro:
    "I’m Sandesh KC, a technical product manager at Samsung. I find the problem, prototype an answer, then ship the product with data scientists and engineers.",
};

export const projects = [
  {
    slug: "optic",
    name: "OPTIC",
    kind: "AI recommendations for production engineers",
    outcome:
      "An AI system that recommends production recipe settings in about 15 seconds, for problems that used to take a senior engineer 1 to 2 hours.",
    figures: [
      ["1–2 hrs to under 5 min", "to tune an escalated recipe"],
      ["Over 90%", "of recipes resolved automatically"],
      ["About 200", "engineers and analysts use it"],
    ],
    problem: [
      "Semiconductor production recipes need precise settings. When the standard ones failed, the question climbed from analyst to junior engineer to senior engineer, and waited whenever the senior engineer was away.",
      "The real cause was that the knowledge lived in people’s heads. Nobody had written it down, and new analysts needed three months before they could work alone.",
    ],
    did: [
      "Found the problem by interviewing analysts and engineers, mapped the workflow and made the business case to leadership.",
      "Ran a two-month effort to write down what senior engineers knew, which became the knowledge base.",
      "Worked with data scientists and software engineers on how documents were split, how retrieval was tuned and how answers were structured.",
      "Wrote the PRD, timeline and resource plan for the production build.",
    ],
    stepsTitle: "How a recommendation gets made",
    steps: [
      ["Recipe comes in", "Its settings become a structured prompt."],
      ["Retrieval", "Past optimal settings, research papers and tool manuals are searched."],
      ["Recommendation", "The model returns a structured list of tuned settings."],
      ["Human review", "Low-confidence answers go to an engineer before production use."],
    ],
    decision: {
      title: "Three weeks of controlled testing before the full build",
      text: "A wrong setting costs real production, so I ran a three-week controlled test before committing to full development, and made human review of low-confidence answers part of the product.",
    },
    lesson:
      "I didn’t ask senior engineers to audit the knowledge base at first. Inaccurate entries slowed testing and added risk. A weekly audit fixed it, and it became a permanent quality check.",
  },
  {
    slug: "genai-adoption",
    name: "Self-serve AI platform",
    kind: "Platform and adoption program",
    outcome:
      "A platform that lets engineers build their own document-grounded AI assistants, and the program that got a manufacturing department to use it.",
    figures: [
      ["60+", "AI agents built by engineers themselves"],
      ["100+", "daily users across the program"],
      ["150+", "people trained on LLMs, RAG and prompting"],
    ],
    problem: [
      "The department had no generative AI product, no team and little idea what the technology could do for its work. Changing anything in manufacturing carries production risk, so doubt was the sensible default.",
      "If one central team had built every assistant, that team would have become the bottleneck.",
    ],
    did: [
      "Built a working RAG prototype on my own and showed leaders their own process data being queried. That won approval for the program.",
      "Designed and taught a multi-session course for engineers, analysts and technicians.",
      "Interviewed subject experts, then ranked five use cases by data availability, workflow impact and technical risk.",
      "Led the self-serve platform and trained its users on chunking, retrieval, indexing and guardrails.",
    ],
    stepsTitle: "What happened to the five use cases",
    steps: [
      ["OPTIC", "Shipped. Recommends recipe settings."],
      ["Self-serve platform", "Shipped. Engineers build their own agents."],
      ["Procedures assistant", "Shipped. Answers from operating procedures and manuals."],
      ["Two image projects", "Paused. The data was not good enough yet."],
    ],
    decision: {
      title: "Stopping two projects",
      text: "One needed a full relabeling of the image data, the other could not read inconsistent image formats reliably. I paused both and wrote down what each would need to restart. An unreliable tool in manufacturing is worse than none.",
    },
    lesson:
      "The barrier was imagination more than access. A prototype people could try moved the conversation further than any explanation of the architecture.",
  },
  {
    slug: "fullmapper",
    name: "Fullmapper",
    kind: "Predictive model for wafer measurement",
    outcome:
      "A machine learning model that predicts the points on a wafer that tools don’t measure, which gives full coverage without buying more tools.",
    figures: [
      ["16% to 100%", "of points covered on each wafer"],
      ["80%", "less use of measurement tools"],
      ["$1.2M", "saved a year"],
    ],
    problem: [
      "Standard checks measured 13 of 80 points on a wafer. The other 67 were a blind spot where process shifts and defects could hide.",
      "A full scan took tool time that production needed, and more tools were too expensive. The answer had to be software.",
    ],
    did: [
      "Made the return-on-investment case that secured data science and software engineering time.",
      "Brought together three data sources: in-line measurements, historical wafer records and equipment telemetry.",
      "Translated what optical engineers needed into features for the model.",
      "Designed the monitoring dashboard, with automatic alerts when predictions drift.",
    ],
    stepsTitle: "How the model earns trust",
    steps: [
      ["Measure", "Tools measure 13 points on the wafer."],
      ["Predict", "An XGBoost model fills in the other 67."],
      ["Check", "Accuracy is validated daily against an R² of 0.90."],
      ["Alert", "The dashboard flags drift beyond three standard deviations."],
    ],
    decision: {
      title: "A smaller first version",
      text: "I limited training data to the two most recent weeks of production, and the first release to one device type across processes. Both kept the first model narrow enough to prove.",
    },
    lesson:
      "Accuracy is needed, but it doesn’t persuade by itself. A model score means little to an operations leader. The yearly saving means a lot.",
  },
];

export const experience = [
  {
    company: "Samsung",
    role: "Technical Product Manager, AI & Data",
    dates: "Sep 2022 to present",
    text: "I lead AI and machine learning products for semiconductor manufacturing, from discovery through production and adoption. I work daily with engineers and data scientists, and built the RAG prototype that started the department’s AI program.",
  },
  {
    company: "Johnson & Johnson",
    role: "Product Owner",
    dates: "Mar 2020 to Aug 2022",
    text: "I was a product owner in the machine learning space, in a regulated medical device environment. I defined requirements and acceptance criteria, and shipped improvements with engineering, compliance and business teams.",
  },
];

export const skills = [
  ["AI systems", "RAG, chunking and retrieval tuning, prompt design, human review and guardrails"],
  ["Machine learning", "XGBoost, feature definition, accuracy thresholds, drift monitoring"],
  ["Product", "Discovery, business cases, PRDs, first-release scope, controlled rollouts, training"],
];

export const education = [
  {
    name: "Post Graduate Program in AI and Machine Learning",
    by: "The University of Texas at Austin",
  },
  { name: "B.S. in Mechanical Engineering", by: "The University of Texas at Arlington" },
];

export const certificates = [
  {
    name: "AWS Certified AI Practitioner, Early Adopter",
    by: "Amazon Web Services",
    link: "https://www.credly.com/badges/eb5bbfd4-bd26-48ff-9395-19b6dcab5fb0/public_url",
  },
  { name: "Certified Scrum Product Owner", by: "Scrum Alliance", link: "https://bcert.me/syjadithd" },
  { name: "Certified Product Manager", by: "PMDojo" },
];
