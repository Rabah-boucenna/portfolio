import type { Project } from './types';

const project: Project = {
  slug: 'algerian-dinar-forecasting',
  title: 'Algerian dinar forecasting',
  domain: 'Time series',
  line: 'Models and forecasts the dinar’s effective exchange rate, month by month.',
  art: 'The dinar’s exchange rate as a row of gold bars, one a month. The last ten are red, inside a glass fan for the forecast interval.',
  figure: 'The effective exchange rate from 2017 to 2026. In red, the ten months held back and their 95% interval.',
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
    {
      heading: 'Two models',
      body: [
        'The series drifts, so I differenced it once and fitted an ARIMA(1,1,0). It passed every residual check except normality, because of two shocks in April and December 2020.',
        'Adding a COVID-19 intervention term fixed that. The ARIMAX version lowered the AIC from 291.0 to 279.2, and its residuals look normal.',
      ],
    },
    {
      heading: 'The forecast',
      body: [
        'I held back the last ten months. Both models kept all ten inside their 95% interval. ARIMA had the lower average error, at 0.34%, and ARIMAX the lower squared error, so I used ARIMAX for the final forecast.',
      ],
    },
  ],
};

export default project;
