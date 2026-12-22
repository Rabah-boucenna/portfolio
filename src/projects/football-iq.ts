import type { Project } from './types';

const project: Project = {
  slug: 'football-iq',
  title: 'Football IQ',
  domain: 'Mobile game',
  line: 'A quiz game that finds out how well you really know football.',
  art: 'The Football IQ badge over a floodlit stadium.',
  stack: ['Flutter', 'Dart'],
  repo: 'https://github.com/Rabah-boucenna/football_IQ',
  facts: [
    { value: '5', label: 'ways to play' },
    { value: 'Android', label: 'first target platform' },
  ],
  sections: [
    {
      heading: 'The game',
      body: [
        'Name a player from a silhouette, from the clubs they played for, from their stats, or from clues that get easier one by one. The fewer clues you need, the more points you get. A daily challenge keeps your streak alive.',
      ],
    },
    {
      heading: 'Where it stands',
      body: [
        'The game is in active development. The quiz modes, scoring, profiles and achievements come first. Online leaderboards and a real back end are next.',
      ],
    },
  ],
};

export default project;
