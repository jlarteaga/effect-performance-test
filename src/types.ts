export interface Variant {
  name: string;
  description?: string;
  fn: () => void | Promise<void>;
}

export type ComparisonType = 'single' | 'bench';

export type Experiment = {
  name: string;
  description?: string;
  variants: Variant[];
  enabled: boolean;
} & (
  | {
      comparisonType: 'single';
    }
  | {
      comparisonType: 'bench';
      benchmarkTime?: number;
    }
);

export interface BenchResult {
  name: string;
  ops: number;
  margin: number;
  samples: number;
}

export interface SingleResult {
  name: string;
  durationMs: number;
}

export type RunResult = {
  experimentName: string;
  results: BenchResult[] | SingleResult[];
  type: ComparisonType;
};
