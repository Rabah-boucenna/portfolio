import type { Project } from './types';

const project: Project = {
  slug: 'algerie-telecom-complaints',
  title: 'Algérie Télécom complaints',
  domain: 'Data mining',
  line: 'Groups customer complaints and suggests what to do about each one.',
  art: 'The complaint form on a screen, next to bars of complaints by channel and urgency. The call centre’s bars are red and tallest.',
  figure: 'Complaints by channel and urgency. The call centre handles far more than any other channel.',
  stack: ['Python', 'scikit-learn', 'NLP', 'Flask'],
  repo: 'https://github.com/Rabah-boucenna/Customer-Analysis-Mining-',
  shots: [
    { src: 'telecom-form', width: 1027, height: 1070, alt: 'The complaint form in Arabic and French, filled in with a slow internet complaint from Algiers.' },
  ],
  facts: [
    { value: '100k', label: 'complaints analysed' },
    { value: '81.5%', label: 'accuracy on the suggested action' },
    { value: '0.81', label: 'silhouette score of the clusters' },
  ],
  sections: [
    {
      heading: 'Finding the groups',
      body: [
        'I compared four clustering algorithms on the same features: k-means, Gaussian mixtures, BIRCH and mini-batch k-means. BIRCH separated the complaints best and split them into six groups.',
      ],
    },
    {
      heading: 'Suggesting an action',
      body: [
        'A random forest reads a complaint and picks the next step, such as sending a technician, checking a bill or confirming an appointment. It gets 81.5% of the test set right.',
      ],
    },
    {
      heading: 'Putting it to work',
      body: [
        'The model sits behind a small Flask API with a web form. Complaints written in Arabic or Darija are translated to French first, and every answer comes with a confidence score.',
      ],
    },
  ],
};

export default project;
