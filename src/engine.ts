import { Runner } from './runner';
import type { Experiment } from './types';

export class Engine {
  private experiments: Experiment[] = [];
  private runner = new Runner();

  register(experiment: Experiment) {
    this.experiments.push(experiment);
  }

  async run() {
    const enabledExperiments = this.experiments.filter((e) => e.enabled);

    if (enabledExperiments.length === 0) {
      console.log('No experiments enabled.');
      return;
    }

    for (const experiment of enabledExperiments) {
      const result = await this.runner.run(experiment);
      this.runner.formatResults(result);
    }
  }
}
