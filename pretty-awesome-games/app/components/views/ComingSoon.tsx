import type React from "react"
import type { Game } from "../../lib/games"
import ui from "./Ui.module.css"

/** The tag of a game that isn't out yet. It goes by itself once `comingSoon` is taken out of games.ts. */
const ComingSoon: React.FC<{ game: Game }> = ({ game }) =>
  game.comingSoon ? <span className={ui.tag}>Coming soon</span> : null

export default ComingSoon
