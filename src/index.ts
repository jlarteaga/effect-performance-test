import { BunRuntime } from '@effect/platform-bun';
import { Console } from 'effect';

export const program = Console.log('Hello world!');

program.pipe(BunRuntime.runMain);
