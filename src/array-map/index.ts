import { map, range } from 'effect/Array';
import type { Experiment } from '../types';

const size = 100_000;
const data = range(1, size);

export const ArrayMapExperiment: Experiment = {
  name: 'Array Map',
  description: `Mapping over ${size} elements`,
  comparisonType: 'bench',
  enabled: true,
  variants: [
    {
      name: 'Native JS',
      description: 'Using Array.prototype.map',
      fn: () => {
        data.map((n) => n * 2);
      }
    },
    {
      name: 'Effect Array',
      description: 'Using Effect Array.map',
      fn: () => {
        map(data, (n) => n * 2);
      }
    }
  ]
};
