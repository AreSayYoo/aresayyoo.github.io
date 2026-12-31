// AI work copy. Keep this generic: no employer, customer, or internal system names.
// Do not add an agent count unless Matt asks for one. The security health
// figures below are the only metrics currently approved for the site.
export const aiSection = {
  eyebrow: "Biggest differentiator",
  title: "Building with AI",
  intro:
    "I design and run AI systems that coordinate work, support people, and ship software. This is the practice I am taking into an AI Engineer role.",
  cards: [
    {
      id: "agents",
      title: "Agent team",
      impact: "A consolidated team of specialized agents, coordinated by an executive team.",
      // TODO: Add a current agent count here later if you want that figure public again.
      body: "I design and run a consolidated team of specialized AI agents. An executive team coordinates priorities, with additional agents for operations, analytics, and coaching.",
    },
    {
      id: "support",
      title: "Support-ticket assistant",
      impact: "New tickets get knowledge-base guidance, without duplicate comments.",
      body: "An AI assistant watches a help desk for new tickets and adds internal guidance comments drawn from a product knowledge base I curated. Tickets that already have guidance are skipped.",
    },
    {
      id: "security",
      title: "Security agent",
      impact: "Site health moved from as low as 5/100 to 94+/100.",
      body: "An AI security agent inventories my GitHub-hosted sites, scans them for dependency, secret, and header issues, opens fix pull requests through cloud coding agents for my review, and keeps a security dashboard updated weekly.",
    },
    {
      id: "knowledge",
      title: "Knowledge bases for retrieval",
      impact: "Support guidance is structured so AI can retrieve it.",
      body: "I build knowledge bases organized for AI retrieval, so assistants can pull the right product guidance when a ticket needs it.",
    },
    {
      id: "coding",
      title: "AI-assisted development",
      impact: "Cloud coding agents plan, build, test, and open PRs. I review and merge.",
      body: "I ship features and fixes by directing cloud coding agents. They plan the change, run builds and tests, and open pull requests while I review the work and merge.",
    },
    {
      id: "practice",
      title: "Daily AI engineering practice",
      impact: "System design and software engineering, practiced with coaching agents.",
      body: "I practice AI engineering and system design daily, using AI coaching agents for system design and software engineering.",
    },
  ],
  publicNote:
    "Public GitHub work includes ClearMic, which runs local RNNoise noise suppression on-device.",
};
