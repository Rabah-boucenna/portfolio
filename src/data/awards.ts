export interface Award {
  place: string;
  event: string;
  team?: string;
  date: string;
  text: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  /** A second, square photo shown next to the first. */
  extra?: { image: string; width: number; height: number; alt: string };
}

export const awards: Award[] = [
  {
    place: '1st',
    event: 'Odyssea Datathon',
    team: 'Team Poseidon',
    date: 'October 2026',
    text: 'Three Kaggle challenges during World AI Week, and we topped all three leaderboards: forecasting water levels on the Rhine, planning barge routes and loads from those forecasts, and breast cancer models that hold up in hospitals they never trained on.',
    image: 'odyssea',
    width: 818,
    height: 578,
    alt: 'Certificate of achievement for first place in Odyssea, presented to Rabah Boucenna.',
  },
  {
    place: '1st',
    event: 'CipherQuest',
    team: 'Playing as swordv3',
    date: '2026',
    text: 'First place in the security event run by SecAI, with 1940 points. Second place finished on 1731.',
    image: 'cipherquest',
    width: 716,
    height: 716,
    alt: 'Security winners poster: swordv3 on the tallest pillar with 1940 points, ahead of 1731 and 1651.',
  },
  {
    place: '3rd',
    event: 'ExAI Datathon',
    team: 'Team Gold and Radium',
    date: 'December 2026',
    text: 'Four days of real industrial problems at the Algerian Petroleum Institute in Boumerdès, organized by the ENSIA Tech Community and sponsored by Sonatrach.',
    image: 'exai',
    width: 900,
    height: 654,
    alt: 'Rabah and his team on stage with their certificates and the third place trophy.',
    extra: { image: 'exai-rabah', width: 900, height: 870, alt: 'Rabah in front of the ExAI 2026 screen.' },
  },
  {
    place: '3rd',
    event: 'ETCODE3',
    date: '2025',
    text: 'Third place as a team in the coding competition’s 2025 edition.',
    image: 'etcode',
    width: 856,
    height: 848,
    alt: 'Rabah and two teammates wearing medals and holding a large third place cheque.',
  },
];
