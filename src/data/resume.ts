export type Job = {company: string; title: string; dates: string; points: string[]};
export type SkillGroup = {label: string; items: string};

export const summary =
  "I'm a senior technical writer with 8+ years writing documentation and UI text and shaping product features for enterprise software. My work spans API references, developer guides, admin guides, and in-product help. I currently own documentation for Glean's flagship AI harness. I previously wrote for developers at C3 AI and spent nearly seven years at Splunk (a Cisco company), rising from Technical Writer to Senior Staff Technical Writer.";

export const jobs: Job[] = [
  {
    company: 'Glean',
    title: 'Senior Technical Writer',
    dates: 'Mar 2026 – Present',
    points: [
      "Own documentation for Glean Tau, the company's flagship AI harness, across private beta, public beta, and GA, dogfooding the product to keep pace with rapid change.",
      'Authored or significantly revised 470 topics and merged 700+ contributions in six months across the documentation, platform UI text, and documentation utilities repositories.',
      'Built docs automation in Python and React, including components that generate model support tables from source code and a schema log workflow that opens a PR and assigns the original change author as reviewer.',
      'Write and maintain company-wide docs on an open-source-style, docs-as-code contribution model, working in CI/CD pipelines across the docs repository and engineering product repositories.',
      "Set up the Vale linter in CI according to Glean's style guide, catching an average of 8 style errors per topic while filtering out false positives, and encoded the same guide as reusable AI agent skills to enforce style during drafting.",
      'Generate first drafts from the product codebase using AI tooling and MCP servers, then edit, fact-check with SMEs, and publish with the Docusaurus static site generator.',
      "Rebuilt the admin guide's information architecture into task-based learning paths, and built a skill that cross-links prerequisites and admin/user guide counterparts, resolving a standing customer complaint about missing context.",
      'Built a community site crawler and AI agent that surfaces doc gaps from user discussions and routes tickets to the owning writer, and turned user research findings into documentation tickets.',
    ],
  },
  {
    company: 'C3 AI',
    title: 'Senior Technical Writer',
    dates: 'Feb 2025 – Mar 2026',
    points: [
      'Authored API reference and developer documentation, keeping endpoints and examples accurate with engineering.',
      'Documented security (access control, authentication, IdP configuration) and platform administration (infrastructure deployment, cluster architecture, cloud resource management) with engineering, product, and field teams.',
      'Read the codebase before SME interviews, and ran builds and code examples from the CLI to verify real system behavior and catch bugs.',
      'Instrumented per-topic feedback and usage metrics, converting reader signals into a prioritized doc backlog.',
      "Mentored three new writers on docs-as-code workflows and developer documentation, and audited and merged the team's work to platform mainline.",
    ],
  },
  {
    company: 'Splunk (a Cisco company)',
    title: 'Technical Writer → Senior Staff Technical Writer',
    dates: 'Jun 2018 – Jan 2025',
    points: [
      'Authored a step-by-step developer tutorial on extending Splunk Enterprise apps with a custom Python script, covering app configuration and search integration.',
      'Authored documentation and release notes for platform monitoring, edge data-collection hardware, and mobile client cloud encryption on a machine data platform used by enterprise security and IT operations teams.',
      'Led multi-writer documentation projects for product launches, setting scope, priorities, and review cadence with engineering and product managers.',
      'Authored documentation using CSS markup in a content management system.',
      'Partnered with design and UX on in-product education, including tooltips, guided help, alerts, and error messages.',
      'Championed user centricity, actionable content, concision, consistency, and active voice across the documentation team.',
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {label: 'Content types', items: 'API references, developer guides, sample code, admin guides, tutorials, release notes, in-product help, UI strings, error messages'},
  {label: 'Authoring and publishing', items: 'Markdown, MDX, React components, HTML, CSS, XML/DITA, static site generator (Docusaurus), Vale'},
  {label: 'Engineering tools', items: 'Git CLI (GitHub, GitLab, Bitbucket), CI/CD, Python, Bash/Unix, VS Code, Mermaid, Lucidchart, Agile'},
  {label: 'Content strategy', items: 'Information architecture, metrics-driven prioritization, user research'},
  {label: 'AI tooling', items: 'MCP servers, reusable AI agent skills, AI-assisted drafting with human fact-checking'},
];

export const education = {
  school: 'University of California, Davis',
  degree: 'BA Communication, minors in Professional Writing and Managerial Economics',
  dates: '2015 – 2018',
};
