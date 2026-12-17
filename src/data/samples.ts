export type Sample = {title: string; href: string; note?: string};
export type SampleGroup = {type: string; blurb: string; items: Sample[]};

export const sampleGroups: SampleGroup[] = [
  {
    type: 'Task',
    blurb: 'Step-by-step procedures that help readers complete a task.',
    items: [
      {title: 'Generate an Access Token', href: 'https://drive.google.com/file/d/1QlhX0V-HeSmLrqKChHhHWoB3MByuuGvD/view'},
      {title: 'Install and Set Up Istio for C3 Agentic AI', href: 'https://drive.google.com/file/d/1ru1eyjt61v9DI426dulWnBr-q0jB-ouV/view'},
      {title: 'Create Secrets for Installation and Deployment', href: 'https://drive.google.com/file/d/1yWl_tBZUqyXAEF_r7KxuG0EEGeKhunGF/view'},
    ],
  },
  {
    type: 'Tutorial',
    blurb: 'A hands-on developer tutorial, published on the Splunk developer portal.',
    items: [
      {title: 'Create an external lookup', href: 'https://dev.splunk.com/enterprise/tutorials/module_externallookup/', note: 'entire module'},
    ],
  },
  {
    type: 'Overview',
    blurb: 'Getting-started and installation content that orients a reader.',
    items: [
      {title: 'C3 AI Helm Chart Overview and Installation', href: 'https://drive.google.com/file/d/1Af5uxF-EVskHv0BamkkSWE4gGaMIbBC7/view'},
      {title: 'Glean Tau overview', href: 'https://docs.glean.com/user-guide/glean-tau/'},
    ],
  },
  {
    type: 'Concept',
    blurb: 'Explanations of how and why a system works.',
    items: [
      {title: 'About the Splunk Secure Gateway security process', href: 'https://drive.google.com/file/d/1u7ov7HIxyIpv2l8Qt64gDAOppcbNFa-s/view'},
      {title: 'Specify a KV Store', href: 'https://drive.google.com/file/d/1nQ0h61EfB0gXbDtZLFx9SzZg3GFwaGRD/view'},
    ],
  },
  {
    type: 'Reference',
    blurb: 'In-product reference for dashboards and UI features.',
    items: [
      {title: 'Use the Workload Dashboard', href: 'https://drive.google.com/file/d/1Nz9gXeN1VpdHGOAkghhRcpWbs51M37Hz/view'},
      {title: 'Use the Health Dashboard', href: 'https://drive.google.com/file/d/1AgJehKxO2RQ9DF27ZppanAuwCC0JyHOX/view'},
    ],
  },
];
