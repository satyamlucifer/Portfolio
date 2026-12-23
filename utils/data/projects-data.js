export const projectsData = [
  {
    id: 1,
    name: "PaiPai",
    tagline: "Personal finance app",
    description:
      "Offline-first Android and web app that turns bank SMS into double-entry ledger entries. SMS is parsed on the device for privacy, data syncs across devices with Google sign-in, and the code is covered by 211 unit and 30 browser tests.",
    tools: ["Java", "Android", "Next.js", "PostgreSQL"],
    role: "Designed, built and shipped solo",
    demo: "https://getpaipai.vercel.app/",
    code: "https://github.com/satyamlucifer/paipai",
  },
  {
    id: 2,
    name: "WhatToBuy",
    tagline: "AI shopping assistant",
    description:
      "Live AI product finder covering 39 product types across 5 regions. It fails over between Gemini, OpenAI and Claude, recovers truncated AI responses, and falls back to a curated catalogue if every provider is down.",
    tools: ["Next.js", "TypeScript", "Redis", "LLM APIs"],
    role: "Designed, built and shipped solo",
    demo: "https://whattobuy.vercel.app/",
    code: "https://github.com/satyamlucifer/whattobuy",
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
