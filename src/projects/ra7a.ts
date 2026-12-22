import type { Project } from './types';

const project: Project = {
  slug: 'ra7a',
  title: 'Ra7a',
  domain: 'Mobile app',
  line: 'Connects homeowners with people who can fix, clean or install things.',
  art: 'A phone in a small neighbourhood, showing the Ra7a app asking who you are: a homeowner or a service provider.',
  stack: ['Flutter', 'Dart', 'Node.js'],
  facts: [
    { value: '2', label: 'sides: homeowners and providers' },
    { value: '3', label: 'core flows: request, book, chat' },
  ],
  sections: [
    {
      heading: 'From problem to appointment',
      body: [
        'Ra7a means comfort. The first thing it asks is which side you are on: a homeowner looking for help, or a service provider offering skills.',
        'A homeowner describes what they need, a provider picks up the request, and the two agree on a time without leaving the app. Booking, messaging and request tracking all live in one place.',
        'The app is written in Flutter, with a Node.js back end.',
      ],
    },
  ],
};

export default project;
