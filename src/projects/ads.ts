import type { Project } from './types';

const project: Project = {
  slug: 'ads-algeria',
  title: 'Ads Algeria',
  domain: 'Web platform',
  line: 'Where Algerian companies find advertising agencies and book billboards.',
  art: 'A billboard over a city at night, showing the platform’s sign-in page.',
  stack: ['React', 'Next.js', 'Node.js', 'MongoDB'],
  repo: 'https://github.com/Rabah-boucenna/Ads_algeria',
  shots: [
    { src: 'ads-login', width: 1211, height: 908, alt: 'Sign-in page with a switch between company and agency accounts.' },
  ],
  facts: [
    { value: '3', label: 'account types: company, agency, admin' },
    { value: '4', label: 'booking states, from pending to completed' },
  ],
  sections: [
    {
      heading: 'Two sides of a market',
      body: [
        'Agencies publish their billboards and services. Companies search by category and location, then send a booking request that the agency accepts or rejects. Each side has its own dashboard, and admins verify accounts.',
      ],
    },
    {
      heading: 'How we built it',
      body: [
        'The front end is Next.js and the back end is an Express REST API on MongoDB, with token-based sign-in. We worked as an agile team in two-week sprints.',
      ],
    },
  ],
};

export default project;
