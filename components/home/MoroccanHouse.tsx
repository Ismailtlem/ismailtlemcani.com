import { useId } from 'react';

/** An original, architectural sketch of a Moroccan courtyard house. */
export default function MoroccanHouse() {
  const skyId = useId();
  const tilesId = useId();

  return (
    <svg
      className="seasonal-scene"
      viewBox="0 0 360 330"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={skyId}>
          <path d="M34 166a146 146 0 1 1 292 0v104H34Z" />
        </clipPath>
        <pattern id={tilesId} width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="var(--house-plaster)" />
          <path d="m7 1 6 6-6 6-6-6 6-6Z" fill="var(--house-door)" />
          <path d="M7 4v6M4 7h6" stroke="var(--house-plaster)" strokeWidth="1" />
        </pattern>
      </defs>

      <g clipPath={`url(#${skyId})`}>
        <path d="M34 15h292v255H34Z" fill="var(--scene-sky)" />
        <circle cx="264" cy="61" r="20" fill="var(--scene-sun)" />
        <circle className="scene-moon-cutout" cx="272" cy="55" r="18" fill="var(--scene-sky)" />
        <path
          d="M34 238c53-43 88-19 141-32 58-15 92-40 151-11v75H34Z"
          fill="var(--scene-hill-back)"
        />
        <path d="M34 256c53-17 108-3 155-12 61-12 97-4 137 6v20H34Z" fill="var(--scene-hill)" />
        <path className="scene-light" d="m207 20-96 250H38L144 20Z" fill="var(--scene-sun)" />
      </g>

      {/* A single palm behind the house, drawn rather than modelled. */}
      <path d="M68 264c5-45 8-88 5-139" stroke="var(--scene-branch)" strokeWidth="6" />
      <g fill="var(--scene-leaf)">
        <path d="M74 130c-21-26-41-22-48-9 20-7 32-1 48 9Z" />
        <path d="M74 130c-7-31-23-40-37-34 20 7 28 21 37 34Z" />
        <path d="M74 130c-3-31 6-47 20-48-10 15-15 30-20 48Z" />
        <path d="M74 130c13-27 34-32 46-22-24 0-33 10-46 22Z" />
        <path d="M74 130c23-15 41-9 47 5-20-10-32-7-47-5Z" />
        <path d="M74 130c-20-9-33 0-35 15 13-13 23-15 35-15Z" />
      </g>

      {/* Low stone terrace; no floating island or full-screen environment. */}
      <path d="m47 270 220-15 54 28-218 18-56-31Z" fill="var(--house-shade)" />
      <path d="m47 265 220-15 54 28-218 18-56-31Z" fill="var(--house-plaster)" />
      <path d="m105 277 162-12 25 12-161 12-26-12Z" fill="var(--house-roof)" opacity=".35" />

      {/* Flat roof, sheltered terrace, and lime-plaster walls. */}
      <path d="m247 111 38-22v153l-38 22V111Z" fill="var(--house-shade)" />
      <path d="M96 111h151v153H96Z" fill="var(--house-plaster)" />
      <path d="m96 105 38-22h151l-38 22H96Z" fill="var(--house-roof)" />
      <path d="m134 75 151 0v10H134V75Z" fill="var(--house-shade)" />
      <path d="m96 96 38-21v10l-38 22V96Z" fill="var(--house-shade)" />
      <path d="M92 96h159v22H92Z" fill="var(--house-plaster)" />
      <path d="m251 96 38-22v22l-38 22V96Z" fill="var(--house-shade)" />
      <path d="M92 96h159m0 0 38-22" stroke="var(--house-line)" strokeWidth="2" />
      <path d="M99 118h145" stroke="var(--house-line)" strokeWidth="1" opacity=".45" />

      {/* A horseshoe arch with a tiled surround and a studded double door. */}
      <path
        d="M132 264v-42c-12-14-10-31 2-43 17-17 42-17 59 0 12 12 14 29 2 43v42h-63Z"
        fill="var(--house-shade)"
      />
      <path
        d="M139 264v-44c-11-12-9-26 1-36 13-14 34-14 47 0 10 10 12 24 1 36v44h-49Z"
        fill="var(--house-door)"
      />
      <path d="M163.5 179v85M143 219h41" stroke="var(--house-line)" strokeWidth="1" opacity=".7" />
      <g fill="var(--house-plaster)" opacity=".7">
        {[230, 241, 252].map((y) => (
          <g key={y}>
            <circle cx="147" cy={y} r="1" />
            <circle cx="157" cy={y} r="1" />
            <circle cx="171" cy={y} r="1" />
            <circle cx="181" cy={y} r="1" />
          </g>
        ))}
      </g>
      <path d="M157 235v5m13-5v5" stroke="var(--scene-sun)" strokeWidth="2" strokeLinecap="round" />
      <path d="M140 200h47" stroke="var(--house-plaster)" strokeWidth="1" opacity=".4" />
      <path
        d="m144 190 36 18m-30-23 32 16m-5-14-33 18m27-23-30 17"
        stroke="var(--house-plaster)"
        strokeWidth=".8"
        opacity=".35"
      />

      {/* Small recessed window and a narrow, geometric zellige dado. */}
      <path d="M207 177v-28a10 10 0 0 1 20 0v28h-20Z" fill="var(--house-shade)" />
      <path d="M211 175v-25a6 6 0 0 1 12 0v25h-12Z" fill="var(--house-door)" />
      <path d="M217 146v28m-5-16h10m-10 8h10" stroke="var(--house-line)" strokeWidth="1" />
      <path d="M101 245h27v14h-27zm98 0h43v14h-43Z" fill={`url(#${tilesId})`} />
      <path d="M128 264h72v5h-72Z" fill="var(--house-line)" />
      <path d="M123 269h82v5h-82Z" fill="var(--house-shade)" />
      <path d="M117 274h94v5h-94Z" fill="var(--house-plaster)" />

      {/* A terracotta pot and a small seasonal courtyard tree. */}
      <path d="m282 264 4 17h17l4-17h-25Z" fill="var(--house-roof)" />
      <path d="M280 262h29v5h-29Z" fill="var(--house-line)" />
      <path
        d="M295 263v-65m0 44-16-19m16 7 18-20m-18 7-11-18"
        stroke="var(--scene-branch)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g className="scene-leaves" fill="var(--scene-leaf)">
        <path d="M295 204c-15-9-13-22 0-29 12 10 13 22 0 29Z" />
        <path d="M285 218c-17 1-24-9-20-22 15 0 25 9 20 22Z" />
        <path d="M303 217c0-17 10-24 23-20-1 15-10 25-23 20Z" />
        <path d="M282 230c-17 6-28-1-28-15 15-4 26 1 28 15Z" />
        <path d="M305 236c2-17 14-22 26-15-4 14-14 21-26 15Z" />
        <path d="M293 224c-12-10-9-22 4-27 10 11 9 22-4 27Z" />
      </g>
      <g className="scene-buds" fill="var(--scene-bud)">
        <circle cx="280" cy="207" r="3" />
        <circle cx="306" cy="207" r="3" />
        <circle cx="292" cy="187" r="3" />
        <circle cx="267" cy="221" r="3" />
      </g>
      <g className="scene-fruit" fill="var(--house-roof)">
        <circle cx="279" cy="219" r="4" />
        <circle cx="313" cy="227" r="4" />
        <circle cx="299" cy="197" r="4" />
      </g>
      <g className="scene-drifting-leaves" fill="var(--scene-leaf)">
        <path d="M315 249c-8-4-13-1-13 5 7 3 12 0 13-5Z" />
        <path d="M68 221c-7-6-13-4-15 2 6 4 12 3 15-2Z" />
      </g>
      <g className="scene-snow" fill="var(--scene-snow)">
        <path d="M92 96c14-6 22 1 34-2 14-4 28 3 40 0s24 1 39 0 32-3 46 2v4H92v-4Z" />
        <path d="m251 96 38-22v4l-38 22v-4Z" />
        <path d="M280 263c7-4 19-4 29-1v3h-29v-2Z" />
        <circle cx="61" cy="65" r="2" />
        <circle cx="177" cy="49" r="2" />
        <circle cx="316" cy="136" r="2" />
        <circle cx="53" cy="187" r="2" />
      </g>
    </svg>
  );
}
