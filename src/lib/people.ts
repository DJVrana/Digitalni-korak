/** Jednostavni ilustrirani likovi za SVG ilustracije (bez stvarnih osoba). */
export interface PersonOpts {
  x: number; y: number; s?: number;
  skin: string; hair: string; shirt: string;
  style?: 'long' | 'short' | 'bun' | 'grey' | 'curly';
  glasses?: boolean; collar?: string;
}
export function person(o: PersonOpts): string {
  const { x, y, s = 1, skin, hair, shirt, style = 'short', glasses = false, collar } = o;
  const ink = '#1b2b47';
  let back = '', front = '';
  if (style === 'long') {
    back = `<path d="M-16 0C-17-18 17-18 16 0L17 24C11 22 10 16 10 6-1 2-10 2-10 6-10 16-11 22-17 24Z" fill="${hair}"/>`;
    front = `<path d="M-14.6 -1C-15-15 15-16 14.6-1 9-9-4-10-14.6-1Z" fill="${hair}"/>`;
  } else if (style === 'bun') {
    back = `<circle cx="0" cy="-17" r="7" fill="${hair}"/>`;
    front = `<path d="M-14.6 0C-15-15 15-16 14.6 0 10-8-9-9-14.6 0Z" fill="${hair}"/>`;
  } else if (style === 'curly') {
    front = `<g fill="${hair}"><circle cx="-10" cy="-8" r="7"/><circle cx="0" cy="-12" r="8"/><circle cx="10" cy="-8" r="7"/><circle cx="-13" cy="0" r="4.5"/><circle cx="13" cy="0" r="4.5"/></g>`;
  } else if (style === 'grey') {
    front = `<path d="M-14.8 1C-16-6-13-12-8-13-3-14 4-14 9-12 14-10 16-5 14.8 1 13-3 11-6 8-7 1-9-6-8-10-6-12-4-14-1-14.8 1Z" fill="${hair}"/>`;
  } else {
    front = `<path d="M-14.6-1C-15-15 15-16 14.6-1 11-7 3-9-3-8.5-8-8-12-5-14.6-1Z" fill="${hair}"/>`;
  }
  const g = glasses
    ? `<g fill="none" stroke="${ink}" stroke-width="1.5"><circle cx="-5.5" cy="0" r="4.4"/><circle cx="5.5" cy="0" r="4.4"/><path d="M-1.1 0h2.2"/></g>`
    : '';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${back}
    <path d="M-31 50C-31 28-19 21 0 21S31 28 31 50Z" fill="${shirt}"/>
    ${collar ? `<path d="M-8 21L0 31 8 21Z" fill="${collar}"/>` : ''}
    <rect x="-5.5" y="10" width="11" height="13" rx="4" fill="${skin}"/>
    <circle cx="0" cy="0" r="14" fill="${skin}"/>
    ${front}
    <circle cx="-5.2" cy="0.5" r="1.6" fill="${ink}"/><circle cx="5.2" cy="0.5" r="1.6" fill="${ink}"/>
    <path d="M-4.8 6Q0 9.6 4.8 6" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>
    ${g}
  </g>`;
}
