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
];
