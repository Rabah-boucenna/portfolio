import type { Project } from './types';

const project: Project = {
  slug: 'clinical-notes',
  title: 'Medical specialty classification',
  domain: 'NLP',
  line: 'Reads a clinical note and works out which specialty it belongs to.',
  art: 'A long clinical note on a ribbon of paper. The start and end are in black and red, and the middle has faded to blank.',
  figure: 'A long clinical note as a grid of tokens. The start and end are kept and the middle is dropped.',
  stack: ['Python', 'scikit-learn', 'PyTorch', 'Transformers'],
  facts: [
    { value: 'MTSamples', label: 'the dataset of clinical notes' },
    { value: '2', label: 'models fine-tuned: BERT and Bio_ClinicalBERT' },
  ],
  sections: [
    {
      heading: 'Classical first',
      body: [
        'I started with no pretrained models: TF-IDF features over both words and characters, fed to a linear SVM. It clearly beat the baseline and set the bar for everything after it.',
      ],
    },
    {
      heading: 'Then transformers',
      body: [
        'I then fine-tuned BERT and Bio_ClinicalBERT. Notes are often longer than the model can read, so I kept the start and the end and dropped the middle. A class-weighted loss stops the common specialties from drowning out the rare ones, and mixed precision keeps training affordable.',
      ],
    },
  ],
};

export default project;
