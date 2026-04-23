import { Effect } from 'effect';
import { describe, expect, it, vi } from 'vitest';
import { program } from './index';

describe('Main Program', () => {
  it('should log "Hello world!"', async () => {
    const consoleMock = vi
      .spyOn(console, 'log')
      .mockImplementation(() => undefined);
    await Effect.runPromise(program);
    expect(consoleMock).toHaveBeenCalledWith('Hello world!');
  });
});
