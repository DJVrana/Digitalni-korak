import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import fs from 'node:fs';
import path from 'node:path';

const f = (pkg: string, file: string) => fs.readFileSync(path.resolve('node_modules/@fontsource', pkg, 'files', file));
let fonts: Parameters<typeof satori>[1]['fonts'] | null = null;
function getFonts() {
  if (fonts) return fonts;
  fonts = [
    { name: 'Jakarta', data: f('plus-jakarta-sans', 'plus-jakarta-sans-latin-800-normal.woff'), weight: 800, style: 'normal' },
    { name: 'Jakarta', data: f('plus-jakarta-sans', 'plus-jakarta-sans-latin-ext-800-normal.woff'), weight: 800, style: 'normal' },
    { name: 'Atkinson', data: f('atkinson-hyperlegible-next', 'atkinson-hyperlegible-next-latin-400-normal.woff'), weight: 400, style: 'normal' },
    { name: 'Atkinson', data: f('atkinson-hyperlegible-next', 'atkinson-hyperlegible-next-latin-ext-400-normal.woff'), weight: 400, style: 'normal' },
  ];
  return fonts;
}

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({ type, props: { style, children } });

export async function renderOg(opts: { title: string; kicker: string; footer: string }) {
  const { title, kicker, footer } = opts;
  const size = title.length > 60 ? 54 : title.length > 38 ? 62 : 72;
  const tree = h('div', { width: 1200, height: 630, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: '#0c2550', fontFamily: 'Atkinson', color: '#dbe7f8', position: 'relative' }, [
    h('svg', { position: 'absolute', right: 0, bottom: 0 }, undefined),
    h('div', { display: 'flex', alignItems: 'center', gap: 20 }, [
      {
        type: 'svg',
        props: {
          width: 74, height: 62, viewBox: '0 0 48 40',
          children: [
            { type: 'rect', props: { x: 7, y: 4, width: 34, height: 24, rx: 4, fill: 'none', stroke: '#ffffff', strokeWidth: 3.4 } },
            { type: 'path', props: { d: 'M13.5 22h7.5v-5.5h7.5V11h6', fill: 'none', stroke: '#8cbcff', strokeWidth: 3.4, strokeLinecap: 'round', strokeLinejoin: 'round' } },
            { type: 'path', props: { d: 'M2.5 33.5h43', stroke: '#ffffff', strokeWidth: 3.6, strokeLinecap: 'round' } },
          ],
        },
      },
      h('div', { display: 'flex', flexDirection: 'column' }, [
        h('div', { fontFamily: 'Jakarta', fontWeight: 800, fontSize: 38, color: '#fff' }, 'Digitalni korak'),
        h('div', { fontSize: 22, color: '#b9cdee' }, footer),
      ]),
    ]),
    h('div', { display: 'flex', flexDirection: 'column', maxWidth: 900 }, [
      h('div', { fontSize: 28, color: '#8cbcff', marginBottom: 18 }, kicker),
      h('div', { fontFamily: 'Jakarta', fontWeight: 800, fontSize: size, lineHeight: 1.08, color: '#ffffff', letterSpacing: -1.5 }, title),
    ]),
    h('div', { display: 'flex', fontSize: 26, color: '#b9cdee' }, 'www.digitalnikorak.com'),
    {
      type: 'svg',
      props: {
        width: 420, height: 300, viewBox: '0 0 420 300',
        style: { position: 'absolute', right: -10, bottom: -10 },
        children: [{ type: 'path', props: { d: 'M20 280h120v-90h120v-90h140', fill: 'none', stroke: '#2f7ae5', strokeWidth: 26, strokeLinecap: 'round', strokeLinejoin: 'round', opacity: 0.55 } }],
      },
    },
  ]);
  // ukloni prazni placeholder svg
  (tree.props.children as unknown[]).shift();
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts: getFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
