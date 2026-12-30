import { HisShape, MarkShape } from './Logo';

/* The big truck in the hero. Flat vector, facing right, wheels touch y = 292. */
const Wheel = ({ x, r = 32 }) => {
  const y = 292 - r;
  return (
    <g data-roll data-hub={`${x} ${y}`}>
      <circle cx={x} cy={y} r={r} fill="#0b0e2c" /><circle cx={x} cy={y} r={r * 0.8} fill="none" stroke="#2a2f66" strokeWidth="2.5" />
      <circle cx={x} cy={y} r={r * 0.6} fill="#e2e6ff" /><circle cx={x} cy={y} r={r * 0.6} fill="none" stroke="#aeb6ee" strokeWidth="2.5" />
      {[0, 60, 120, 180, 240, 300].map(a => <circle key={a} cx={(x + Math.cos((a * Math.PI) / 180) * r * 0.39).toFixed(1)} cy={(y + Math.sin((a * Math.PI) / 180) * r * 0.39).toFixed(1)} r={r * 0.095} fill="#0b0e2c" />)}
      <circle cx={x} cy={y} r={r * 0.17} fill="#5a63b8" />
    </g>
  );
};

export default function HeroTruck() {
  return (
    <svg viewBox="0 0 1000 300" className="w-full overflow-visible" role="img" aria-label="A HI-S truck driving down the highway at sunset">
      <defs><linearGradient id="beam"><stop offset="0" stopColor="#ffe3c9" stopOpacity=".75" /><stop offset="1" stopColor="#ffe3c9" stopOpacity="0" /></linearGradient></defs>
      <ellipse cx="500" cy="293" rx="500" ry="9" fill="#050720" opacity=".75" />
      <path d="M974 186 1330 222v66L974 208z" fill="url(#beam)" />
      <g data-puffs fill="#e2e6ff">{[0, 1, 2].map(i => <circle key={i} data-puff cx="699" cy="6" r="9" opacity="0" />)}</g>
      <g data-body>
        {/* trailer */}
        <path d="M40 228h640v16H40z" fill="#0b0e2c" />
        <rect x="18" y="26" width="664" height="204" rx="12" fill="#fff" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${70 + i * 51} 40v158`} stroke="#0b0e2c" strokeOpacity=".07" strokeWidth="3" />)}
        <path d="M18 198h664v20a12 12 0 0 1-12 12H30a12 12 0 0 1-12-12z" fill="#e2e6ff" />
        <path d="M30 214h640" stroke="#ffb48f" strokeWidth="7" strokeDasharray="34 20" />
        <path d="M470 26h200a12 12 0 0 1 12 12v160H404z" fill="#0b0e2c" /><text x="556" y="112" textAnchor="middle" fontSize="34" fontWeight="600" letterSpacing="-0.8" fill="#fff" className="font-display">Services</text><text x="556" y="142" textAnchor="middle" fontSize="20" fill="#c9d0ff">Truck dispatch</text><path d="M446 26h14l-66 172h-14z" fill="#ffb48f" />
        <g transform="translate(56 78) scale(.305)"><MarkShape /><HisShape /></g>
        <rect x="18" y="26" width="9" height="204" rx="4" fill="#aeb6ee" /><rect x="20" y="206" width="8" height="14" rx="3" fill="#ff8a5c" />
        <path d="M228 230h288l-14 34H246z" fill="#d3d9ff" /><path d="M590 230v44M580 276h22" stroke="#5a63b8" strokeWidth="7" strokeLinecap="round" />
        {/* tractor */}
        <path d="M676 232h296v15H676z" fill="#0b0e2c" />
        <rect x="694" y="8" width="10" height="190" rx="5" fill="#c9d0ff" /><rect x="691" y="86" width="16" height="70" rx="6" fill="#aeb6ee" />
        <path d="M712 236V66c0-14 9-25 23-28l40-9c16-3 31 3 40 16l40 62c5 8 13 13 22 15l74 13c16 3 27 16 27 32v69z" fill="#ffb48f" />
        <path d="M712 196h266v40H712z" fill="#f2946b" /><path d="M712 188h266" stroke="#fff" strokeWidth="5" />
        <path d="M866 119c4 2 7 3 11 3l74 13c13 2 23 12 26 25-30-14-70-22-111-24z" fill="#ffd0b6" />
        {/* cab glass with the driver inside */}
        <path d="M801 58c8 0 13 3 17 9l26 41c4 6 0 12-7 12h-45c-6 0-9-4-9-9V68c0-6 4-10 10-10z" fill="#e2e6ff" />
        <path d="M797 120c0-12 6-18 15-18s15 6 15 18z" fill="#1d27c4" /><circle cx="812" cy="91" r="10" fill="#8a5a44" /><path d="M801 89c0-8 5-12 11-12s10 4 11 9l9 2v3h-31z" fill="#0b0e2c" />
        <path d="M803 58h9l-20 62h-1c-5-1-8-4-8-9v-8z" fill="#fff" opacity=".55" />
        <rect x="732" y="60" width="32" height="30" rx="8" fill="#e2e6ff" /><path d="M774 48v186M850 128v60" stroke="#d97b52" strokeWidth="3" /><rect x="786" y="138" width="24" height="7" rx="3.5" fill="#fff" />
        <path d="M812 44l30 8c5 2 5 8-1 8h-22z" fill="#d97b52" /><rect x="852" y="80" width="12" height="38" rx="5" fill="#0b0e2c" /><path d="M846 116h10" stroke="#0b0e2c" strokeWidth="4" />
        {[742, 758, 774].map(x => <rect key={x} x={x} y={34 - (x - 742) * 0.2} width="9" height="6" rx="3" fill="#fff" />)}
        <rect x="816" y="214" width="42" height="30" rx="12" fill="#c9d0ff" /><path d="M828 214v30M846 214v30" stroke="#8791d8" strokeWidth="3" />
        <path d="M850 246a53 53 0 0 1 106 0z" fill="#0b0e2c" /><path d="M850 240a53 53 0 0 1 106 0" fill="none" stroke="#ffd0b6" strokeWidth="9" strokeLinecap="round" />
        <rect x="967" y="146" width="15" height="58" rx="6" fill="#e2e6ff" /><path d="M974 154v42" stroke="#8791d8" strokeWidth="3" strokeDasharray="5 5" /><rect x="954" y="214" width="36" height="26" rx="8" fill="#e2e6ff" /><rect x="950" y="176" width="24" height="17" rx="7" fill="#fff7e8" />
      </g>
      <Wheel x={92} /><Wheel x={164} /><Wheel x={722} /><Wheel x={790} /><Wheel x={903} />
    </svg>
  );
}
