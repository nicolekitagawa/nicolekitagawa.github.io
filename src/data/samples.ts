export type Sample = {title: string; href: string; note?: string};
export type SampleGroup = {type: string; blurb: string; items: Sample[]};

export const sampleGroups: SampleGroup[] = [
  {
    type: 'Task',
    blurb: 'Step-by-step procedures that get a reader from start to done.',
    items: [
      {title: 'Generate an Access Token', href: 'https://drive.google.com/file/d/1QlhX0V-HeSmLrqKChHhHWoB3MByuuGvD/view'},
      {title: 'Create Secrets for Installation and Deployment', href: 'https://drive.google.com/file/d/1yWl_tBZUqyXAEF_r7KxuG0EEGeKhunGF/view'},
      {title: 'Install and Set Up Istio for C3 Agentic AI', href: 'https://drive.google.com/file/d/1ru1eyjt61v9DI426dulWnBr-q0jB-ouV/view'},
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
    type: 'Tutorial',
    blurb: 'Guided, hands-on learning modules.',
    items: [
      {title: 'Create an external lookup', href: 'https://dev.splunk.com/enterprise/tutorials/module_externallookup/', note: 'entire module'},
    ],
  },
  {
    type: 'Reference',
    blurb: 'Look-up material for product features and UI.',
    items: [
      {title: 'Use the Workload Dashboard', href: 'https://drive.google.com/file/d/1Nz9gXeN1VpdHGOAkghhRcpWbs51M37Hz/view'},
      {title: 'Use the Health Dashboard', href: 'https://drive.google.com/file/d/1AgJehKxO2RQ9DF27ZppanAuwCC0JyHOX/view'},
    ],
  },
  {
    type: 'Overview',
    blurb: 'High-level introductions that orient a reader.',
    items: [
      {title: 'C3 AI Helm Chart Overview and Installation', href: 'https://drive.google.com/file/d/1Af5uxF-EVskHv0BamkkSWE4gGaMIbBC7/view'},
    ],
  },
];
