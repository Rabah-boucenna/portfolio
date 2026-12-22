import type { Project } from './types';

const project: Project = {
  slug: 'clinical-notes',
  title: 'Medical specialty classification',
  domain: 'NLP',
  line: 'Reads a clinical note and works out which specialty it belongs to.',
  art: 'A long clinical note as a grid of tokens. The start and end are kept and the middle is dropped.',
  stack: ['Python', 'scikit-learn', 'PyTorch', 'Transformers'],
  facts: [
    { value: 'MTSamples', label: 'the dataset of clinical notes' },
    { value: '2', label: 'approaches: classical and fine-tuned' },
    { value: '2', label: 'models fine-tuned: BERT and Bio_ClinicalBERT' },
  ],
  sections: [
  ],
};

export default project;
