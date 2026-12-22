import type { Project } from './types';

const project: Project = {
  slug: 'the-room',
  title: 'The room',
  domain: '3D web',
  line: 'My previous portfolio: a gamer’s bedroom you scroll through in 3D.',
  art: 'A small 3D bedroom with a desk, a bed and shelves, lit in red and violet.',
  stack: ['JavaScript', 'Three.js', 'CSS'],
  live: 'https://rabah-boucenna-portfolio.vercel.app/',
  facts: [
    { value: '1', label: 'HTML file' },
    { value: 'Day / night', label: 'lighting for the whole scene' },
  ],
  sections: [
    {
      heading: 'A room instead of a page',
      body: [
        'The room opens from a closed box as you scroll, and the camera moves around it while the text goes by. The scene refits itself every frame into whatever space the text leaves free, so the two never overlap.',
      ],
    },
  ],
};

export default project;
