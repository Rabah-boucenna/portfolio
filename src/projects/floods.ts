import type { Project } from './types';

const project: Project = {
  slug: 'floods-data-pipeline',
  title: 'Floods data pipeline',
  domain: 'Data engineering',
  line: 'Pulls several flood data sources into one dataset that is ready to analyse.',
  art: 'Several differently shaped sources flowing into one regular table.',
  stack: ['Python', 'ETL', 'Data integration'],
  facts: [
    { value: 'Many', label: 'sources, each with its own format' },
    { value: '1', label: 'unified dataset at the end' },
  ],
  sections: [
  ],
};

export default project;
