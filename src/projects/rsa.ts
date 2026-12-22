import type { Project } from './types';

const project: Project = {
  slug: 'rsa-partial-key-exposure',
  title: 'RSA partial key exposure',
  domain: 'Cryptanalysis',
  line: 'Recovers a full RSA private key from a leaked fraction of its bits.',
  art: 'Attack success rate against leaked bits: zero below the threshold, then every attempt succeeds from 40 bits.',
  stack: ['Python', 'Lattice reduction', 'Number theory', 'Jupyter'],
  repo: 'https://github.com/Rabah-boucenna/rsa-partial-key-exposure',
  ],
};

export default project;
