import { slugify } from '../../utils/slugify';

describe('slugify()', () => {
  it('should convert string to URL-friendly slug', () => {
    const result = slugify('Hello World!');
    expect(result).toBe('hello-world');
  });

  it('should handle empty string', () => {
    expect(slugify('')).toBe('');
  });
});
