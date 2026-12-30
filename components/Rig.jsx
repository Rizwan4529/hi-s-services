/* Flat side views, facing right. Colours come from --a (cab), --b (body), --k (dark), --g (glass). */
const Wheel = ({ x, r = 19 }) => (
  <g data-wheel data-hub={`${x} ${171 - r}`}><circle cx={x} cy={171 - r} r={r} fill="var(--k)" /><circle cx={x} cy={171 - r} r={r * 0.52} fill="var(--g)" />{[0, 72, 144, 216, 288].map(a => <circle key={a} cx={x + Math.cos((a * Math.PI) / 180) * r * 0.32} cy={171 - r + Math.sin((a * Math.PI) / 180) * r * 0.32} r={r * 0.09} fill="var(--k)" />)}</g>
);
const Tractor = () => (
  <g>
    <path d="M356 148h150v-9H356z" fill="var(--k)" /><path d="M366 140V52c0-5 4-9 9-10l22-3c8-1 15 2 20 8l22 29c2 3 5 4 8 5l42 6c9 1 15 8 15 17v36h-14a24 24 0 0 0-48 0z" fill="var(--a)" />
    <path d="M404 57c5 0 9 2 12 6l13 18c2 3 0 7-4 7h-26c-3 0-5-2-5-5V62c0-3 2-5 5-5z" fill="var(--g)" /><rect x="374" y="57" width="13" height="15" rx="4" fill="var(--g)" /><path d="M491 96h9c3 2 4 5 4 8v14h-13z" fill="var(--g)" /><rect x="494" y="124" width="16" height="16" rx="5" fill="var(--k)" /><rect x="360" y="26" width="6" height="96" rx="3" fill="var(--k)" /><rect x="400" y="126" width="46" height="20" rx="9" fill="var(--k)" />
    <Wheel x={468} /><Wheel x={340} /><Wheel x={384} />
  </g>
);
const Tail = () => <><path d="M30 139h330v9H30z" fill="var(--k)" /><Wheel x={56} /><Wheel x={98} /><rect x="282" y="146" width="6" height="22" rx="2" fill="var(--k)" /></>;
export default function Rig({ type }) {
  return (
    <svg viewBox="0 0 524 176" className="w-full overflow-visible" aria-hidden="true">
      {type === 'van' && <><Tail /><rect x="14" y="26" width="338" height="114" rx="8" fill="var(--b)" />{[60, 106, 152, 198, 244, 290].map(x => <path key={x} d={`M${x} 36v94`} stroke="var(--k)" strokeOpacity=".14" strokeWidth="2.5" />)}<Tractor /></>}
      {type === 'reefer' && <><Tail /><rect x="14" y="26" width="322" height="114" rx="8" fill="var(--b)" /><path d="M336 40h9a7 7 0 0 1 7 7v44h-16z" fill="var(--k)" /><g stroke="var(--a)" strokeWidth="6" strokeLinecap="round">{[0, 60, 120].map(a => <path key={a} d="M172 57v52" transform={`rotate(${a} 172 83)`} />)}</g><Tractor /></>}
      {type === 'flat' && <><Tail /><rect x="14" y="126" width="340" height="14" rx="5" fill="var(--b)" /><rect x="338" y="78" width="9" height="50" rx="3" fill="var(--b)" />{[0, 1, 2].map(r => [40, 192].map(x => <rect key={x + '-' + r} x={x} y={104 - r * 23} width="136" height="20" rx="5" fill="var(--b)" fillOpacity={1 - r * 0.22} />))}{[72, 146, 224, 298].map(x => <path key={x} d={`M${x} 56v72`} stroke="var(--k)" strokeWidth="4.5" />)}<Tractor /></>}
      {type === 'power' && <><rect x="16" y="28" width="334" height="110" rx="8" fill="none" stroke="var(--b)" strokeWidth="4" strokeDasharray="13 11" /><path d="M322 139h40v9h-40z" fill="var(--k)" /><Tractor /></>}
      {type === 'box' && <><path d="M96 139h330v9H96z" fill="var(--k)" /><rect x="86" y="28" width="236" height="112" rx="8" fill="var(--b)" />{[133, 180, 227, 274].map(x => <path key={x} d={`M${x} 38v92`} stroke="var(--k)" strokeOpacity=".14" strokeWidth="2.5" />)}<path d="M328 140V62c0-6 4-10 10-10h34c7 0 13 3 17 9l20 30 17 6c6 2 10 8 10 14v29z" fill="var(--a)" /><path d="M350 66h22c4 0 7 2 9 5l11 17c2 3 0 7-4 7h-38c-3 0-5-2-5-5V71c0-3 2-5 5-5z" fill="var(--g)" /><Wheel x={146} /><Wheel x={392} /></>}
      {type === 'hotshot' && <><rect x="14" y="120" width="282" height="12" rx="5" fill="var(--b)" /><path d="M46 131h240v8H46z" fill="var(--k)" /><path d="M286 132V88h72v9h-60v35z" fill="var(--k)" /><path d="M92 110V74c0-5 4-9 9-9h46c4 0 7 2 9 5l12 20h16l22 20z" fill="var(--b)" /><rect x="110" y="74" width="34" height="18" rx="4" fill="var(--k)" /><circle cx="110" cy="109" r="11" fill="var(--k)" /><circle cx="150" cy="109" r="11" fill="var(--k)" /><circle cx="110" cy="109" r="4.5" fill="var(--b)" /><circle cx="150" cy="109" r="4.5" fill="var(--b)" /><Wheel x={78} r={16} /><Wheel x={116} r={16} /><path d="M322 148v-34c0-4 3-7 7-7h53l22-27c4-5 9-7 15-7h34c7 0 13 3 17 9l14 22 24 5c8 2 12 8 12 15v24z" fill="var(--a)" /><path d="M412 85c2-2 4-3 7-3h13v22h-32zM440 82h13c4 0 7 2 9 5l10 17h-32z" fill="var(--g)" /><Wheel x={366} /><Wheel x={478} /></>}
    </svg>
  );
}
