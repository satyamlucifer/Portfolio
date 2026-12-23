export const projectsData = [
  {
    id: 2,
    name: "WhatToBuy",
    tagline: "AI product finder",
    description:
      "Live AI recommendation engine for 39 product types in 5 regions. It switches from Gemini to OpenAI to Claude when a provider fails, repairs cut-off model output, and falls back to a static list if all of them are down.",
    tools: ["Next.js", "TypeScript", "Redis"],
    role: "Designed, built and shipped solo",
    demo: "https://whattobuy.vercel.app/",
    code: "https://github.com/satyamlucifer/whattobuy",
  },
  {
    id: 1,
    name: "PaiPai",
    tagline: "Money manager for India",
    description:
      "Android and web app that reads bank SMS on the device and turns them into double-entry ledger entries, with Google sign-in sync across devices. Covered by 211 unit and 30 browser tests.",
    tools: ["Java", "Next.js", "PostgreSQL"],
    role: "Designed, built and shipped solo",
    demo: "https://getpaipai.vercel.app/",
    code: "https://github.com/satyamlucifer/paipai",
  },
  {
    id: 3,
    name: "DSAFun",
    tagline: "Coding interview practice",
    description:
      "Interview practice platform with 700+ problems organised by pattern, and code execution in a sandboxed Judge0 runner.",
    tools: ["Next.js", "tRPC", "PostgreSQL", "Judge0"],
    role: "Designed, built and shipped solo",
    demo: "https://dsafun-chi.vercel.app/",
    code: "https://github.com/satyamlucifer/dsafun",
  },
];
