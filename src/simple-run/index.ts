import type { Experiment } from '../types';

export const SimpleRunExperiment: Experiment = {
  name: 'Simple Single Run',
  description: 'Just a single run comparison',
  comparisonType: 'single',
  enabled: true,
  variants: [
    {
      name: 'Timeout 10ms',
      fn: async () => await new Promise((resolve) => setTimeout(resolve, 10))
    },
    {
      name: 'Timeout 20ms',
      fn: async () => await new Promise((resolve) => setTimeout(resolve, 20))
    }
  ]
};
