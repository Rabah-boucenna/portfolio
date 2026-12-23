import type { Project } from './types';

const project: Project = {
  slug: 'keyflow',
  title: 'Keyflow',
  domain: 'Web app',
  line: 'A typing trainer that notices which letters you miss and gives you more of them.',
  art: 'A keyboard in front of the Keyflow app at sunset. The keys missed in a sample round stand taller than the rest: O and U glow red, and R, Y and M are orange.',
  stack: ['JavaScript', 'HTML', 'CSS'],
  repo: 'https://github.com/Rabah-boucenna/fast_tyyping',
  shots: [
    { src: 'keyflow-practice', width: 1600, height: 1075, alt: 'Practice screen in the middle of a sample round, with the time left, speed, accuracy and an on-screen keyboard showing the next key.' },
    { src: 'keyflow-results', width: 1600, height: 888, alt: 'Results of the sample round, listing the missed keys and pairs: o five times, u twice, ou twice.' },
  ],
  facts: [
    { value: '~10×', label: 'more practice on your weakest pair' },
    { value: '3', label: 'modes: adaptive, words, quotes' },
    { value: '0', label: 'libraries and servers' },
  ],
  sections: [
    {
      heading: 'Practice what you get wrong',
      body: [
        'Most typing tests give everyone the same random words. Keyflow remembers every key and letter pair you miss, then chooses words that contain them. If you keep missing “ou”, about half of the words have it, compared with about one in twenty in random practice.',
        'Each correct repetition lowers the weight of that pair, so it fades from the drills once your fingers have learned it.',
      ],
    },
    {
      heading: 'A goal to reach',
      body: [
        'You set a starting speed, a target and a date. A bar shows how far along you are, using the average of your last five rounds, and a chart keeps the history.',
        'An on-screen keyboard shows the next key and which finger to use.',
      ],
    },
    {
      heading: 'Nothing to install',
      body: [
        'It is plain HTML, CSS and JavaScript with no build step, so opening one file is enough. History and settings stay in the browser, and nothing you type is sent anywhere.',
      ],
    },
  ],
};

export default project;
