import type { Project } from './types';

const project: Project = {
  slug: 'football-iq',
  title: 'Football IQ',
  domain: 'Mobile game',
  line: 'A quiz game that finds out how well you really know football.',
  art: 'Three phones on a floodlit pitch, showing the game’s home, modes and leaderboard screens.',
  stack: ['Flutter', 'Dart'],
  repo: 'https://github.com/Rabah-boucenna/football_IQ',
  shots: [
    { src: 'football-home', width: 686, height: 1442, alt: 'Home screen with the player’s level, streak and today’s mystery footballer.', tall: true },
    { src: 'football-play', width: 686, height: 1442, alt: 'List of game modes, from Guess the Player to Guess by Stats.', tall: true },
    { src: 'football-board', width: 686, height: 1442, alt: 'Leaderboard with points and tiers.', tall: true },
  ],
  facts: [
    { value: '6', label: 'game modes' },
    { value: 'Android', label: 'first target platform' },
  ],
  sections: [
    {
      heading: 'The game',
      body: [
        'Name a player from a cropped picture, from the clubs they played for, from their stats, or from clues that get easier one by one. The fewer clues you need, the more points you get. A daily challenge keeps your streak alive.',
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
