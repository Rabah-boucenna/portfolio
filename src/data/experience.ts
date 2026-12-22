export interface Job {
  company: string;
  role: string;
  from: string;
  to: string;
  place?: string;
  points: string[];
  photos?: { src: string; alt: string; square?: boolean }[];
}

export const jobs: Job[] = [
  {
    company: 'APMC',
    role: 'AI Engineer Intern',
    from: 'Sep 2026',
    to: 'Nov 2026',
    place: 'Algeria',
    points: [
      'Built a full software system for the company. It combines a retrieval augmented generation (RAG) module with optimization algorithms that plan the machines’ work to maximize profit.',
      'Used a YOLO object detection model to find defects in stones.',
    ],
  },
  {
    company: 'Ericsson',
    role: 'Engineering Intern, Telecommunications',
    from: 'Oct 2026',
    to: 'Nov 2026',
    place: 'Algeria',
    points: [
      'Rotated through four departments: radio integration, transmission integration, radio frequency and network optimization.',
      'Followed radio sites from integration to on-air service, then saw how coverage and quality are tuned afterwards.',
      'Worked alongside field and network engineers on large-scale telecom operations.',
    ],
  },
  {
    company: 'SecAI Students Club',
    role: 'Security Manager',
    from: 'ENSIA',
    to: '',
    place: 'Algiers',
    points: ['Leads the club’s security activities and runs security workshops for students.'],
  },
  {
    company: 'Hack & Train',
    role: 'Mentor and security challenge author',
    from: 'SecAI event',
    to: '',
    points: ['Wrote security challenges for the event and mentored the participants.'],
    photos: [
      { src: 'hack-train-wanted', square: true, alt: 'Rabah in pixel sunglasses and a Hack & Train shirt, holding a frame that reads: Wanted, dead or alive, notoriously good looking hacker.' },
      { src: 'hack-train-mentors', alt: 'Rabah, second from left, holding a Hack & Train certificate next to four others.' },
      { src: 'hack-train-group', alt: 'The Hack & Train group on stage with their certificates.' },
    ],
  },
];
