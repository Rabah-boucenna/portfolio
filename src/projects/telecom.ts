import type { Project } from './types';

const project: Project = {
  slug: 'algerie-telecom-complaints',
  title: 'Algérie Télécom complaints',
  domain: 'Data mining',
  line: 'Groups customer complaints and suggests what to do about each one.',
  art: 'Complaints by channel and urgency. The call centre handles far more than any other channel.',
  stack: ['Python', 'scikit-learn', 'NLP', 'Flask'],
  repo: 'https://github.com/Rabah-boucenna/Customer-Analysis-Mining-',
  facts: [
    { value: '100k', label: 'complaints analysed' },
    { value: '81.5%', label: 'accuracy on the suggested action' },
    { value: '0.81', label: 'silhouette score of the clusters' },
  ],
  sections: [
  ],
};

export default project;
