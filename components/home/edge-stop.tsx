"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AluVadi, ChanaPuri, Misal, Spdp, VadaPav } from "./dishes";
import { KonkanRailway, Raigad, ShaniwarWada, Sindhudurg, Sinhagad, Tarkarli } from "./places";
import styles from "./home.module.css";

/* Food and places live at the screen edges, apart from the work itself. */
type Stop = {
  Art: (props: { open: boolean }) => React.ReactNode;
  marathi: string;
  english: string;
  about: string;
  steps?: [ingredient: string, method: string][];
  where?: string;
  tip?: string;
};

const stops = {
  vadaPav: {
    Art: VadaPav,
    marathi: "वडापाव",
    english: "Vada pav",
    about: "A spiced potato fritter in a bread roll. Pune eats it standing up.",
    steps: [
      ["Green chilli", "Fry it whole, then toss in salt."],
      ["Potato fritter", "Mash potato with garlic, chilli, turmeric and mustard seeds. Dip in chickpea batter and deep fry."],
      ["Garlic chutney", "Pound garlic, dried coconut and red chilli."],
      ["Bread roll", "Slit a soft pav, spread the chutney, press the fritter in."],
    ],
  },
  aluVadi: {
    Art: AluVadi,
    marathi: "अळूवडी",
    english: "Alu vadi",
    about: "Taro leaves rolled up with a sweet, sour and spicy batter.",
    steps: [
      ["Sesame seeds", "Crackle in hot oil and pour over at the end."],
      ["The roll", "Roll the leaves tight, steam, slice, then fry until crisp."],
      ["Spiced batter", "Mix chickpea flour, tamarind, jaggery and chilli into a thick paste."],
      ["Taro leaf", "Trim the veins, spread the batter and stack a few leaves."],
    ],
  },
  spdp: {
    Art: Spdp,
    marathi: "एसपीडीपी",
    english: "SPDP",
    about: "Sev potato dahi puri. Crisp shells, cold yogurt, six to a plate. Eat each one in a single bite.",
    steps: [
      ["Pomegranate", "Scatter on top with fresh coriander."],
      ["Sev", "Add a big handful of crunchy chickpea noodles."],
      ["Yogurt", "Whisk with a little sugar. Spoon over with tamarind chutney."],
      ["Puri shell", "Crack the top open and fill with mashed potato."],
    ],
  },
  chanaPuri: {
    Art: ChanaPuri,
    marathi: "चणा पुरी",
    english: "Chana puri",
    about: "Chickpea curry with palak puri, a puffed spinach bread.",
    steps: [
      ["Chickpeas", "Soak overnight, then boil until soft."],
      ["Curry", "Cook onion, tomato, ginger, garlic and spices. Add the chickpeas and simmer."],
      ["Spinach puris", "Knead spinach purée into the dough, roll small rounds and deep fry."],
      ["The plate", "Serve right away, while the puris are hot."],
    ],
  },
  misal: {
    Art: Misal,
    marathi: "मिसळ",
    english: "Puneri misal",
    about: "Spicy sprout curry under a pile of crunch. Breakfast, believe it or not.",
    steps: [
      ["Farsan", "Add the crunchy mix last, so it stays crunchy."],
      ["Onion and lemon", "Chop the onion fine and squeeze the lemon over."],
      ["Sprout curry", "Simmer sprouted moth beans with onion, coconut and red chilli."],
      ["Bread rolls", "Tear and dip. Ask for more curry."],
    ],
  },
  shaniwarWada: {
    Art: ShaniwarWada,
    marathi: "शनिवारवाडा",
    english: "Shaniwar Wada",
    where: "Pune",
    about:
      "The palace of the Peshwas, who ran the Maratha empire from here in the 1700s. A fire in 1828 took most of it. The walls and the great gate still stand.",
    tip: "Look for the iron spikes on the gate. They were there to stop elephants.",
  },
  sinhagad: {
    Art: Sinhagad,
    marathi: "सिंहगड",
    english: "Sinhagad Fort",
    where: "Near Pune",
    about:
      "The Lion Fort, a steep hill fort outside the city. Tanaji Malusare died winning it back for the Marathas in 1670.",
    tip: "Hike up early, then eat pithla bhakri at the top.",
  },
  raigad: {
    Art: Raigad,
    marathi: "रायगड",
    english: "Raigad Fort",
    where: "Near Mahad, Konkan",
    about:
      "Shivaji Maharaj's capital, on a hilltop ringed by cliffs. He was crowned here in 1674. A canopy marks where the throne stood.",
    tip: "Climb the 1,700 or so steps, or cheat and take the ropeway.",
  },
  sindhudurg: {
    Art: Sindhudurg,
    marathi: "सिंधुदुर्ग",
    english: "Sindhudurg Fort",
    where: "Malvan, Konkan coast",
    about:
      "A fort on an island, built by Shivaji Maharaj in the 1660s to guard the coast. Its walls wind around the shore for about 3 km.",
    tip: "Take the boat from Malvan. The gate stays hidden until you are nearly at it.",
  },
  tarkarli: {
    Art: Tarkarli,
    marathi: "तारकर्ली",
    english: "Tarkarli beach",
    where: "Near Malvan, Konkan coast",
    about: "Pale sand, coconut palms and clear water in the south of the Konkan.",
    tip: "Go snorkelling, then find a Malvani fish thali.",
  },
  konkanRailway: {
    Art: KonkanRailway,
    marathi: "कोकण रेल्वे",
    english: "Konkan Railway",
    where: "Along the Konkan coast",
    about:
      "A coastal line cut through the hills, with around 90 tunnels and some very tall bridges. It fully opened in 1998.",
    tip: "Take it in the monsoon, when the hills turn green.",
  },
} satisfies Record<string, Stop>;

