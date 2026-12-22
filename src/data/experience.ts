export interface Job {
  company: string;
  role: string;
  from: string;
  to: string;
  place: string;
  points: string[];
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
];
