import { FirstLetterUpperPipe } from './first-letter-upper';

describe('FirstLetterUpperPipe', () => {
  const pipe = new FirstLetterUpperPipe();

  it('uppercases only the first letter', () => {
    expect(pipe.transform('hello world')).toBe('Hello world');
  });

  it('handles one-letter and empty strings', () => {
    expect(pipe.transform('a')).toBe('A');
    expect(pipe.transform('')).toBe('');
  });
});

describe('FirstLetterUpperPipe with no value', () => {
  it('returns an empty string for null and undefined', () => {
    const pipe = new FirstLetterUpperPipe();

    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
  });
});
