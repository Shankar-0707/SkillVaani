const paths = {
  logo: 'M2 10v5m5-10v14m5-17v20m5-15v10m5-7v5',
  mic: 'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 11v1a7 7 0 0 0 14 0v-1M12 19V22',
  home: 'M3 10L12 3 21 10V21H15V14H9V21H3Z',
  play: 'M7 4L20 12 7 20Z',
  list: 'M4 5h16M4 12h16M4 19h16',
  arrow: 'M4 12H20M13 5L20 12 13 19',
  stop: 'M6 6h12v12H6Z',
  pause: 'M7 5h3v14H7ZM14 5h3v14h-3Z',
  plus: 'M12 3V21M3 12H21',
  check: 'M3 12L9 18 21 5',
  scan: 'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15M3 12H21',
};
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={name === 'logo' ? 3 : 1.9}
      strokeLinejoin="round"
      strokeLinecap="round"
      fill={name === 'play' || name === 'stop' || name === 'pause' ? 'currentColor' : 'none'}
    >
      <path d={paths[name]} />
    </svg>
  );
}
