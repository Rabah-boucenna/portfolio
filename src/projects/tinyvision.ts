import type { Project } from './types';

const project: Project = {
  slug: 'tinyvision',
  title: 'TinyVision',
  domain: 'Compilers',
  line: 'A CNN compiler and inference runtime, written from scratch in C and Python.',
  art: 'Plates of small cubes, one for each 3×3 filter run over my portrait, shrinking to ten outputs. Two plates are lit red.',
  figure: 'The network’s graph before and after the compiler: batch norms are folded and activations fused into the convolutions.',
  stack: ['C', 'Python', 'PyTorch', 'NumPy'],
  repo: 'https://github.com/Rabah-boucenna/tinyvision',
  facts: [
    { value: '7', label: 'graph optimization passes' },
    { value: '16', label: 'operators in the C runtime' },
    { value: '<1e-4', label: 'largest difference from PyTorch' },
  ],
  sections: [
    {
      heading: 'The compiler',
      body: [
        'TinyVision takes a PyTorch model, traces it with torch.fx and turns it into its own graph representation. Seven passes then rewrite that graph: batch norms fold into the convolution before them, activations fuse into the layer that feeds them, dead nodes disappear, and each convolution gets the algorithm that suits its shape.',
        'A memory planner works out how long every activation lives and packs them all into one arena, so the runtime makes a single allocation for activations and reuses it for the whole model.',
      ],
    },
    {
      heading: 'The runtime',
      body: [
        'The result is one binary file that a small C engine loads and executes. There are four convolution kernels: a general one, a depthwise one, a direct 1×1 and an im2col version. The compiler has already chosen between them, so the engine never has to decide.',
      ],
    },
    {
      heading: 'How I know it is right',
      body: [
        'Every stage is compared with PyTorch on the same random input and fails loudly if any value is off by 1e-4 or more. Turning every optimization off gives the same answer, which shows the passes only change speed and memory.',
      ],
    },
  ],
};

export default project;