/* Where a drawing sits in its margin: width and left offset in % of the margin, tilt in degrees. */
export type Spot = { stop: keyof typeof stops; size: number; x: number; tilt: number };

export function EdgeStop({ stop, size, x, tilt }: Spot) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const card = useId();

  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  /* A tab left open during an edit can still ask for a stop that was since removed. */
  const details: Stop | undefined = stops[stop];
  if (!details) return null;
  const { Art, marathi, english, about, steps, where, tip } = details;

  return (
    <aside ref={root} className={`${styles.stopItem} ${open ? styles.isOpen : ""}`}
      style={{ "--size": `${size}%`, "--x": `${x}%`, "--tilt": `${tilt}deg` } as React.CSSProperties}
    >
      <button
        type="button"
        className={styles.stopButton}
        aria-expanded={open}
        aria-controls={card}
        aria-label={`${english}: ${steps ? "recipe" : "about this place"}`}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.stopArt}>
          <Art open={open} />
        </span>
        <span className={styles.stopMarathi} lang="mr">
          {marathi}
        </span>
        <span className={styles.stopEnglish}>{english}</span>
      </button>
      <div id={card} className={styles.card} hidden={!open}>
        <button type="button" className={styles.close} aria-label="Close" onClick={() => setOpen(false)}>
          ×
        </button>
        {/* Phones show the drawing here, where there is room for it. */}
        {open && (
          <div className={styles.cardArt}>
            <Art open />
          </div>
        )}
        <p className={styles.cardTitle}>{english}</p>
        {where && <p className={styles.stack}>{where}</p>}
        <p>{about}</p>
        {steps && (
          <ol className={styles.recipe}>
            {steps.map(([ingredient, method]) => (
              <li key={ingredient}>
                <strong>{ingredient}</strong>
                <span>{method}</span>
              </li>
            ))}
          </ol>
        )}
        {tip && <p className={styles.tip}>{tip}</p>}
      </div>
    </aside>
  );
}
