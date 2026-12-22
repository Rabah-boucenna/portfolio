import type { Project } from './types';

const project: Project = {
  slug: 'algerian-dinar-forecasting',
  title: 'Algerian dinar forecasting',
  domain: 'Time series',
  line: 'Models and forecasts the dinar’s effective exchange rate, month by month.',
  art: 'The dinar’s effective exchange rate from 2017 to 2026: a long fall to 2021, then a recovery.',
  stack: ['R', 'ARIMA', 'ARIMAX', 'Jupyter'],
  repo: 'https://github.com/Rabah-boucenna/Neer_of_-the_Algerian_Dinar',
  facts: [
    { value: '109', label: 'monthly observations' },
    { value: '0.34%', label: 'mean absolute percentage error' },
    { value: '10/10', label: 'test months inside the 95% interval' },
  ],
  sections: [
    {
      heading: 'The series',
      body: [
        'The nominal effective exchange rate measures the dinar against a basket of trading partners instead of one currency. The Bank for International Settlements publishes it monthly. I used January 2017 to January 2026.',
      ],
    },
  ],
};

export default project;
