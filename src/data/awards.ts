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
    place: '3rd',
    event: 'ExAI Datathon',
    team: 'Team Gold and Radium',
    date: 'December 2026',
    text: 'Four days of real industrial problems at the Algerian Petroleum Institute in Boumerdès, organized by the ENSIA Tech Community and sponsored by Sonatrach.',
    image: 'exai',
    width: 900,
    height: 654,
    alt: 'Rabah and his team on stage with their certificates and the third place trophy.',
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
