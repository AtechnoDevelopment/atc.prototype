import { useEffect, useRef, useState } from 'react'
import Button from './Button'
import { Volume2, VolumeX } from './Icons'

const WORDS = [['c', 'a', 't'], ['d', 'o', 'g'], ['s', 'u', 'n'], ['p', 'i', 'g'], ['h', 'e', 'n'], ['b', 'u', 's']]
const STEP_MS = 500
const TILE_TINTS = ['bg-orange-tint border-orange', 'bg-blue-tint border-blue', 'bg-green-tint border-green']

// Text hints for the speech engine so it says the phoneme, not the letter name.
const SOUND_HINTS = {
  a: 'ah', b: 'buh', c: 'kuh', d: 'duh', e: 'eh', g: 'guh', h: 'huh',
  i: 'ih', n: 'nuh', o: 'aw', p: 'puh', s: 'sss', t: 'tuh', u: 'uh',
}

export default function SoundBlender() {
  const [index, setIndex] = useState(0)
  const [active, setActive] = useState(-1)
  const [blended, setBlended] = useState('')
  const [soundOn, setSoundOn] = useState(true)
  const soundOnRef = useRef(true)
  const voice = useRef(null)
  const timers = useRef([])
  const sounds = WORDS[index]
  const word = sounds.join('')

  const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null
  const canSpeak = Boolean(synth && typeof window.SpeechSynthesisUtterance === 'function')

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  useEffect(() => {
    if (!canSpeak) return
    const loadVoices = () => {
      const voices = synth.getVoices()
      const english = voices.filter((v) => v.lang?.toLowerCase().startsWith('en'))
      voice.current =
        english.find((v) => /google us english/i.test(v.name)) ||
        english.find((v) => /samantha|aria|jenny|zira|david/i.test(v.name)) ||
        english[0] ||
        null
    }
    loadVoices()
    synth.addEventListener?.('voiceschanged', loadVoices)
    return () => {
      synth.removeEventListener?.('voiceschanged', loadVoices)
      synth.cancel()
      clearTimers()
    }
  }, [canSpeak, synth])

  const say = (text, rate = 0.9) => {
    if (!canSpeak || !soundOnRef.current || !text) return
    synth.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'en-US'
    utterance.rate = rate
    utterance.pitch = 1
    if (voice.current) utterance.voice = voice.current
    // Chrome can drop an utterance queued in the same tick as cancel().
    later(() => { if (soundOnRef.current) synth.speak(utterance) }, 0)
  }

  const toggleSound = () => {
    const next = !soundOnRef.current
    soundOnRef.current = next
    setSoundOn(next)
    if (!next) synth?.cancel()
  }

  const flash = (i) => { setActive(i); later(() => setActive(-1), 450) }

  const tapSound = (sound, i) => {
    flash(i)
    say(SOUND_HINTS[sound] ?? sound, 0.8)
  }

  const blend = () => {
    clearTimers()
    setBlended('')
    synth?.cancel()
    sounds.forEach((sound, i) =>
      later(() => {
        flash(i)
        say(SOUND_HINTS[sound] ?? sound, 0.8)
      }, i * STEP_MS),
    )
    later(() => {
      setBlended(word)
      say(word, 0.9)
    }, sounds.length * STEP_MS)
  }

  const nextWord = () => {
    clearTimers()
    synth?.cancel()
    setIndex((index + 1) % WORDS.length)
    setActive(-1)
    setBlended('')
  }

  return (
    <div
      className="relative rounded-2xl border-[3px] border-indigo bg-white p-6 text-center shadow-hard-lg transition-transform duration-200 hover:rotate-0 md:rotate-1"
      aria-label="Sound blending demo"
    >
      {canSpeak && (
        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
          title={soundOn ? 'Turn sound off' : 'Turn sound on'}
          className="absolute right-3 top-3 grid size-9 cursor-pointer place-items-center rounded-full border-2 border-indigo/20 bg-white text-indigo transition-colors hover:border-indigo hover:bg-indigo-tint"
        >
          {soundOn ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
        </button>
      )}
      <p className="mb-1 font-display text-lg font-extrabold text-indigo">Sound it out</p>
      <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.14em] text-muted">
        {soundOn ? 'Tap each sound to hear it, then blend' : 'Sound off — tap the speaker to listen'}
      </p>
      <div className="flex justify-center gap-2 sm:gap-2.5">
        {sounds.map((sound, i) => (
          <button
            key={`${sound}-${i}`}
            type="button"
            aria-label={`Sound ${sound}`}
            onClick={() => tapSound(sound, i)}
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
