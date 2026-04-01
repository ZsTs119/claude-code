import React from 'react'
import { Box, Text } from '../../ink.js'

const BRAND_BG = '#ee5a32'
const BRAND_TEXT = '#fff4ea'
const BRAND_ACCENT = '#2cd4ff'
const WORDMARK_WIDTH = 22
const ICON_WIDTH = 10

export const PATCH_X_LOGO_WIDTH = WORDMARK_WIDTH + ICON_WIDTH

const LOGO_ROWS = [
  { wordmark: '', icon: '.------.' },
  { wordmark: '█▀█ ▄▀▄ ▀█▀ ▄▀▀ █ █', icon: '| \\  / |' },
  { wordmark: '█▀▀ █▀█  █  █   █▀█', icon: '|  ><  |' },
  { wordmark: '▀   ▀ ▀  ▀  ▀▀▀ ▀ ▀', icon: '| /  \\ |' },
  { wordmark: '', icon: "'------'" },
] as const

function centerPad(value: string, width: number) {
  const padding = Math.max(0, width - value.length)
  const left = Math.floor(padding / 2)
  const right = padding - left
  return `${' '.repeat(left)}${value}${' '.repeat(right)}`
}

export function PatchXLogo() {
  return (
    <Box width={PATCH_X_LOGO_WIDTH} flexDirection="column">
      {LOGO_ROWS.map((row, index) => (
        <Box key={index}>
          <Text
            color={BRAND_TEXT}
            backgroundColor={BRAND_BG}
            bold={row.wordmark.length > 0}
          >
            {centerPad(row.wordmark, WORDMARK_WIDTH)}
          </Text>
          <Text color={BRAND_ACCENT} backgroundColor={BRAND_BG} bold>
            {centerPad(row.icon, ICON_WIDTH)}
          </Text>
        </Box>
      ))}
    </Box>
  )
}
