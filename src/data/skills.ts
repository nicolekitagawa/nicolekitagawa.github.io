export type Highlight = {text: string; company: string};
export type RelatedSample = {title: string; company: string; href: string};
export type Skill = {
  title: string;
  summary: string;
  tools: string[];
  highlights: Highlight[];
  samples?: RelatedSample[];
};

const SAMPLE = {
  gleanTau: 'https://docs.glean.com/user-guide/glean-tau/',
  supportedLlms: 'https://docs.glean.com/administration/llms',
  accessToken: 'pathname:///pdf/Generate_an_Access_Token.pdf',
  secrets: 'https://drive.google.com/file/d/1yWl_tBZUqyXAEF_r7KxuG0EEGeKhunGF/view',
  istio: 'https://drive.google.com/file/d/1ru1eyjt61v9DI426dulWnBr-q0jB-ouV/view',
  secureGateway: 'https://drive.google.com/file/d/1u7ov7HIxyIpv2l8Qt64gDAOppcbNFa-s/view',
  externalLookup: 'https://dev.splunk.com/enterprise/tutorials/module_externallookup/',
  workload: 'https://drive.google.com/file/d/1Nz9gXeN1VpdHGOAkghhRcpWbs51M37Hz/view',
  health: 'https://drive.google.com/file/d/1AgJehKxO2RQ9DF27ZppanAuwCC0JyHOX/view',
  kvStore: 'https://drive.google.com/file/d/1nQ0h61EfB0gXbDtZLFx9SzZg3GFwaGRD/view',
  accessControls: 'pathname:///pdf/Add_Access_Controls_Using_AclEnabled.pdf',
  helm: 'https://drive.google.com/file/d/1Af5uxF-EVskHv0BamkkSWE4gGaMIbBC7/view',
};

export const skills: Skill[] = [
  {
    title: 'Developer and API documentation',
    summary: 'Docs that developers can trust, verified against the code and the CLI.',
    tools: ['API references', 'Developer guides', 'Sample code', 'Tutorials', 'Release notes'],
    highlights: [
      {company: 'C3 AI', text: 'Wrote API reference and developer docs, keeping endpoints and examples accurate with engineering.'},
      {company: 'Splunk', text: 'Wrote a step-by-step tutorial on extending Splunk Enterprise apps with a custom Python script.'},
    ],
    samples: [
      {company: 'Splunk', title: 'Create an external lookup', href: SAMPLE.externalLookup},
      {company: 'C3 AI', title: 'Generate an Access Token', href: SAMPLE.accessToken},
      {company: 'C3 AI', title: 'Specify a KV Store', href: SAMPLE.kvStore},
      {company: 'C3 AI', title: 'Add Access Controls to a Type Using AclEnabled', href: SAMPLE.accessControls},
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
    samples: [
      {company: 'Glean', title: 'Supported LLMs', href: SAMPLE.supportedLlms},
    ],
  },
  {
    title: 'Information architecture and content strategy',
    summary: 'Organizing docs around what readers are trying to do, and measuring whether it works.',
    tools: ['Information architecture', 'Metrics-driven prioritization', 'User research'],
    highlights: [
      {company: 'Glean', text: 'Rebuilt the admin guide into task-based learning paths, resolving a standing customer complaint about missing context.'},
      {company: 'C3 AI', text: 'Instrumented per-topic feedback and usage metrics and turned them into a prioritized doc backlog.'},
    ],
    samples: [
      {company: 'C3 AI', title: 'C3 AI Helm Chart Overview and Installation', href: SAMPLE.helm},
    ],
  },
  {
    title: 'AI tooling',
    summary: 'Using AI to draft faster and find gaps, with a human fact-check on everything.',
    tools: ['MCP servers', 'AI agent skills', 'AI-assisted drafting'],
    highlights: [
      {company: 'Glean', text: 'Own the docs for Glean Tau, the flagship AI harness, from private beta through GA.'},
      {company: 'Glean', text: 'Encoded the style guide as reusable AI agent skills that enforce style during drafting.'},
      {company: 'Glean', text: 'Built a community site crawler and AI agent that surfaces doc gaps and routes tickets to the owning writer.'},
    ],
    samples: [
      {company: 'Glean', title: 'Glean Tau overview', href: SAMPLE.gleanTau},
    ],
  },
  {
    title: 'UI text and in-product help',
    summary: 'Helping people in the moment, right inside the product.',
    tools: ['UI strings', 'Error messages', 'Tooltips', 'Guided help'],
    highlights: [
      {company: 'Splunk', text: 'Partnered with design and UX on tooltips, guided help, alerts, and error messages.'},
      {company: 'Glean', text: 'Contribute to the platform UI text repository alongside the docs.'},
    ],
    samples: [
      {company: 'Splunk', title: 'Use the Workload dashboard', href: SAMPLE.workload},
      {company: 'Splunk', title: 'Use the Health dashboard', href: SAMPLE.health},
    ],
  },
  {
    title: 'Security and platform administration',
    summary: 'Explaining access control, authentication, and infrastructure clearly and accurately.',
    tools: ['Access control', 'Authentication and IdP', 'Kubernetes and Helm', 'Cloud resources'],
    highlights: [
      {company: 'C3 AI', text: 'Documented access control, authentication, and IdP configuration.'},
      {company: 'C3 AI', text: 'Documented infrastructure deployment, cluster architecture, and cloud resource management with engineering, product, and field teams.'},
    ],
    samples: [
      {company: 'C3 AI', title: 'Generate an Access Token', href: SAMPLE.accessToken},
      {company: 'C3 AI', title: 'Install and Set Up Istio for C3 Agentic AI Platform', href: SAMPLE.istio},
      {company: 'C3 AI', title: 'Create Secrets for Installation and Deployment', href: SAMPLE.secrets},
      {company: 'Splunk', title: 'About the Splunk Secure Gateway security process', href: SAMPLE.secureGateway},
    ],
  },
  {
    title: 'Leadership and collaboration',
    summary: 'Leading projects and helping other writers grow.',
    tools: ['Project leadership', 'Mentoring', 'SME interviews', 'Agile'],
    highlights: [
      {company: 'Splunk', text: 'Led multi-writer documentation projects for product launches, setting scope, priorities, and review cadence.'},
      {company: 'C3 AI', text: 'Mentored three new writers on docs-as-code workflows and developer documentation.'},
      {company: 'Splunk', text: 'Grew from Technical Writer to Senior Staff Technical Writer in under seven years.'},
    ],
  },
];
