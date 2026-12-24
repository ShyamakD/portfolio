"use client";

import { Fragment, useState, type CSSProperties } from "react";
import { projects } from "./content";
import { Points } from "./points";
import { ProjectArt } from "./project-art";
import styles from "./home.module.css";

/* Puts a poster's details right after the row it sits in, for a given column count. */
const afterRow = (i: number, columns: number) => (Math.floor(i / columns) * columns + columns - 1) * 2 + 1;

export function Projects() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className={styles.posters}>
      {projects.map(({ name, short, stack, note, link, description, points }, i) => {
        const isOpen = open === name;
        return (
          <Fragment key={name}>
            <h3 className={styles.poster} style={{ order: i * 2 }}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`project-${i}`}
                onClick={() => setOpen(isOpen ? null : name)}
              >
                <ProjectArt name={name} className={styles.posterArt} />
                <span className={styles.posterText}>
                  <span className={styles.posterName}>{name}</span>
                  <span>{short}</span>
                </span>
              </button>
            </h3>
            <div
              id={`project-${i}`}
              className={styles.panel}
              hidden={!isOpen}
              style={{ "--three": afterRow(i, 3), "--two": afterRow(i, 2), "--one": i * 2 + 1 } as CSSProperties}
            >
              <p className={styles.panelName} aria-hidden="true">
                {name}
              </p>
              <p className={styles.stack}>{stack}</p>
              {(note || link) && (
                <p>
                  {note}
                  {note && link && " · "}
                  {link && (
                    <a className={styles.link} href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                      <span className={styles.srOnly}> for {name}</span>
                    </a>
                  )}
                </p>
              )}
              <p className={styles.description}>{description}</p>
              {points && <Points points={points} />}
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
