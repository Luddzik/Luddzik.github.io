"use client"

import type React from "react"
import StampField from "./StampField"
import type { AmbienceProps } from "./types"

/** Suk Nak Tob: the cat's paw stamp comes down on the night sky, again and again. */
const SukNakTobAmbience: React.FC<AmbienceProps> = (props) => (
  <StampField {...props} src="/media/suk-nak-tob/print.webp" />
)

export default SukNakTobAmbience
