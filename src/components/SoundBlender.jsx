import { useEffect, useRef, useState } from 'react'
import Button from './Button'

const WORDS = [['c', 'a', 't'], ['d', 'o', 'g'], ['s', 'u', 'n'], ['p', 'i', 'g'], ['h', 'e', 'n'], ['b', 'u', 's']]
const STEP_MS = 500
const TILE_TINTS = ['bg-orange-tint border-orange', 'bg-blue-tint border-blue', 'bg-green-tint border-green']

export default function SoundBlender() {
  const [index, setIndex] = useState(0)
  const [active, setActive] = useState(-1)
  const [blended, setBlended] = useState('')
  const timers = useRef([])
  const sounds = WORDS[index]

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))
  useEffect(() => clearTimers, [])

  const flash = (i) => { setActive(i); later(() => setActive(-1), 450) }

  const blend = () => {
    clearTimers()
    setBlended('')
    sounds.forEach((_, i) => later(() => flash(i), i * STEP_MS))
    later(() => setBlended(sounds.join('')), sounds.length * STEP_MS)
  }

  const nextWord = () => {
    clearTimers()
    setIndex((index + 1) % WORDS.length)
    setActive(-1)
    setBlended('')
  }

  return (
    <div
      className="rounded-2xl border-[3px] border-indigo bg-white p-6 text-center shadow-hard-lg transition-transform duration-200 hover:rotate-0 md:rotate-1"
      aria-label="Sound blending demo"
    >
      <p className="mb-1 font-display text-lg font-extrabold text-indigo">Sound it out</p>
      <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.14em] text-muted">Tap each sound, then blend</p>
      <div className="flex justify-center gap-2 sm:gap-2.5">
        {sounds.map((sound, i) => (
          <button
            key={`${sound}-${i}`}
            type="button"
            aria-label={`Sound ${sound}`}
            onClick={() => flash(i)}
            className={`h-[84px] w-16 cursor-pointer rounded-xl border-[3px] font-display text-4xl font-extrabold text-ink transition-all duration-150 sm:h-[104px] sm:w-20 sm:text-5xl ${
              active === i
                ? '-translate-y-2 border-indigo bg-indigo text-white shadow-hard-sm'
                : TILE_TINTS[i % TILE_TINTS.length]
            }`}
          >
            {sound}
          </button>
        ))}
      </div>
      <p className="my-4 min-h-12 font-display text-4xl font-extrabold text-indigo-dark" aria-live="polite">
        {blended || <span className="text-muted" aria-hidden="true">· · ·</span>}
      </p>
      <div className="flex justify-center gap-2">
        <Button small onClick={blend}>Blend it</Button>
        <Button small variant="secondary" onClick={nextWord}>New word</Button>
      </div>
    </div>
  )
}
