import { describe, it, expect } from 'vitest';
import { youtubeId } from './youtube';

describe('youtubeId', () => {
  it.each([
    ['dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
    ['https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
    ['https://youtu.be/dQw4w9WgXcQ?t=12', 'dQw4w9WgXcQ'],
    ['https://www.youtube.com/shorts/dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
    ['https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
  ])('haalt de ID uit %s', (invoer, id) => expect(youtubeId(invoer)).toBe(id));
  it.each(['', 'https://vimeo.com/123', 'kort', 'https://www.youtube.com/watch?v=te-kort'])(
    'geeft null voor %s',
    (invoer) => expect(youtubeId(invoer)).toBeNull(),
  );
});
