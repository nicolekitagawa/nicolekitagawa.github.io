export type Highlight = {text: string; company: string; href?: string};
export type Skill = {
  title: string;
  summary: string;
  tools: string[];
  highlights: Highlight[];
};

const SAMPLE = {
  accessToken: 'https://drive.google.com/file/d/1QlhX0V-HeSmLrqKChHhHWoB3MByuuGvD/view',
  secrets: 'https://drive.google.com/file/d/1yWl_tBZUqyXAEF_r7KxuG0EEGeKhunGF/view',
  istio: 'https://drive.google.com/file/d/1ru1eyjt61v9DI426dulWnBr-q0jB-ouV/view',
  secureGateway: 'https://drive.google.com/file/d/1u7ov7HIxyIpv2l8Qt64gDAOppcbNFa-s/view',
  externalLookup: 'https://dev.splunk.com/enterprise/tutorials/module_externallookup/',
  workload: 'https://drive.google.com/file/d/1Nz9gXeN1VpdHGOAkghhRcpWbs51M37Hz/view',
  helm: 'https://drive.google.com/file/d/1Af5uxF-EVskHv0BamkkSWE4gGaMIbBC7/view',
};

export const skills: Skill[] = [
  {
    title: 'Developer and API documentation',
    summary: 'Docs that developers can trust, verified against the code and the CLI.',
    tools: ['API references', 'Developer guides', 'Sample code', 'Tutorials', 'Release notes'],
    highlights: [
      {company: 'C3 AI', text: 'Wrote API reference and developer docs, keeping endpoints and examples accurate with engineering.'},
      {company: 'Splunk', text: 'Wrote a step-by-step tutorial on extending Splunk Enterprise apps with a custom Python script.', href: SAMPLE.externalLookup},
      {company: 'C3 AI', text: 'Generate an Access Token, a task topic for developers.', href: SAMPLE.accessToken},
    ],
  },
  {
    title: 'Docs-as-code and automation',
    summary: 'Treating docs like software, with Git, CI/CD, linting, and generated content.',
    tools: ['Markdown', 'MDX', 'React', 'Docusaurus', 'Git', 'CI/CD', 'Python', 'Vale'],
    highlights: [
      {company: 'Glean', text: 'Authored or significantly revised 470 topics and merged 700+ contributions in six months.'},
      {company: 'Glean', text: 'Built Python and React automation that generates model support tables from source code, plus a schema log workflow that opens a PR and assigns the change author as reviewer.'},
      {company: 'Glean', text: 'Set up the Vale linter in CI to match the style guide, catching about 8 style errors per topic.'},
    ],
  },
  {
    title: 'AI tooling',
    summary: 'Using AI to draft faster and find gaps, with a human fact-check on everything.',
    tools: ['MCP servers', 'AI agent skills', 'AI-assisted drafting'],
    highlights: [
      {company: 'Glean', text: 'Own the docs for Glean Tao, the flagship AI harness, from private beta through GA.'},
      {company: 'Glean', text: 'Encoded the style guide as reusable AI agent skills that enforce style during drafting.'},
      {company: 'Glean', text: 'Built a community site crawler and AI agent that surfaces doc gaps and routes tickets to the owning writer.'},
    ],
  },
  {
    title: 'Information architecture and content strategy',
    summary: 'Organizing docs around what readers are trying to do, and measuring whether it works.',
    tools: ['Information architecture', 'Metrics-driven prioritization', 'User research'],
    highlights: [
      {company: 'Glean', text: 'Rebuilt the admin guide into task-based learning paths, resolving a standing customer complaint about missing context.'},
      {company: 'C3 AI', text: 'Instrumented per-topic feedback and usage metrics and turned them into a prioritized doc backlog.'},
      {company: 'C3 AI', text: 'C3 AI Helm Chart Overview and Installation, an overview that orients readers before they start.', href: SAMPLE.helm},
    ],
  },
  {
    title: 'Security and platform administration',
    summary: 'Explaining access control, authentication, and infrastructure clearly and accurately.',
    tools: ['Access control', 'Authentication and IdP', 'Kubernetes and Helm', 'Cloud resources'],
    highlights: [
      {company: 'C3 AI', text: 'Documented access control, authentication, IdP configuration, and infrastructure deployment.'},
      {company: 'C3 AI', text: 'Install and Set Up Istio for C3 Agentic AI.', href: SAMPLE.istio},
      {company: 'C3 AI', text: 'Create Secrets for Installation and Deployment.', href: SAMPLE.secrets},
      {company: 'Splunk', text: 'About the Splunk Secure Gateway security process.', href: SAMPLE.secureGateway},
    ],
  },
  {
    title: 'UI text and in-product help',
    summary: 'Helping people in the moment, right inside the product.',
    tools: ['UI strings', 'Error messages', 'Tooltips', 'Guided help'],
    highlights: [
      {company: 'Splunk', text: 'Partnered with design and UX on tooltips, guided help, alerts, and error messages.'},
      {company: 'Glean', text: 'Contribute to the platform UI text repository alongside the docs.'},
      {company: 'C3 AI', text: 'Use the Workload Dashboard, a reference for a product UI.', href: SAMPLE.workload},
    ],
  },
  {
    title: 'Leadership and collaboration',
    summary: 'Leading projects and helping other writers grow.',
    tools: ['Project leadership', 'Mentoring', 'SME interviews', 'Agile'],
    highlights: [
      {company: 'Splunk', text: 'Led multi-writer documentation projects for product launches, setting scope, priorities, and review cadence.'},
      {company: 'C3 AI', text: 'Mentored three new writers on docs-as-code workflows and developer documentation.'},
      {company: 'Splunk', text: 'Grew from Technical Writer to Senior Staff Technical Writer over seven years.'},
    ],
  },
];
