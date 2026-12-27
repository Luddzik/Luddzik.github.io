"use client"

import type React from "react"
import { useLayoutEffect, useState } from "react"
import { games, youtubeUrl, type Game } from "../../lib/games"
import { CONTACT_EMAIL } from "../../lib/brand"
import { inert } from "../../lib/inert"
import Wordmark from "../Wordmark"
import ComingSoon from "./ComingSoon"
import ui from "./Ui.module.css"
import content from "./ContentViews.module.css"
import styles from "./PressView.module.css"

const LOGO = "logo"
const LOGOS = [
  { name: "Light, for dark backgrounds", file: "wordmark.svg", download: "iskra-wordmark", paper: false },
  { name: "Dark, for light backgrounds", file: "wordmark-ink.svg", download: "iskra-wordmark-ink", paper: true },
]

interface FoldProps {
  id: string
  open: boolean
  onToggle: () => void
  picture: React.ReactNode
  title: string
  latin?: string
  note?: string
  tag?: React.ReactNode
  children: React.ReactNode
}

/** One row of the press page. Closed it says what is inside; everything stays in the page for search engines. */
const Fold: React.FC<FoldProps> = ({ id, open, onToggle, picture, title, latin, note, tag, children }) => (
  <section id={`press-${id}`} className={`${styles.fold} ${open ? styles.open : ""}`}>
    <h2>
      <button type="button" className={styles.row} aria-expanded={open} aria-controls={`press-${id}-body`} onClick={onToggle}>
        <span className={styles.picture} aria-hidden="true">
          {picture}
        </span>
        <span className={styles.name}>
          <b>
            {title} {latin && <i>({latin})</i>}
          </b>
          {note && <span>{note}</span>}
        </span>
        <span className={styles.tag}>{tag}</span>
        <span className={styles.sign} aria-hidden="true" />
      </button>
    </h2>
    <div id={`press-${id}-body`} className={styles.body} {...inert(!open)}>
      <div>
        <div className={styles.inside}>{children}</div>
      </div>
    </div>
  </section>
)

const fact = (game: Game, label: string) => game.meta.find((item) => item.label === label)?.value

const GameKit: React.FC<{ game: Game }> = ({ game }) => (
  <>
    <div>
      <p className={styles.text}>
        {game.tagline} {game.description}
      </p>
      <dl className={styles.facts}>
        {game.pressFacts.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.links}>
        {game.factSheet && (
          <a href={game.factSheet} download>
            Fact sheet <span>TXT ↓</span>
          </a>
        )}
        {game.footage && (
          <a href={youtubeUrl(game.footage.youtubeId)} target="_blank" rel="noopener noreferrer">
            Gameplay trailer <span>YouTube ↗</span>
          </a>
        )}
        {game.store && (
          <a href={game.store.href} target="_blank" rel="noopener noreferrer">
            Store page <span>Steam ↗</span>
          </a>
        )}
      </div>
    </div>
    <div className={styles.shots} data-few={game.screenshots.length < 5 ? "" : undefined}>
      {game.screenshots.map((shot) => (
        <a key={shot.src} href={shot.download} download>
          <img src={shot.src} alt={shot.alt} loading="lazy" />
          <span>
            {shot.label} <b>{shot.download.split(".").pop()?.toUpperCase()} ↓</b>
          </span>
        </a>
      ))}
    </div>
  </>
)

/**
 * One row per game with everything about it inside: facts, links, pictures.
 * The studio's logo is a row of its own and the press address stands at the
 * top, always in sight. All rows start closed, so the page fits a screen; `#press-<slug>` opens one.
 */
const PressView: React.FC = () => {
  const [open, setOpen] = useState<string[]>([])
  /** Opened by a link: at once, or the rows above would still be moving while the page scrolls to it. */
  const [linked, setLinked] = useState<string | null>(null)

  useLayoutEffect(() => {
    const read = () => {
      const id = window.location.hash.replace(/^#press-/, "")
      if (id !== LOGO && !games.some((game) => window.location.hash === `#press-${game.slug}`)) return
      setOpen([id])
      setLinked(id)
    }
    read()
    window.addEventListener("hashchange", read)
    return () => window.removeEventListener("hashchange", read)
  }, [])

  useLayoutEffect(() => {
    if (linked) document.getElementById(`press-${linked}`)?.scrollIntoView({ block: "start" })
  }, [linked])

  const fold = (id: string) => ({
    id,
    open: open.includes(id),
    onToggle: () => {
      setLinked(null)
      setOpen((now) => (now.includes(id) ? now.filter((other) => other !== id) : [...now, id]))
    },
  })

  return (
    <>
      <div className={styles.head} data-tgroup="">
        <div>
          <span className={ui.kicker}>Iskra / Press</span>
          <h1 className={content.h1}>Press &amp; media</h1>
          <p className={content.lede}>Facts, pictures and logos for coverage of Iskra Games.</p>
        </div>
        <p className={styles.enquiries}>
          Interviews, builds or other material
          <a className={ui.textLink} href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Press enquiry")}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>

      <div className={`${styles.folds} ${linked ? styles.instant : ""}`} data-tgroup="">
        {games.map((game) => (
          <Fold
            key={game.slug}
            {...fold(game.slug)}
            title={game.title}
            latin={game.latinTitle}
            note={[fact(game, "Genre"), fact(game, "Platform")].filter(Boolean).join(", ")}
            tag={<ComingSoon game={game} />}
            picture={
              <>
                <img src={game.art.world} alt="" loading="lazy" className={game.art.scene ? styles.scene : undefined} />
                {!game.art.scene && <img src={game.art.characters} alt="" loading="lazy" className={styles.crew} />}
              </>
            }
          >
            <GameKit game={game} />
          </Fold>
        ))}
        <Fold {...fold(LOGO)} title="Iskra Games logo" note="Wordmark, light and dark" picture={<Wordmark width="58%" />}>
          <div className={styles.logos}>
            {LOGOS.map((logo) => (
              <div key={logo.file}>
                <span className={logo.paper ? styles.paper : styles.dark}>
                  <img src={`/brand/${logo.file}`} alt={`ISKRA wordmark, ${logo.paper ? "dark" : "light"}`} loading="lazy" />
                </span>
                <span>
                  {logo.name}
                  <span className={styles.formats}>
                    <a href={`/brand/${logo.file}`} download={`${logo.download}.svg`} aria-label={`${logo.name}, SVG`}>
                      SVG ↓
                    </a>
                    <a href={`/brand/${logo.download}.png`} download aria-label={`${logo.name}, PNG`}>
                      PNG ↓
                    </a>
                  </span>
                </span>
              </div>
            ))}
          </div>
        </Fold>
      </div>
      <p className={content.small}>Pictures and footage show games in development.</p>
    </>
  )
}

export default PressView
