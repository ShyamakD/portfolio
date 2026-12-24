/* One inked drawing per project, each showing what the project does. */
const INK = "#17120f";
const PAPER = "#fff8e6";
const RED = "#c8210f";
const MANGO = "#f7b51b";
const SEA = "#bfe3dc";
const GREY = "#a7a29b";

function CertiSniff() {
  return (
    <>
      <path d="M46 26H156V128H46Z" fill={PAPER} />
      <path d="M62 46H140M62 62H124M62 78H112" strokeWidth="5" />
      <path d="M62 128V146L74 138L86 146V128" fill={RED} />
      <circle cx="74" cy="112" r="15" fill={MANGO} />
      <path d="M176 0V62" />
      <path d="M176 62V104A24 24 0 0 1 128 104V92L144 106" strokeWidth="13" />
      <path d="M176 62V104A24 24 0 0 1 128 104V92" stroke={GREY} strokeWidth="4" />
      <circle cx="176" cy="58" r="8" fill={GREY} />
      <path d="M198 40L214 32M200 58H218M198 76L214 84" stroke={RED} strokeWidth="6" />
    </>
  );
}

function CollateralOS() {
  return (
    <>
      <path d="M44 30V16M66 30V16M88 30V16M110 30V16M44 134V120M66 134V120M88 134V120M110 134V120M26 52H12M26 75H12M26 98H12" />
      <path d="M26 30H128V120H26Z" fill="#4a4744" />
      <path d="M46 48H108V102H46Z" fill={MANGO} />
      <path d="M60 64H94M60 75H94M60 86H82" strokeWidth="5" />
      <path d="M136 75H156M148 65L158 75L148 85" strokeWidth="6" />
      <path d="M170 112V124A28 11 0 0 0 226 124V112" fill={MANGO} />
      <path d="M170 94V106A28 11 0 0 0 226 106V94" fill={MANGO} />
      <path d="M170 76V88A28 11 0 0 0 226 88V76" fill={MANGO} />
      <ellipse cx="198" cy="74" rx="28" ry="11" fill="#ffd766" />
      <circle cx="198" cy="34" r="19" fill="#ffd766" />
      <path d="M198 24V44" strokeWidth="5" />
    </>
  );
}

function SchemaToMCP() {
  return (
    <>
      <path d="M26 36V116A40 15 0 0 0 106 116V36" fill={PAPER} />
      <ellipse cx="66" cy="36" rx="40" ry="15" fill={SEA} />
      <path d="M26 63A40 15 0 0 0 106 63M26 90A40 15 0 0 0 106 90" />
      <path d="M106 78H128" strokeWidth="9" />
      <path d="M128 54H146A24 24 0 0 1 146 102H128Z" fill={RED} />
      <path d="M170 67H184M170 89H184" strokeWidth="7" />
      <path d="M194 48H220V108H194Z" fill={MANGO} />
      <path d="M204 67H208M204 89H208" strokeWidth="7" />
      <path d="M220 78H240" strokeWidth="9" />
    </>
  );
}

const heat = [0, 1, 2, 1, 3, 2, 3, 1, 3, 3, 2, 3, 1, 2, 3];

function Monastic() {
  return (
    <>
      <path d="M28 28H158V134H28Z" fill={PAPER} />
      <path d="M28 28H158V52H28Z" fill={RED} />
      <path d="M56 16V38M130 16V38" strokeWidth="8" />
      {heat.map((level, i) => (
        <rect
          key={i}
          x={38 + (i % 5) * 23}
          y={60 + Math.floor(i / 5) * 23}
          width="17"
          height="17"
          fill={[PAPER, "#ffe1a0", MANGO, RED][level]}
          strokeWidth="3"
        />
      ))}
      <circle cx="180" cy="92" r="38" fill={SEA} />
      <path d="M180 92V54A38 38 0 0 1 213 111Z" fill={MANGO} />
      <path d="M180 66V92L198 102" strokeWidth="6" />
    </>
  );
}

function Nomd() {
  return (
    <>
      <path d="M78 10H162Q172 10 172 20V132Q172 142 162 142H78Q68 142 68 132V20Q68 10 78 10Z" fill="#4a4744" />
      <path d="M80 26H160V108H80Z" fill={SEA} />
      <path d="M90 48V36H102M138 36H150V48M150 86V98H138M102 98H90V86" strokeWidth="5" />
      <circle cx="120" cy="67" r="20" fill={PAPER} />
      <path d="M111 67L118 74L131 60" stroke={RED} strokeWidth="6" />
      <circle cx="120" cy="125" r="9" fill={RED} />
      <path d="M30 40L50 50M22 75H48M30 110L50 100M210 40L190 50M218 75H192M210 110L190 100" stroke={PAPER} strokeWidth="7" />
    </>
  );
}

function Microservices() {
  return (
    <>
      <path d="M62 34L140 66M62 75H140M62 116L140 84" />
      <path d="M22 16H64V50H22Z" fill={MANGO} />
      <path d="M22 58H64V92H22Z" fill={SEA} />
      <path d="M22 100H64V134H22Z" fill={RED} />
      <path d="M96 38L106 52L89 54M98 65L110 75L98 85M89 96L106 98L96 112" strokeWidth="5" />
      <path d="M140 34H218V116H140Z" fill={PAPER} />
      <path d="M140 34H218V61H140Z" fill={MANGO} />
      <path d="M140 61H218V89H140Z" fill={SEA} />
      <path d="M140 89H218V116H140Z" fill={RED} />
    </>
  );
}

const art: Record<string, { Art: () => React.ReactNode; colour: string }> = {
  CertiSniff: { Art: CertiSniff, colour: "#8cc9e8" },
  CollateralOS: { Art: CollateralOS, colour: "#bfe3dc" },
  SchemaToMCP: { Art: SchemaToMCP, colour: "#f59a4a" },
  Monastic: { Art: Monastic, colour: "#f7b51b" },
  Nomd: { Art: Nomd, colour: "#d9402c" },
  "Microservice refactoring with search": { Art: Microservices, colour: "#c9b3e0" },
};

export function ProjectArt({ name, className }: { name: string; className?: string }) {
  const drawing = art[name];
  if (!drawing) return null;
  const { Art, colour } = drawing;
  return (
    <svg
      viewBox="0 0 240 150"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      style={{ background: colour }}
      fill="none"
      stroke={INK}
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <Art />
    </svg>
  );
}
