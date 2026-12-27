/**
 * The lineup. This array is the only place the games are enumerated — the home
 * columns, the Games index, each game's own page, the Press kit and the footer's
 * store link are all derived from it. Never write copy elsewhere that counts
 * the games; it goes stale the day the next project starts.
 *
 * Echoes of Stone must not appear here, in any form (REBRAND.md §2).
 */

export interface Fact {
  label: string
  value: string
}

export interface Screenshot {
  /** Web-sized image shown on the page. */
  src: string
  /** Full-resolution original offered as the download. */
  download: string
  label: string
  alt: string
}

export interface Game {
  /** Also the hash route of the game's page: `#neuroshift`. */
  slug: string
  title: string
  /** The title in Latin letters, when it is written in another script. Shown after it in brackets. */
  latinTitle?: string
  /** Not out yet: every place that shows the game carries the tag "Coming soon". Take it out on release day. */
  comingSoon?: boolean
  tagline: string
  description: string
  /** Genre / Status / Platform — what press scans for. Shown on the game page and the index. */
  meta: Fact[]
  /** Longer form of the same, for the press kit. */
  pressFacts: Fact[]
  /** Where players can get or wishlist the game — its store page. */
  store?: { label: string; href: string }
  /** What exists but isn't linkable yet. */
  note?: string
  art: {
    /** Full-bleed environment behind the characters. */
    world: string
    /** Transparent character group, composited over the world. */
    characters: string
    alt: string
    /**
     * World and characters are two layers of ONE picture, landscape 16:9 (2400×1350),
     * the figure at 69 % of the width, the left 42 % quiet and dark for the text, the
     * top 20 % calm for the lettering. The brief is `design/iskra-games-r12/prompts/base.txt`.
     * Without it the characters stand free, at their own size, in front of the world.
     */
    scene?: boolean
    /** The lettering in cream, for the front page, when `title` is too dark for the wall of the picture. */
    titleLight?: string
    /** The darkest colour of the picture; behind the text it runs out into this. */
    night?: string
    /** The game's own lettering, transparent. Without it the title is set in the site's type. */
    title?: string
  }
  /**
   * Key of this game's own background animation in `components/ambience/`.
   * Every game gets a unique one, drawn behind its characters.
   */
  ambience: string
  screenshots: Screenshot[]
  /** The trailer on YouTube — embedded on the game's gameplay page, loaded only on play. */
  footage?: { youtubeId: string; poster: string }
  /** Plain-text fact sheet for press. */
  factSheet?: string
}

