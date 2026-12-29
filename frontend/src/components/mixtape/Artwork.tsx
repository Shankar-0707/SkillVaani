import { useId } from 'react';
export type Tape = { side: 'A' | 'B'; volume: number };
export function Cassette({ side, volume, embedded }: Tape & { embedded?: boolean }) {
  return (
    <svg
      width={embedded ? 250 : undefined}
      height={embedded ? 144 : undefined}
      className="tape"
      viewBox="0 0 250 144"
      aria-hidden="true"
    >
      <g fill="#111c25" stroke="#111c25" strokeWidth="3">
        <rect x="5" y="5" width="240" height="134" rx="9" />
        <rect x="14" y="15" width="222" height="88" rx="7" fill="#ffecc1" />
        <path d="M16 65H234V100H16Z" fill="#f04620" stroke="none" />
        <path d="M16 73H234M16 85H234M16 97H234" stroke="#ffecc1" strokeWidth="4" />
        <rect x="52" y="47" width="146" height="49" rx="22" />
        <rect x="92" y="62" width="66" height="18" rx="3" fill="#ffbc32" />
        <path d="M100 64h18v14h-18zM140 64h10v14h-10z" />
        <path d="M41 136L54 109H196L209 136Z" fill="#465057" />
        <path d="M52 37H218" strokeWidth="2" />
        <text x="53" y="33" fontFamily="monospace" fontWeight="bold" fontSize="12" stroke="none">
          SV / VOL. {String(volume).padStart(2, '0')} • STEREO
        </text>
        <text x="25" y="43" fontFamily="Arial" fontSize="24" stroke="none" fontWeight="900">
          {side}
        </text>
        <g transform="translate(75 71)">
          <g className="reel">
            <circle r="15" fill="#fff2cf" />
            <circle r="9" stroke="#ffeed4" strokeWidth="4" strokeDasharray="4 5.42" />
          </g>
        </g>
        <g transform="translate(175 71)">
          <g className="reel">
            <circle r="15" fill="#fff2cf" />
            <circle r="9" stroke="#ffeed4" strokeWidth="4" strokeDasharray="4 5.42" />
          </g>
        </g>
        <circle cx="65" cy="125" r="5" />
        <circle cx="185" cy="125" r="5" />
        <circle cx="94" cy="120" r="6" />
        <circle cx="156" cy="120" r="6" />
      </g>
    </svg>
  );
}
export function Boombox({ side, volume }: Tape) {
  const prefix = 'sv' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg viewBox="0 0 680 465" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={prefix + 'mesh'} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.25" fill="#000" fillOpacity=".54" />
        </pattern>
        <pattern id={prefix + 'spokes'} width="4" height="5" patternUnits="userSpaceOnUse">
          <rect width="4" height="5" fill="#262730" />
          <path d="M0 0V5" stroke="#ac8d6c" strokeWidth="1.8" />
        </pattern>
        <pattern id={prefix + 'dust'} width="5" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="1.2" fill="#6d2218" opacity=".28" />
        </pattern>
      </defs>
      <g transform="translate(330 224)">
        <path transform="rotate(0)" d="M-13 -23L-20 -178 14 -193Z" fill="#ffb625" />
        <path transform="rotate(15)" d="M-13 -23L-20 -189 14 -209Z" fill="#ffb625" />
        <path transform="rotate(30)" d="M-13 -23L-20 -200 14 -225Z" fill="#ffb625" />
        <path transform="rotate(45)" d="M-13 -23L-20 -211 14 -193Z" fill="#ffb625" />
        <path transform="rotate(60)" d="M-13 -23L-20 -222 14 -209Z" fill="#ffb625" />
        <path transform="rotate(75)" d="M-13 -23L-20 -178 14 -225Z" fill="#ffb625" />
        <path transform="rotate(90)" d="M-13 -23L-20 -189 14 -193Z" fill="#ffb625" />
        <path transform="rotate(105)" d="M-13 -23L-20 -200 14 -209Z" fill="#ffb625" />
        <path transform="rotate(120)" d="M-13 -23L-20 -211 14 -225Z" fill="#ffb625" />
        <path transform="rotate(135)" d="M-13 -23L-20 -222 14 -193Z" fill="#ffb625" />
        <path transform="rotate(150)" d="M-13 -23L-20 -178 14 -209Z" fill="#ffb625" />
        <path transform="rotate(165)" d="M-13 -23L-20 -189 14 -225Z" fill="#ffb625" />
        <path transform="rotate(180)" d="M-13 -23L-20 -200 14 -193Z" fill="#ffb625" />
        <path transform="rotate(195)" d="M-13 -23L-20 -211 14 -209Z" fill="#ffb625" />
        <path transform="rotate(210)" d="M-13 -23L-20 -222 14 -225Z" fill="#ffb625" />
        <path transform="rotate(225)" d="M-13 -23L-20 -178 14 -193Z" fill="#ffb625" />
        <path transform="rotate(240)" d="M-13 -23L-20 -189 14 -209Z" fill="#ffb625" />
        <path transform="rotate(255)" d="M-13 -23L-20 -200 14 -225Z" fill="#ffb625" />
        <path transform="rotate(270)" d="M-13 -23L-20 -211 14 -193Z" fill="#ffb625" />
        <path transform="rotate(285)" d="M-13 -23L-20 -222 14 -209Z" fill="#ffb625" />
        <path transform="rotate(300)" d="M-13 -23L-20 -178 14 -225Z" fill="#ffb625" />
        <path transform="rotate(315)" d="M-13 -23L-20 -189 14 -193Z" fill="#ffb625" />
        <path transform="rotate(330)" d="M-13 -23L-20 -200 14 -209Z" fill="#ffb625" />
        <path transform="rotate(345)" d="M-13 -23L-20 -211 14 -225Z" fill="#ffb625" />
      </g>
      <g
        transform="rotate(-7 340 235)"
        stroke="#14202a"
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M99 162L35 20" strokeWidth="9" />
        <circle cx="35" cy="20" r="6" fill="#fff0bc" />
        <path d="M144 144V83Q144 65 162 65H510Q532 65 532 83V144" fill="none" strokeWidth="28" />
        <path d="M149 101V80Q149 72 160 72H511" fill="none" strokeWidth="4" stroke="#fdeabe" />
        <rect x="75" y="147" width="560" height="243" fill="#101c27" rx="15" />
        <path d="M49 130L72 110H610L628 138Z" fill="#ffb187" />
        <path d="M85 115V96H127V115M547 115V96H593V115" fill="#fadf9e" />
        <rect x="233" y="99" width="30" height="20" rx="3" fill="#f04a22" />
        <rect x="269" y="99" width="30" height="20" rx="3" fill="#fff1c8" />
        <rect x="305" y="99" width="30" height="20" rx="3" fill="#fff1c8" />
        <rect x="341" y="99" width="30" height="20" rx="3" fill="#fff1c8" />
        <rect x="377" y="99" width="30" height="20" rx="3" fill="#fff1c8" />
        <rect x="413" y="99" width="30" height="20" rx="3" fill="#fff1c8" />
        <rect x="49" y="127" width="570" height="245" rx="14" fill="#fa5021" />
        <rect
          x="52"
          y="132"
          width="563"
          height="234"
          rx="12"
          fill={'url(#' + prefix + 'dust)'}
          stroke="none"
        />
        <path d="M70 157H215M451 157H593" stroke="#14202a" strokeWidth="15" />
        <path d="M70 157H215M451 157H593" stroke="#fff0c4" strokeDasharray="1 12" strokeWidth="6" />
        <g transform="translate(147 269)">
          <circle r="86" fill="#ffbe39" />
          <circle r="80" fill="#18202a" />
          <circle r="70" fill="#37353b" stroke="#f57143" strokeWidth="2" />
          <circle r="61" fill={'url(#' + prefix + 'spokes)'} />
          <circle r="45" fill="#151a21" stroke="#efe4c1" strokeWidth="2" />
          <circle r="34" fill="#303f4c" />
          <circle r="25" fill="#ffbc33" />
          <path d="M-14 3Q-11-15 5-14" stroke="#fff5db" strokeWidth="5" fill="none" />
          <circle r="77" fill={'url(#' + prefix + 'mesh)'} stroke="none" />
        </g>
        <g transform="translate(522 269)">
          <circle r="86" fill="#ffbe39" />
          <circle r="80" fill="#18202a" />
          <circle r="70" fill="#37353b" stroke="#f57143" strokeWidth="2" />
          <circle r="61" fill={'url(#' + prefix + 'spokes)'} />
          <circle r="45" fill="#151a21" stroke="#efe4c1" strokeWidth="2" />
          <circle r="34" fill="#303f4c" />
          <circle r="25" fill="#ffbc33" />
          <path d="M-14 3Q-11-15 5-14" stroke="#fff5db" strokeWidth="5" fill="none" />
          <circle r="77" fill={'url(#' + prefix + 'mesh)'} stroke="none" />
        </g>
        <rect x="241" y="146" width="186" height="68" rx="6" fill="#132531" />
        <g stroke="#ffedbe" strokeWidth="2">
          <path d="M254 156v14" />
          <path d="M259 156v7" />
          <path d="M264 156v7" />
          <path d="M269 156v7" />
          <path d="M274 156v14" />
          <path d="M279 156v7" />
          <path d="M284 156v7" />
          <path d="M289 156v7" />
          <path d="M294 156v14" />
          <path d="M299 156v7" />
          <path d="M304 156v7" />
          <path d="M309 156v7" />
          <path d="M314 156v14" />
          <path d="M319 156v7" />
          <path d="M324 156v7" />
          <path d="M329 156v7" />
          <path d="M334 156v14" />
          <path d="M339 156v7" />
          <path d="M344 156v7" />
          <path d="M349 156v7" />
          <path d="M354 156v14" />
          <path d="M359 156v7" />
          <path d="M364 156v7" />
          <path d="M369 156v7" />
          <path d="M374 156v14" />
          <path d="M379 156v7" />
          <path d="M384 156v7" />
          <path d="M389 156v7" />
          <path d="M394 156v14" />
          <path d="M399 156v7" />
          <path d="M404 156v7" />
          <path d="M409 156v7" />
          <path d="M414 156v14" />
        </g>
        <path d={`M${269 + (volume - 1) * 40} 151v27`} stroke="#ff562a" strokeWidth="4" />
        <text
          x="334"
          y="198"
          fontFamily="monospace"
          stroke="none"
          fill="#ffda74"
          fontWeight="bold"
          textAnchor="middle"
          fontSize="18"
        >
          SV • MIX {String(volume).padStart(2, '0')}
        </text>
        <g transform="translate(240 217) scale(.75)">
          <Cassette embedded side={side} volume={volume} />
        </g>
        <path d="M245 342H422" strokeWidth="14" strokeDasharray="1 6" />
        <path d="M15 204L36 212M22 241L4 245M639 211L663 193M640 241L671 240" strokeWidth="7" />
      </g>
      <g transform="rotate(9 544 92)">
        <path d="M469 29H648V105H469Z" stroke="#14202a" fill="#fff2cf" strokeWidth="4" />
        <text
          x="559"
          y="56"
          fontFamily="monospace"
          fontSize="16"
          fontWeight="bold"
          textAnchor="middle"
          fill="#14202a"
          letterSpacing="3"
        >
          SKILLVAANI
        </text>
        <text
          x="559"
          y="90"
          fontFamily="Arial"
          fontStyle="italic"
          fontSize="34"
          fontWeight="900"
          textAnchor="middle"
          fill="#cc341c"
        >
          SIDE {side}
        </text>
      </g>
    </svg>
  );
}
export function TradeDrawing({ index }: { index: 0 | 1 | 2 | 3 }) {
  return [
    <svg
      key="0"
      aria-hidden="true"
      viewBox="0 0 220 130"
      fill="#fff9e8"
      stroke="#152449"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g transform="rotate(-8 110 65)">
        <rect x="19" y="20" width="182" height="70" rx="13" fill="#3566ee" />
        <rect x="14" y="14" width="182" height="70" rx="13" />
        <path d="M15 62H196M28 72H183M28 78H183" />
        <rect x="154" y="29" width="26" height="17" rx="4" fill="#2144cc" />
        <path
          d="M64 93q-7 25-33 12m71-12q0 23-18 25m55-25q8 23 34 17"
          fill="none"
          stroke="#2144cc"
        />
      </g>
    </svg>,
    <svg
      key="1"
      aria-hidden="true"
      viewBox="0 0 220 130"
      fill="#fff9e8"
      stroke="#152449"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g transform="rotate(-8 110 65)">
        <path d="M37 27Q28 37 37 70H65V53H127V97H170V25Z" />
        <rect x="25" y="95" width="159" height="19" rx="5" fill="#ff6440" />
        <ellipse cx="172" cy="57" rx="14" ry="23" />
        <circle cx="144" cy="44" r="11" fill="#ff6440" />
        <path d="M49 70V91M43 89H63M82 24V9H103V24M87 15H103M88 20H103M127 73H166" />
      </g>
    </svg>,
    <svg
      key="2"
      aria-hidden="true"
      viewBox="0 0 220 130"
      fill="#fff9e8"
      stroke="#152449"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g transform="rotate(-8 110 65)">
        <path d="M95 91C92 71 69 70 69 43a41 41 0 1 1 82 0c0 27-21 29-24 48Z" fill="#ffdc54" />
        <path
          d="M104 90L94 48l15 12 15-12-8 42M40 50H20M178 50H198M51 22L35 9M170 22l16-13M53 77L35 90M168 77l16 13"
          fill="none"
        />
        <rect x="94" y="90" width="34" height="30" rx="9" />
        <path d="M94 98H128M94 107H128" />
      </g>
    </svg>,
    <svg
      key="3"
      aria-hidden="true"
      viewBox="0 0 220 130"
      fill="#fff9e8"
      stroke="#152449"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g transform="rotate(-8 110 65)">
        <path d="M23 42H108Q145 42 145 76V90H107V82Q107 74 96 74H23Z" />
        <rect x="16" y="33" width="18" height="50" rx="3" />
        <path d="M58 42V27H74V42M37 13H96V28H37Z" fill="#ff633c" />
        <rect x="101" y="86" width="51" height="12" rx="3" />
        <path
          d="M125 103Q102 129 125 129Q146 129 125 103M172 53Q146 87 172 87Q199 87 172 53"
          fill="#4a77fa"
        />
      </g>
    </svg>,
  ][index];
}
export function Solar() {
  return (
    <svg
      viewBox="0 0 220 130"
      aria-hidden="true"
      stroke="#14202a"
      strokeWidth="3"
      strokeLinejoin="round"
    >
      <circle cx="159" cy="39" r="26" fill="#fff8d8" />
      <path d="M159 8V1M192 40h16M186 16l10-10M127 16l-8-8M73 93v24h51V88" fill="#ff6735" />
      <path d="M51 35l121 9 22 61-162-8Z" fill="#316dc6" />
      <path d="M88 37l-7 63m46-59 9 61M45 56l134 9M37 77l150 8" stroke="#f6fffa" fill="none" />
      <path d="M30 96l164 9v8l-164-9Z" fill="#fff1be" />
    </svg>
  );
}
export function Manual() {
  return (
    <svg
      viewBox="0 0 170 126"
      aria-hidden="true"
      stroke="#14202a"
      strokeWidth="3"
      strokeLinejoin="round"
    >
      <g transform="rotate(-10 85 60)">
        <rect x="35" y="14" width="98" height="106" rx="5" fill="#192430" />
        <rect x="29" y="9" width="98" height="106" rx="5" fill="#fff7dc" />
        <path d="M48 24h63M48 34h42M48 94h63M48 102h53M40 9v105" />
        <rect x="53" y="45" width="51" height="37" fill="#ffb929" />
        <path d="M64 64h31M80 51v25" />
      </g>
      <path
        d="M12 39V16H33M136 16h22v23M12 87v24h21M136 111h22V87M11 64H158"
        stroke="#ca3613"
        strokeWidth="6"
        fill="none"
      />
    </svg>
  );
}
