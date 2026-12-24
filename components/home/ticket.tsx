import styles from "./home.module.css";

/* Laid out like a punched paper ST ticket: serial number on top, digit columns
   for the from and to stages, emblem and fare in the middle, torn bottom edge. */
const INK = "#c43a44";
const digits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
const columns = [28, 56, 218, 246];
const punched = [
  [56, 1],
  [28, 6],
  [218, 3],
  [246, 7],
];
const TOP = 118;
const ROW = 30;

const hole = (x: number, row: number) => {
  const cx = x + 14;
  const cy = TOP + row * ROW + 15;
  return `M${cx - 9} ${cy}a9 9 0 1 0 18 0a9 9 0 1 0-18 0Z`;
};

const paper =
  "M6 4L151 7L296 3L298 180L295 330L298 512L286 516L276 510L262 519L247 514L236 523L219 517L205 521L196 511Q176 498 160 514L146 522L128 517L113 526L96 518L82 525L64 519L49 527L32 520L18 526L5 519L8 340L4 170Z";

export function Ticket({ action }: { action: string }) {
  return (
    <svg viewBox="0 0 302 530" aria-hidden="true" className={styles.ticketArt}>
      <path d={paper + punched.map(([x, row]) => hole(x, row)).join("")} fillRule="evenodd" fill="#e9f0ec" />
      <path d="M152 7L148 30L154 52L149 74" fill="none" stroke="#b9c6c1" strokeWidth="2" />

      <g fill="none" stroke={INK} strokeWidth="2.5">
        <rect x="28" y="24" width="246" height="466" strokeWidth="4" />
        <path d="M28 76H274M28 418H274M28 446H274" />
        <path d="M84 76V446M218 76V446M56 118V418M246 118V418" />
        <path d="M28 118H84M218 118H274M84 160H218M84 292H218" />
        <path
          d={digits
            .slice(1)
            .map((_, i) => `M28 ${TOP + (i + 1) * ROW}H84M218 ${TOP + (i + 1) * ROW}H274`)
            .join("")}
        />
      </g>

      <text x="151" y="61" className={styles.ticketSerial}>
        ४०५-२०२५११
      </text>

      <g fill={INK} className={styles.ticketPrint}>
        <text x="56" y="95" fontSize="16">पासून</text>
        <text x="56" y="112" fontSize="14">From</text>
        <text x="246" y="95" fontSize="16">पर्यंत</text>
        <text x="246" y="112" fontSize="14">To</text>
        {columns.map((x) =>
          digits.map((digit, row) =>
            punched.some(([px, prow]) => px === x && prow === row) ? null : (
              <text key={`${x}-${digit}`} x={x + 14} y={TOP + row * ROW + 22} fontSize="20">
                {digit}
              </text>
            ),
          ),
        )}
        <text x="151" y="114" fontSize="19">पुणे – न्यूयॉर्क</text>
        <text x="151" y="138" fontSize="14.5">Pune to New York</text>

        {/* emblem */}
        <circle cx="151" cy="204" r="26" fill="none" stroke={INK} strokeWidth="11" />
        <text x="151" y="210" fontSize="15">एस.टी.</text>
        <path d="M108 226Q130 216 151 230Q172 216 194 226V243Q172 234 151 248Q130 234 108 243Z" fill="#e9f0ec" stroke={INK} strokeWidth="3" />
        <text x="151" y="268" fontSize="16">महाराष्ट्र</text>
        <text x="151" y="285" fontSize="13">Maharashtra</text>

        <text x="151" y="346" className={styles.ticketMain}>Resume</text>
        <path d="M100 360H202" stroke={INK} strokeWidth="3" />
        <text x="151" y="386" fontSize="17">रु. ००-००</text>
        <text x="151" y="406" fontSize="14">Fare: free</text>

        <text x="151" y="438" fontSize="17">{action}</text>
        <text x="151" y="466" fontSize="14.5">नियमानुसार दिलेले तिकीट / अहस्तांतरणीय</text>
        <text x="151" y="483" fontSize="12">Issued as per rules / Non-transferable</text>
      </g>
    </svg>
  );
}
