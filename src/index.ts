import { ArrayMapExperiment } from './array-map';
import { Engine } from './engine';
import { SimpleRunExperiment } from './simple-run';

const engine = new Engine();

engine.register(ArrayMapExperiment);
engine.register(SimpleRunExperiment);

engine.run().catch(console.error);
