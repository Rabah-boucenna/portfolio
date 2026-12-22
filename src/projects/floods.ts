import type { Project } from './types';

const project: Project = {
  slug: 'floods-data-pipeline',
  title: 'Floods data pipeline',
  domain: 'Data engineering',
  line: 'Pulls several flood data sources into one dataset that is ready to analyse.',
  art: 'A river running through stepped terrain. The ground at the water’s edge is red.',
  stack: ['Python', 'ETL', 'Data integration'],
  facts: [],
  sections: [
    {
      heading: 'One dataset from many',
      body: [
        'Flood records come from different places and rarely agree on format. This pipeline ingests each source, brings the records into a common shape and merges them, so the analysis can start from a single clean dataset.',
      ],
    },
  ],
};

export default project;