export const games: Game[] = [
  {
    slug: "neuroshift",
    title: "NeuroShift",
    comingSoon: true,
    tagline: "Build your squad from what you kill.",
    description:
      "Take a crew down the lift, tear parts off the machines you destroy, bolt them onto your own units, and decide how deep you dare to go — nothing you carry is yours until you ride back up.",
    meta: [
      { label: "Status", value: "Coming soon" },
      { label: "Genre", value: "Turn-based squad tactics" },
      { label: "Platform", value: "PC (Steam)" },
      { label: "Players", value: "Offline single player" },
    ],
    pressFacts: [
      { label: "Developer", value: "Iskra Games · Poland" },
      { label: "Genre", value: "Turn-based squad-tactics roguelite" },
      { label: "Platform / mode", value: "PC (Steam) · Offline single player" },
      { label: "Availability", value: "Coming soon · Wishlist on Steam" },
    ],
    store: { label: "Wishlist on Steam", href: "https://store.steampowered.com/app/5451690/NEUROSHIFT/" },
    art: {
      world: "/media/neuroshift/world.webp",
      characters: "/media/neuroshift/crew.webp",
      alt: "The NeuroShift squad — three units over an alien city",
    },
    ambience: "neuroshift",
    screenshots: [
      {
        src: "/media/neuroshift/key-art.webp",
        download: "/media/neuroshift/neuroshift-key-art.jpg",
        label: "Key art",
        alt: "NeuroShift key art: three units and their machines over an alien city",
      },
      {
        src: "/media/neuroshift/auto-battle.webp",
        download: "/media/neuroshift/neuroshift-auto-battle.jpg",
        label: "Combat, auto battle",
        alt: "NeuroShift combat on auto battle",
      },
      {
        src: "/media/neuroshift/command-deck.webp",
        download: "/media/neuroshift/neuroshift-command-deck.jpg",
        label: "Combat, command deck",
        alt: "NeuroShift combat with the command deck open",
      },
      {
        src: "/media/neuroshift/loadout.webp",
        download: "/media/neuroshift/neuroshift-loadout.jpg",
        label: "Swapping a weapon part",
        alt: "NeuroShift weapon swap comparing part stats",
      },
      {
        src: "/media/neuroshift/survey.webp",
        download: "/media/neuroshift/neuroshift-survey.jpg",
        label: "The Survey",
        alt: "NeuroShift survey map choosing the next contact",
      },
      {
        src: "/media/neuroshift/strike.webp",
        download: "/media/neuroshift/neuroshift-strike.jpg",
        label: "Combat, a strike lands",
        alt: "NeuroShift combat with a strike landing",
      },
      {
        src: "/media/neuroshift/assembly.webp",
        download: "/media/neuroshift/neuroshift-assembly.jpg",
        label: "Squad assembly",
        alt: "NeuroShift squad assembly with fitted parts",
      },
      {
        src: "/media/neuroshift/base.webp",
        download: "/media/neuroshift/neuroshift-base.jpg",
        label: "The base",
        alt: "NeuroShift base interior",
      },
      {
        src: "/media/neuroshift/preparation.webp",
        download: "/media/neuroshift/neuroshift-preparation.jpg",
        label: "Preparation",
        alt: "NeuroShift squad preparation before a descent",
      },
      {
        src: "/media/neuroshift/extract.webp",
        download: "/media/neuroshift/neuroshift-extract.jpg",
        label: "Extract or go deeper",
        alt: "NeuroShift survey choosing to extract or go deeper",
      },
    ],
    footage: {
      youtubeId: "crmBUCCD96g",
      poster: "/media/neuroshift/trailer.webp",
    },
    factSheet: "/media/neuroshift/neuroshift-facts.txt",
  },
  {
    slug: "suk-nak-tob",
    title: "ศึกนักตอบ",
    latinTitle: "Suk Nak Tob",
    comingSoon: true,
    tagline: "Say what everyone else would say.",
    description:
      "Every question has up to six answers hiding behind a cat. Type what you think most people in Thailand would say: the more common the answer, the more points it brings. Play a quick match, or open a room and send the number to friends.",
    meta: [
      { label: "Status", value: "Coming soon" },
      { label: "Genre", value: "Survey guessing game" },
      { label: "Platform", value: "iPhone & Android" },
      { label: "Players", value: "Online, up to 20 in a friends room" },
      { label: "Language", value: "Thai" },
    ],
    pressFacts: [
      { label: "Developer", value: "Iskra Games · Poland" },
      { label: "Genre", value: "Survey guessing game" },
      { label: "Language", value: "Thai" },
      { label: "Platform / mode", value: "iPhone & Android · Online multiplayer" },
      { label: "Players", value: "Up to 20 in a friends room" },
      { label: "Availability", value: "Coming soon · For release in Thailand" },
    ],
    note: "Coming to the App Store and Google Play in Thailand.",
    art: {
      world: "/media/suk-nak-tob/world.webp",
      characters: "/media/suk-nak-tob/crew.webp",
      alt: "A deadpan ginger cat lies across a balcony at dusk, its arm and tail over the shutters that hide the answers",
      scene: true,
      night: "#150b16",
      title: "/media/suk-nak-tob/title.webp",
    },
    ambience: "suk-nak-tob",
    screenshots: [
      {
        src: "/media/suk-nak-tob/key-art.webp",
        download: "/media/suk-nak-tob/suk-nak-tob-key-art.jpg",
        label: "Key art",
        alt: "ศึกนักตอบ (Suk Nak Tob) key art: a ginger cat lies over the shutters that hide the answers",
      },
      {
        src: "/media/suk-nak-tob/play.webp",
        download: "/media/suk-nak-tob/suk-nak-tob-play.jpg",
        label: "Home and a question",
        alt: "ศึกนักตอบ (Suk Nak Tob) home screen, a question, and the same question with three answers found",
      },
      {
        src: "/media/suk-nak-tob/together.webp",
        download: "/media/suk-nak-tob/suk-nak-tob-together.jpg",
        label: "Friends, stamps and stickers",
        alt: "ศึกนักตอบ (Suk Nak Tob) friends room, stamp card and sticker collection",
      },
    ],
    factSheet: "/media/suk-nak-tob/suk-nak-tob-facts.txt",
  },
  {
    /* Working title. Changing it: this entry and public/media/suk-nak-mua/. */
    slug: "suk-nak-mua",
    title: "ศึกนักมั่ว",
    latinTitle: "Suk Nak Mua",
    comingSoon: true,
    tagline: "Say what nobody else would say.",
    description:
      "Everybody gets the same silly question and makes up an answer. Then everybody votes for the best one without knowing who wrote it. Play with strangers, or open a room and send the code to friends.",
    meta: [
      { label: "Status", value: "Coming soon" },
      { label: "Genre", value: "Party game of made-up answers" },
      { label: "Platform", value: "iPhone & Android" },
      { label: "Players", value: "Online, up to 12 in a friends room" },
      { label: "Language", value: "Thai and English" },
    ],
    pressFacts: [
      { label: "Developer", value: "Iskra Games · Poland" },
      { label: "Genre", value: "Party game of made-up answers" },
      { label: "Language", value: "Thai and English" },
      { label: "Platform / mode", value: "iPhone & Android · Online multiplayer" },
      { label: "Players", value: "Up to 12 in a friends room" },
      { label: "Availability", value: "Coming soon" },
    ],
    note: "Coming to the App Store and Google Play.",
    art: {
      world: "/media/suk-nak-mua/world.webp",
      characters: "/media/suk-nak-mua/crew.webp",
      alt: "A Siamese cat sprawls in an armchair on a small stage and holds up the winning answer",
      scene: true,
      night: "#14060c",
      title: "/media/suk-nak-mua/title.webp",
      titleLight: "/media/suk-nak-mua/title-cream.webp",
    },
    ambience: "suk-nak-mua",
    screenshots: [
      {
        src: "/media/suk-nak-mua/key-art.webp",
        download: "/media/suk-nak-mua/suk-nak-mua-key-art.jpg",
        label: "Key art",
        alt: "ศึกนักมั่ว (Suk Nak Mua) key art: a Siamese cat in an armchair on a stage holds up the winning answer",
      },
    ],
    factSheet: "/media/suk-nak-mua/suk-nak-mua-facts.txt",
  },
]

/** How many games get a column on the home page; the rest live on the Games index. */
export const FEATURED_LIMIT = 6

export const featuredGames = games.slice(0, FEATURED_LIMIT)

/** The footer's store link goes to the first game that has a store page. */
export const storeGame = games.find((game) => game.store)

/** "ศึกนักตอบ (Suk Nak Tob)", or simply the title. */
export const fullTitle = (game: Game) =>
  game.latinTitle ? `${game.title} (${game.latinTitle})` : game.title

export const findGame = (slug: string) => games.find((game) => game.slug === slug)

export const youtubeUrl = (id: string) => `https://youtu.be/${id}`
