"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { fullTitle, games, youtubeUrl, type Game } from "../../lib/games"
import { CONTACT_EMAIL, HAS_LEGAL_ENTITY, LEGAL_ENTITY_LINE } from "../../lib/brand"
import ComingSoon from "./ComingSoon"
import ui from "./Ui.module.css"
import styles from "./ContentViews.module.css"

/*
 * The inner pages: Games, Company, Press, Contact, and a game's footage. Each
 * is a readable column on a flat surface inside the stationary frame. None of
 * the copy here counts the games — it all derives from `lib/games.ts`.
 */

export const GamesIndexView: React.FC = () => (
  <>
    <div className={styles.masthead} data-tgroup="">
      <span className={ui.kicker}>Iskra / Games</span>
      <h1 className={styles.h1}>Games</h1>
      <p className={styles.lede}>Explore our games and find out where to play them.</p>
    </div>

    <div className={styles.catalog} data-tgroup="">
      {games.map((game) => (
        <a key={game.slug} className={styles.card} href={`#${game.slug}`}>
          <div className={styles.cardArt} style={{ backgroundImage: `url(${game.art.world})` }}>
            <img
              className={game.art.scene ? styles.cardScene : undefined}
              src={game.art.characters}
              alt={game.art.alt}
              loading="lazy"
            />
          </div>
          <div className={styles.cardTag}>
            <ComingSoon game={game} />
          </div>
          <h2>
            {fullTitle(game)} <span aria-hidden="true">↗</span>
          </h2>
          <p className={styles.cardTagline}>{game.tagline}</p>
          <dl className={styles.cardMeta}>
            {game.meta
              .filter((item) => item.label !== "Status")
              .slice(0, 2)
              .map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </a>
      ))}
    </div>
  </>
)

const STUDIO_FACTS = [
  { label: "Studio", value: "Independent, small by choice" },
  { label: "Based in", value: "Poland" },
  { label: "Engine", value: "Unity" },
  { label: "Platforms", value: "PC, iPhone and Android" },
]

export const CompanyView: React.FC = () => (
  <div className={styles.company}>
    <div data-tgroup="">
      <span className={ui.kicker}>Iskra / Company</span>
      <h1 className={styles.h1}>Company</h1>
      <div className={styles.largeSlash} aria-hidden="true">
        /
      </div>
    </div>

    <div className={styles.prose} data-tgroup="">
      <h2>A spark is only the beginning.</h2>
      <p>
        <i>Iskra</i> means &ldquo;spark&rdquo; in Polish. We&rsquo;re an independent game studio
        based in Poland, making games with their own character.
      </p>
      <p>
        We pick ideas we can finish, build them properly, and put them in front of players rather
        than sitting on them. That means taking on a handful of things at a time and giving each one
        real attention — systems that hold up when you look at the numbers behind them, and a first
        session that teaches itself.
      </p>
      <p>Everything we ship is built in-house, from first prototype to store page.</p>

      <dl className={styles.facts}>
        {STUDIO_FACTS.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.actions}>
        <a className={ui.action} href="#games">
          Explore the games <span aria-hidden="true">↗</span>
        </a>
        <a className={ui.textLink} href="#contact">
          Work or collaboration enquiries
        </a>
      </div>
    </div>
  </div>
)

export const ContactView: React.FC = () => {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
    } catch {
      /* Clipboard blocked — the mailto link beside this still works. */
    }
  }

  return (
    <>
      <div data-tgroup="">
        <span className={ui.kicker}>Iskra / Contact</span>
        <h1 className={styles.h1}>Contact</h1>
        <p className={styles.lede}>
          Players, press, and anyone who wants to work with us: we&rsquo;d like to hear from you. We
          read everything and reply to what we can.
        </p>
        <div className={styles.emailRow}>
          <a className={styles.email} href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL} <span aria-hidden="true">↗</span>
          </a>
          <button type="button" className={styles.copy} onClick={copyAddress} aria-live="polite">
            {copied ? "Copied" : "Copy address"}
          </button>
        </div>
      </div>

      <div className={styles.audiences} data-tgroup="">
        <a href="#games">
          <span>Players</span>
          <h2>Play our games ↗</h2>
          <p>Gameplay, store pages and what we&rsquo;re working on now.</p>
        </a>
        <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Work or collaboration")}`}>
          <span>Work with us</span>
          <h2>Work or collaboration enquiries ↗</h2>
          <p>Join a project, or make something together.</p>
        </a>
        <a href="#press">
          <span>Press &amp; creators</span>
          <h2>Facts &amp; media ↗</h2>
          <p>Game information, screenshots and footage.</p>
        </a>
      </div>

      <div className={styles.details} data-tgroup="">
        <span className={ui.kicker}>Based in Poland</span>
        {HAS_LEGAL_ENTITY && <p>{LEGAL_ENTITY_LINE}</p>}
      </div>
    </>
  )
}

/**
 * The trailer stays a poster until the viewer presses play: nothing is fetched
 * from YouTube before that, and leaving the view unloads the player so it
 * stops playing behind the next one.
 */
export const GameplayView: React.FC<{ game: Game; active: boolean }> = ({ game, active }) => {
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!active) setPlaying(false)
  }, [active])

  return (
    <>
      <div className={styles.footageHeading} data-tgroup="">
        <div>
          <span className={ui.kicker}>
            {fullTitle(game)} / {game.meta.find((item) => item.label === "Status")?.value}
          </span>
          <h1 className={styles.h1Small}>Gameplay trailer</h1>
        </div>
        <a className={ui.textLink} href={`#${game.slug}`}>
          Back to {fullTitle(game)} ↗
        </a>
      </div>
      {game.footage && (
        <div className={styles.video} data-tgroup="">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${game.footage.youtubeId}?autoplay=1&rel=0`}
              title={`${fullTitle(game)} gameplay trailer`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button
              type="button"
              className={styles.videoPoster}
              onClick={() => setPlaying(true)}
              aria-label={`Play the ${fullTitle(game)} gameplay trailer`}
            >
              <img src={game.footage.poster} alt="" loading="lazy" />
              <span aria-hidden="true">▶</span>
            </button>
          )}
        </div>
      )}
      <p className={styles.small}>
        Footage shows a game in development. Plays from YouTube.{" "}
        {game.footage && (
          <a className={ui.textLink} href={youtubeUrl(game.footage.youtubeId)} target="_blank" rel="noopener noreferrer">
            Open on YouTube ↗
          </a>
        )}
      </p>
    </>
  )
}
