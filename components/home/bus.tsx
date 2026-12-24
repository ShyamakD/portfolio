import styles from "./home.module.css";

/* Maharashtra ST bus, true side view, facing right. Wheels stand on y=334. */
export function Bus({ down }: { down: boolean }) {
  return (
    <svg viewBox="0 0 1000 340" aria-hidden="true">
      <g strokeLinejoin="round" strokeLinecap="round" fill="none">
        <ellipse cx="500" cy="331" rx="480" ry="9" fill="#000" opacity=".25"/>
        <path d="M60 268H930V292H60Z" fill="#17120f"/>
        <path d="M300 288l-26 20 18 6 34-24Z" fill="#8c8780" stroke="#17120f" strokeWidth="3.5"/>
        <path d="M24 60H962Q972 64 974 92L982 196V276H24Z" fill="#ec3c22" stroke="#17120f" strokeWidth="7"/>
        <path d="M28 236H979V273H28Z" fill="#c42a16"/>
        <path d="M27 60H902V174H27Z" fill="#242a2f"/>
        <path d="M20 64Q20 32 58 30L870 22Q940 22 968 46Q982 56 978 66L902 64Z" fill="#ee6f66" stroke="#17120f" strokeWidth="7"/>
        <path d="M62 41L868 33" stroke="#fbb3a8" strokeWidth="6"/>
        <rect x="430" y="14" width="88" height="13" rx="4" fill="#d9574e" stroke="#17120f" strokeWidth="5"/>
        <rect x="46" y="70" width="74" height="17" rx="6" fill="#60747b" stroke="#0c0b0a" strokeWidth="3"/>
        <rect x="46" y="97" width="74" height="67" rx="7" fill="#6f9298"/>
        <g transform="translate(70 127)">
          <path d="M-24 37Q-22 16 0 15T24 37Z" fill="#fff8e6" stroke="#17120f" strokeWidth="3.5"/>
          <circle r="14" fill="#9a6240" stroke="#17120f" strokeWidth="3.5"/>
          <path d="M-15-5Q-11-20 14-14L14-4Z" fill="#fff" stroke="#17120f" strokeWidth="3.5"/>
          <circle cx="8" cy="1" r="2" fill="#17120f"/>
        </g>
        <rect x="92" y="98" width="27" height="65" rx="4" fill="#b9d2d4" stroke="#fbf8f0" strokeWidth="4"/>
        <path d="M99 146L112 110" stroke="#eef8f7" strokeWidth="5"/>
        <rect x="46" y="97" width="74" height="67" rx="7" fill="none" stroke="#fbf8f0" strokeWidth="4"/>
        <rect x="136" y="70" width="74" height="17" rx="6" fill="#60747b" stroke="#0c0b0a" strokeWidth="3"/>
        <rect x="136" y="97" width="74" height="67" rx="7" fill="#6f9298"/>
        <rect x="140" y="100" width="30" height="61" fill="#8fb0b4"/>
        <rect x="172" y="98" width="37" height="65" rx="4" fill="#b9d2d4" stroke="#fbf8f0" strokeWidth="4"/>
        <path d="M181 146L202 110" stroke="#eef8f7" strokeWidth="5"/>
        <rect x="136" y="97" width="74" height="67" rx="7" fill="none" stroke="#fbf8f0" strokeWidth="4"/>
        <rect x="226" y="70" width="74" height="17" rx="6" fill="#60747b" stroke="#0c0b0a" strokeWidth="3"/>
        <rect x="226" y="97" width="74" height="67" rx="7" fill="#6f9298"/>
        <g transform="translate(250 127)">
          <path d="M-24 37Q-22 16 0 15T24 37Z" fill="#d5487a" stroke="#17120f" strokeWidth="3.5"/>
          <circle r="14" fill="#b67a50" stroke="#17120f" strokeWidth="3.5"/>
          <circle cx="-15" cy="-6" r="8" fill="#17120f"/>
          <path d="M-14 1Q-14-16 1-16Q13-15 13-5Q0-9-14 1Z" fill="#17120f"/>
          <circle cx="8" cy="1" r="2" fill="#17120f"/>
        </g>
        <rect x="272" y="98" width="27" height="65" rx="4" fill="#b9d2d4" stroke="#fbf8f0" strokeWidth="4"/>
        <path d="M279 146L292 110" stroke="#eef8f7" strokeWidth="5"/>
        <rect x="226" y="97" width="74" height="67" rx="7" fill="none" stroke="#fbf8f0" strokeWidth="4"/>
        <rect x="316" y="70" width="74" height="17" rx="6" fill="#60747b" stroke="#0c0b0a" strokeWidth="3"/>
        <rect x="316" y="97" width="74" height="67" rx="7" fill="#6f9298"/>
        <rect x="320" y="100" width="30" height="61" fill="#8fb0b4"/>
        <rect x="352" y="98" width="37" height="65" rx="4" fill="#b9d2d4" stroke="#fbf8f0" strokeWidth="4"/>
        <path d="M361 146L382 110" stroke="#eef8f7" strokeWidth="5"/>
        <rect x="316" y="97" width="74" height="67" rx="7" fill="none" stroke="#fbf8f0" strokeWidth="4"/>
        <rect x="406" y="70" width="74" height="17" rx="6" fill="#60747b" stroke="#0c0b0a" strokeWidth="3"/>
        <rect x="406" y="97" width="74" height="67" rx="7" fill="#6f9298"/>
        <g transform="translate(430 127)">
          <path d="M-24 37Q-22 16 0 15T24 37Z" fill="#3f74b5" stroke="#17120f" strokeWidth="3.5"/>
          <circle r="14" fill="#8a5535" stroke="#17120f" strokeWidth="3.5"/>
          <path d="M-14 0Q-14-16 1-16Q14-15 14-4Q2-9-14 0Z" fill="#17120f"/>
          <circle cx="8" cy="1" r="2" fill="#17120f"/>
        </g>
        <rect x="452" y="98" width="27" height="65" rx="4" fill="#b9d2d4" stroke="#fbf8f0" strokeWidth="4"/>
        <path d="M459 146L472 110" stroke="#eef8f7" strokeWidth="5"/>
        <rect x="406" y="97" width="74" height="67" rx="7" fill="none" stroke="#fbf8f0" strokeWidth="4"/>
        <rect x="496" y="70" width="74" height="17" rx="6" fill="#60747b" stroke="#0c0b0a" strokeWidth="3"/>
        <rect x="496" y="97" width="74" height="67" rx="7" fill="#6f9298"/>
        <rect x="500" y="100" width="30" height="61" fill="#8fb0b4"/>
        <rect x="532" y="98" width="37" height="65" rx="4" fill="#b9d2d4" stroke="#fbf8f0" strokeWidth="4"/>
        <path d="M541 146L562 110" stroke="#eef8f7" strokeWidth="5"/>
        <rect x="496" y="97" width="74" height="67" rx="7" fill="none" stroke="#fbf8f0" strokeWidth="4"/>
        <rect x="586" y="70" width="74" height="17" rx="6" fill="#60747b" stroke="#0c0b0a" strokeWidth="3"/>
        <rect x="586" y="97" width="74" height="67" rx="7" fill="#6f9298"/>
        <g transform="translate(610 127)">
          <path d="M-24 37Q-22 16 0 15T24 37Z" fill="#2f8a5b" stroke="#17120f" strokeWidth="3.5"/>
          <circle r="14" fill="#a86b43" stroke="#17120f" strokeWidth="3.5"/>
          <path d="M-15 20Q-20-17 2-17Q16-16 14-5Q-3-9-3 18Z" fill="#f7b51b" stroke="#17120f" strokeWidth="3.5"/>
          <circle cx="8" cy="1" r="2" fill="#17120f"/>
        </g>
        <rect x="632" y="98" width="27" height="65" rx="4" fill="#b9d2d4" stroke="#fbf8f0" strokeWidth="4"/>
        <path d="M639 146L652 110" stroke="#eef8f7" strokeWidth="5"/>
        <rect x="586" y="97" width="74" height="67" rx="7" fill="none" stroke="#fbf8f0" strokeWidth="4"/>
        <rect x="676" y="70" width="74" height="17" rx="6" fill="#60747b" stroke="#0c0b0a" strokeWidth="3"/>
        <rect x="676" y="97" width="74" height="67" rx="7" fill="#6f9298"/>
        <rect x="680" y="100" width="30" height="61" fill="#8fb0b4"/>
        <rect x="712" y="98" width="37" height="65" rx="4" fill="#b9d2d4" stroke="#fbf8f0" strokeWidth="4"/>
        <path d="M721 146L742 110" stroke="#eef8f7" strokeWidth="5"/>
        <rect x="676" y="97" width="74" height="67" rx="7" fill="none" stroke="#fbf8f0" strokeWidth="4"/>
        <path d="M36 144H766M36 153H766" stroke="#0c0b0a" strokeWidth="7"/>
        <path d="M36 144H766M36 153H766" stroke="#f1eee6" strokeWidth="3.5"/>
        <path d="M27 176H902" stroke="#17120f" strokeWidth="5"/>
        <path d="M118 180V270M300 180V232M480 180V270M660 180V270" stroke="#a11d0d" strokeWidth="3"/>
        <path d="M27 226H978" stroke="#f9b21c" strokeWidth="10" strokeLinecap="butt"/>
        <path d="M776 66H862V270H776Z" fill="#ec3c22" stroke="#17120f" strokeWidth="5"/>
        <path d="M779 69H859V172H779Z" fill="#242a2f"/>
        <path d="M779 226H859" stroke="#f9b21c" strokeWidth="10" strokeLinecap="butt"/>
        <rect x="788" y="78" width="62" height="98" rx="8" fill="#6f9298" stroke="#fbf8f0" strokeWidth="5"/>
        <g transform="translate(820 118)">
          <path d="M-28 34Q-24 16 0 15T28 34Z" fill="#bd9d5c" stroke="#17120f" strokeWidth="3.5"/>
          <circle r="15" fill="#8a5535" stroke="#17120f" strokeWidth="3.5"/>
          <path d="M-16-3Q-15-20 2-20Q15-19 22-6Z" fill="#bd9d5c" stroke="#17120f" strokeWidth="3.5"/>
          <path d="M5 7h10" stroke="#17120f" strokeWidth="5"/>
          <circle cx="9" cy="0" r="2" fill="#17120f"/>
        </g>
        <rect x="788" y="150" width="62" height="26" rx="5" fill="#b9d2d4" stroke="#fbf8f0" strokeWidth="5"/>
        <path d="M788 194h18" stroke="#17120f" strokeWidth="5"/>
        <rect x="872" y="76" width="30" height="90" rx="7" fill="#8fb0b4" stroke="#17120f" strokeWidth="5"/>
        <path d="M922 66H961Q968 70 969 92L976 168H934Q922 168 922 156Z" fill="#a9c8cb" stroke="#17120f" strokeWidth="5"/>
        <path d="M934 150L954 82" stroke="#eef8f7" strokeWidth="7"/>
        <path d="M912 60Q914 84 912 92" stroke="#17120f" strokeWidth="5"/>
        <rect x="898" y="90" width="25" height="54" rx="7" fill="#242a2f" stroke="#17120f" strokeWidth="5"/>
        <rect x="952" y="180" width="28" height="13" rx="3" fill="#ff9a1f" stroke="#17120f" strokeWidth="3.5"/>
        <path d="M946 202H981V256H958Q946 256 946 246Z" fill="#1d1b1a" stroke="#17120f" strokeWidth="3.5"/>
        <rect x="958" y="222" width="25" height="25" rx="5" fill="#fff3c4" stroke="#17120f" strokeWidth="5"/>
        <path d="M952 211H978" stroke="#6b6660" strokeWidth="3"/>
        <path d="M908 262H988Q996 262 996 270V284Q996 292 988 292H908Z" fill="#30363b" stroke="#17120f" strokeWidth="5"/>
        <path d="M926 277H984" stroke="#fbf8f0" strokeWidth="6"/>
        <rect x="14" y="258" width="50" height="24" rx="5" fill="#30363b" stroke="#17120f" strokeWidth="5"/>
        <rect x="25" y="186" width="16" height="30" rx="3" fill="#ff9a1f" stroke="#17120f" strokeWidth="3.5"/>
        <circle cx="694" cy="197" r="16" fill="#17120f"/>
        <circle cx="694" cy="198" r="10" fill="#f9c22b"/>
        <path d="M671 208Q684 204 694 212Q704 204 717 208V220Q704 216 694 224Q684 216 671 220Z" fill="#f9c22b" stroke="#17120f" strokeWidth="3.5"/>
        <path d="M142 284L158 226Q162 214 174 214H254Q266 214 270 226L286 284Z" fill="#17120f"/>
        <circle cx="214" cy="280" r="51" fill="#34302d" stroke="#17120f" strokeWidth="7"/>
        <circle cx="214" cy="280" r="41" fill="none" stroke="#5d5752" strokeWidth="3"/>
        <g data-wheel="">
          <circle cx="214" cy="280" r="29" fill="#a39d94" stroke="#17120f" strokeWidth="5"/>
          <circle cx="214" cy="280" r="10" fill="#6d6862" stroke="#17120f" strokeWidth="3.5"/>
          <circle cx="233" cy="280" r="3" fill="#17120f"/>
          <circle cx="223.5" cy="296.5" r="3" fill="#17120f"/>
          <circle cx="204.5" cy="296.5" r="3" fill="#17120f"/>
          <circle cx="195" cy="280" r="3" fill="#17120f"/>
          <circle cx="204.5" cy="263.5" r="3" fill="#17120f"/>
          <circle cx="223.5" cy="263.5" r="3" fill="#17120f"/>
        </g>
        <path d="M794 284L810 226Q814 214 826 214H906Q918 214 922 226L938 284Z" fill="#17120f"/>
        <circle cx="866" cy="280" r="51" fill="#34302d" stroke="#17120f" strokeWidth="7"/>
        <circle cx="866" cy="280" r="41" fill="none" stroke="#5d5752" strokeWidth="3"/>
        <g data-wheel="">
          <circle cx="866" cy="280" r="29" fill="#a39d94" stroke="#17120f" strokeWidth="5"/>
          <circle cx="866" cy="280" r="10" fill="#6d6862" stroke="#17120f" strokeWidth="3.5"/>
          <circle cx="885" cy="280" r="3" fill="#17120f"/>
          <circle cx="875.5" cy="296.5" r="3" fill="#17120f"/>
          <circle cx="856.5" cy="296.5" r="3" fill="#17120f"/>
          <circle cx="847" cy="280" r="3" fill="#17120f"/>
          <circle cx="856.5" cy="263.5" r="3" fill="#17120f"/>
          <circle cx="875.5" cy="263.5" r="3" fill="#17120f"/>
        </g>
          
              {/* route board; un-mirrored when the bus faces left */}
        <g data-sign="" style={{ transformOrigin: "468px 225px" }}>
          <rect x="278" y="177" width="380" height="96" rx="5" fill="#fffaf0" stroke="#17120f" strokeWidth="5" />
          <text x="468" y="212" textAnchor="middle" className={styles.boardMarathi} fill="#c4200f">
            {down ? "पुणे – न्यूयॉर्क" : "न्यूयॉर्क – पुणे"}
          </text>
          <text x="468" y="259" textAnchor="middle" className={styles.boardEnglish} fill="#17120f">
            {down ? "Pune to New York" : "New York to Pune"}
          </text>
        </g>
      </g>
    </svg>
  );
}
