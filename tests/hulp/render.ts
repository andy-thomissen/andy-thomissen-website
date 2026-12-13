// Hulp voor componenttests: een Astro-component renderen en de HTML parsen.
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parse, type HTMLElement } from 'node-html-parser';

let container: AstroContainer | undefined;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Component = any;

export async function render(
  component: Component,
  props: Record<string, unknown> = {},
  slots: Record<string, string> = {},
): Promise<HTMLElement> {
  container ??= await AstroContainer.create();
  const html = await container.renderToString(component, { props, slots });
  return parse(html);
}
