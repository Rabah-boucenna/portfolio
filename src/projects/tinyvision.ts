import type { Project } from './types';

const project: Project = {
  slug: 'tinyvision',
  title: 'TinyVision',
  domain: 'Compilers',
  line: 'A CNN compiler and inference runtime, written from scratch in C and Python.',
  art: 'A network graph shrinking as the compiler folds batch norms and fuses activations into the convolutions.',
  stack: ['C', 'Python', 'PyTorch', 'NumPy'],
  repo: 'https://github.com/Rabah-boucenna/tinyvision',
  facts: [
    { value: '7', label: 'graph optimization passes' },
    { value: '16', label: 'operators in the C runtime' },
    { value: '<1e-4', label: 'largest difference from PyTorch' },
  ],
  sections: [
  ],
};

export default project;
