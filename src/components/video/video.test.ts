import { describe, it, expect } from 'vitest';
import { render } from '../../../tests/hulp/render';
import VideoFacade from './VideoFacade.astro';
import { voorbeeldBeeld } from '../../lib/voorbeeld';

describe('VideoFacade', () => {
  it('zonder JavaScript: een link naar de video op YouTube, met een duidelijke naam', async () => {
    const r = await render(VideoFacade, {
      youtube: 'https://youtu.be/dQw4w9WgXcQ',
      titel: 'Zo maak ik een tafel',
      taal: 'nl',
    });
    const a = r.querySelector('a.video-knop')!;
    expect(a.getAttribute('href')).toBe('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    expect(a.getAttribute('aria-label')).toBe('Video afspelen: Zo maak ik een tafel');
    expect(r.querySelector('[data-video]')!.getAttribute('data-id')).toBe('dQw4w9WgXcQ');
  });
  it('laadt vooraf niets van YouTube of Google (geen iframe, geen thumbnail)', async () => {
    const r = await render(VideoFacade, {
      youtube: 'dQw4w9WgXcQ',
      titel: 'X',
      taal: 'nl',
      poster: voorbeeldBeeld('werkplaats'),
    });
    expect(r.querySelector('iframe')).toBeNull();
    const bronnen = r
      .querySelectorAll('[src], [srcset]')
      .map((el) => `${el.getAttribute('src')} ${el.getAttribute('srcset')}`);
    expect(bronnen.join(' ')).not.toMatch(/youtube|ytimg|google/);
  });
  it('ongeldige video: rendert niets', async () => {
    expect(
      (await render(VideoFacade, { youtube: 'geen-video', titel: 'X', taal: 'nl' })).querySelector(
        '[data-video]',
      ),
    ).toBeNull();
  });
  it('privacymelding in de taal van de pagina', async () => {
    const r = await render(VideoFacade, { youtube: 'dQw4w9WgXcQ', titel: 'X', taal: 'en' });
    expect(r.querySelector('.video-privacy')!.text).toContain('youtube-nocookie.com');
  });
});
