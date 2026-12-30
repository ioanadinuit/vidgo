/** Original line drawing: someone resting on a lounge chair while the migration happens. Gently animated. */
export function RelaxFigure({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 360 290" role="img" aria-label={label} className="relax-figure mx-auto block w-full max-w-md text-foreground">
      <ellipse className="relax-sun" cx="238" cy="92" rx="104" ry="66" fill="#FD6208" opacity="0.14" />
      {/* chair legs */}
      <g stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity="0.75">
        <line x1="112" y1="168" x2="84" y2="252" />
        <line x1="146" y1="200" x2="170" y2="258" />
        <line x1="262" y1="216" x2="262" y2="262" />
      </g>
      {/* chair */}
      <polyline points="62,84 142,196 214,180 296,240" fill="none" stroke="#3B7DD8" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
      {/* body */}
      <g fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="108,104 160,168 214,138 276,206" />
        <line className="relax-foot" x1="276" y1="206" x2="292" y2="198" />
        <polyline points="120,120 150,160 186,160" />
        <line x1="124" y1="124" x2="168" y2="134" />
      </g>
      {/* forearm and drink, lifted now and then */}
      <g className="relax-arm">
        <line x1="168" y1="134" x2="192" y2="104" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <line x1="196" y1="62" x2="186" y2="82" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M182 78 h22 l-3 30 h-16 z" fill="#B6E35A" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="207" cy="76" r="9" fill="#FD6208" stroke="currentColor" strokeWidth="3" />
      </g>
      {/* head */}
      <g className="relax-head">
        <circle cx="94" cy="84" r="22" fill="var(--background)" stroke="currentColor" strokeWidth="5" />
        {/* sunglasses: two lenses, a bridge and the arm over the ear */}
        <line x1="74" y1="77" x2="90" y2="80" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <line x1="101" y1="80" x2="104" y2="80" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M89 76 h13 v5 a6.5 6.5 0 0 1 -13 0 z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M104 76 h13 v5 a6.5 6.5 0 0 1 -13 0 z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <line x1="92" y1="79" x2="95" y2="82" stroke="var(--background)" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="107" y1="79" x2="110" y2="82" stroke="var(--background)" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M92 96 Q102 104 110 95" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
