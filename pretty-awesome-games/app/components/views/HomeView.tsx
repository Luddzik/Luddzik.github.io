"use client"

import type React from "react"
import { useState } from "react"
import { AMBIENCE } from "../ambience"
import { featuredGames, fullTitle } from "../../lib/games"
import { inert } from "../../lib/inert"
import ComingSoon from "./ComingSoon"
import ui from "./Ui.module.css"
import styles from "./HomeView.module.css"

/**
 * The front page is the games, all of them at once: slanted columns side by
 * side, the way FromSoftware shows its own (owner's reference). One is wider and
 * in colour and carries the game's lettering; the others wait in black and
 * white. A picture never changes size when its column opens — the column only
 * uncovers more of it.
 *
 * The whole artwork is the way in: pointing at a column brings it into colour,
 * and clicking the lit one goes to the game. On touch there's no hover, so the
 * first tap lights a column and the second goes through. On a phone the lit
 * game fills the page and the others stand in a row beneath it.
 */
const HomeView: React.FC<{ active: boolean }> = ({ active }) => {
  const [focused, setFocused] = useState(0)

  return (
    <>
      <h1 className="visually-hidden">Iskra Games — independent games from Poland</h1>

      <div className={styles.stage}>
        <div className={styles.columns} data-count={featuredGames.length}>
          {featuredGames.map((game, i) => {
            const isFocused = i === focused
            const Ambience = AMBIENCE[game.ambience]
            return (
              <article
                key={game.slug}
                className={`${styles.column} ${isFocused ? styles.active : ""} ${game.art.scene ? styles.painted : ""}`}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setFocused(i)
                }}
                onFocus={(event) => {
                  /* Tapping the art focuses its link before the click; that tap must only light the column. */
                  if (event.target.tabIndex !== -1) setFocused(i)
                }}
              >
                <a
                  className={styles.picture}
                  href={`#${game.slug}`}
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={(event) => {
                    if (!isFocused) {
                      event.preventDefault()
                      setFocused(i)
                    }
                  }}
                >
                  <div className={styles.art}>
                    <img className={styles.layer} src={game.art.world} alt="" />
                    {Ambience && <Ambience active={active && isFocused} />}
                    <img className={game.art.scene ? styles.layer : styles.crew} src={game.art.characters} alt="" />
                  </div>
                  <div className={styles.shade} />
                </a>

                <div className={styles.name} data-tgroup={isFocused ? "" : undefined} aria-hidden={!isFocused}>
                  <h2>
                    {game.art.title ? (
                      <img src={game.art.titleLight ?? game.art.title} alt={fullTitle(game)} />
                    ) : (
                      <span>{game.title}</span>
                    )}
                  </h2>
                </div>

                <div className={styles.more} data-tgroup={isFocused ? "" : undefined} {...inert(!isFocused)}>
                  <a className={ui.action} href={`#${game.slug}`}>
                    Discover {game.latinTitle ?? game.title} <span aria-hidden="true">↗</span>
                  </a>
                </div>

                <button
                  type="button"
                  className={styles.choose}
                  aria-pressed={isFocused}
                  aria-label={`Show ${fullTitle(game)}`}
                  onClick={() => setFocused(i)}
                  data-tgroup=""
                >
                  <b>{game.latinTitle ?? game.title}</b>
                  <ComingSoon game={game} />
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </>
  )
}

export default HomeView
