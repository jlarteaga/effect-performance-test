import { Bench } from 'tinybench';
import type { BenchResult, Experiment, RunResult, SingleResult } from './types';

export class Runner {
  async run(experiment: Experiment): Promise<RunResult> {
    console.log(`Running experiment: ${experiment.name}`);
    if (experiment.description) {
      console.log(`Description: ${experiment.description}`);
    }

    if (experiment.comparisonType === 'bench') {
      return this.runBench(experiment);
    } else {
      return this.runSingle(experiment);
    }
  }

  private async runBench(
    experiment: Extract<Experiment, { comparisonType: 'bench' }>
  ): Promise<RunResult> {
    const bench = new Bench({ time: 1000 });

    for (const variant of experiment.variants) {
      bench.add(variant.name, variant.fn);
    }

    await bench.warmup();
    await bench.run();

    const results: BenchResult[] = bench.tasks.map((task) => ({
      name: task.name,
      ops: task.result?.hz ?? 0,
      margin: task.result?.rme ?? 0,
      samples: task.result?.samples.length ?? 0
    }));

    return {
      experimentName: experiment.name,
      results,
      type: 'bench'
    };
  }

  private async runSingle(experiment: Experiment): Promise<RunResult> {
    const results: SingleResult[] = [];

    for (const variant of experiment.variants) {
      const start = performance.now();
      await variant.fn();
      const end = performance.now();
      results.push({
        name: variant.name,
        durationMs: end - start
      });
    }

    return {
      experimentName: experiment.name,
      results,
      type: 'single'
    };
  }

  formatResults(runResult: RunResult): void {
    console.log(`\nResults for ${runResult.experimentName}:`);
    if (runResult.type === 'bench') {
      console.table(runResult.results);
    } else {
      console.table(runResult.results);
    }
    console.log('--------------------------------------------------\n');
  }
}
