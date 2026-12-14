import { useEffect, useRef, useState } from 'react'
import Button from './Button'
import { Volume2, VolumeX } from './Icons'
import { FRIENDLY_WORDS } from '../data/friendlyWords'

const WORD_POOL = [...new Set(FRIENDLY_WORDS.map((w) => w.toLowerCase().trim()))].filter((w) => /^[a-z]{2,5}$/.test(w))

function pickWord(previous = '') {
  if (WORD_POOL.length === 0) return 'cat'
  let next = previous
  let tries = 0
  while (next === previous && tries < 20) {
    next = WORD_POOL[Math.floor(Math.random() * WORD_POOL.length)]
    tries += 1
  }
  return next
}

const STEP_GAP_MS = 280
const MUTED_STEP_MS = 550
const TILE_TINTS = [
  'bg-orange-tint border-orange',
  'bg-blue-tint border-blue',
  'bg-green-tint border-green',
  'bg-pink-tint border-pink',
  'bg-yellow-tint border-yellow',
]

// Letter names spoken as the letter itself.
const SOUND_HINTS = {
  a: 'A', b: 'B', c: 'C', d: 'D', e: 'E', f: 'F', g: 'G', h: 'H',
  i: 'I', j: 'J', k: 'K', l: 'L', m: 'M', n: 'N', o: 'O', p: 'P',
  q: 'Q', r: 'R', s: 'S', t: 'T', u: 'U', v: 'V', w: 'W', x: 'X',
  y: 'Y', z: 'Z',
}

const clipUrl = (name) => `${import.meta.env.BASE_URL}audio/phonics/${name}.mp3`

export default function SoundBlender() {
  const [word, setWord] = useState(() => pickWord())
  const [active, setActive] = useState(-1)
  const [blended, setBlended] = useState('')
  const [soundOn, setSoundOn] = useState(true)
  const soundOnRef = useRef(true)
  const voice = useRef(null)
  const clips = useRef(new Map())
  const timers = useRef([])
  const runId = useRef(0)
  const sounds = [...word]

  const canPlayAudio = typeof window !== 'undefined' && typeof window.Audio === 'function'
  const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null
  const canSpeak = Boolean(synth && typeof window.SpeechSynthesisUtterance === 'function')
  const canHear = canPlayAudio || canSpeak

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  const getClip = (name) => {
    const cache = clips.current
    if (cache.has(name)) return cache.get(name)
    if (!canPlayAudio) return null
    const audio = new Audio(clipUrl(name))
    audio.preload = 'auto'
    cache.set(name, audio)
    return audio
  }

  // Preload common single-letter clips so first taps feel instant.
  useEffect(() => {
    if (!canPlayAudio) return
    Object.keys(SOUND_HINTS).forEach((letter) => getClip(letter))
    return () => {
      clips.current.forEach((audio) => {
        audio.onended = null
        audio.onerror = null
        audio.pause()
      })
      clips.current.clear()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canPlayAudio])

  // Pick a natural English voice for the fallback speech engine.
  useEffect(() => {
    if (!canSpeak) return
    const loadVoices = () => {
      const voices = synth.getVoices()
      const english = voices.filter((v) => v.lang?.toLowerCase().startsWith('en'))
      voice.current =
        english.find((v) => /google us english/i.test(v.name)) ||
        english.find((v) => /samantha|aria|jenny|ava|zira|david/i.test(v.name)) ||
        english[0] ||
        null
    }
    loadVoices()
    synth.addEventListener?.('voiceschanged', loadVoices)
    return () => {
      synth.removeEventListener?.('voiceschanged', loadVoices)
    }
  }, [canSpeak, synth])

  useEffect(
    () => () => {
      runId.current += 1
      clearTimers()
      clips.current.forEach((audio) => {
        audio.onended = null
        audio.onerror = null
        audio.pause()
      })
      synth?.cancel()
    },
    [synth],
  )

  const stopSound = () => {
    runId.current += 1
    clearTimers()
    clips.current.forEach((audio) => {
      audio.onended = null
      audio.onerror = null
      if (!audio.paused) audio.pause()
      try {
        audio.currentTime = 0
      } catch {
        // The clip may not have loaded yet.
      }
    })
    synth?.cancel()
  }

  const say = (text, rate = 0.9, onEnd) => {
    const id = runId.current
    let settled = false
    const finish = () => {
      if (settled) return
      settled = true
      onEnd?.()
    }

    if (!canSpeak || !soundOnRef.current || !text || id !== runId.current) {
      finish()
      return
    }

    synth.cancel()
    const utterance = new SpeechSynthesisUtterance(String(text))
    utterance.lang = 'en-US'
    utterance.rate = rate
    utterance.pitch = 1
    if (voice.current) utterance.voice = voice.current
    utterance.onend = finish
    utterance.onerror = finish

    // Chrome can drop an utterance queued in the same tick as cancel().
    later(() => {
      if (!soundOnRef.current || id !== runId.current) {
        finish()
        return
      }
      try {
        synth.speak(utterance)
      } catch {
        finish()
      }
    }, 60)
  }

  const playRecordedClip = (name, onEnd) => {
    const id = runId.current
    let settled = false
    const finish = () => {
      if (settled) return
      settled = true
      if (id !== runId.current) return
      const audio = clips.current.get(name)
      if (audio) {
        audio.onended = null
        audio.onerror = null
      }
      onEnd?.()
    }
    const fallback = () => {
      if (settled || id !== runId.current) return
      if (canSpeak && soundOnRef.current) {
        say(SOUND_HINTS[name] ?? name, name.length > 1 ? 0.85 : 0.8, finish)
      } else {
        later(finish, 450)
      }
    }

    if (!soundOnRef.current) {
      finish()
      return
    }

    const audio = getClip(name)
    if (!audio) {
      fallback()
      return
    }

    audio.onended = finish
    audio.onerror = fallback
    try {
      audio.currentTime = 0
    } catch {
      // The clip may not have loaded yet; play() will wait for it.
    }
    try {
      const playing = audio.play()
      if (playing?.catch) playing.catch(fallback)
    } catch {
      fallback()
    }
  }

  const playClip = (name, onEnd) => {
    // Speak single letters as normal alphabet names (e.g. "R" -> "ar").
    if (name.length === 1) {
      if (canSpeak && soundOnRef.current) {
        say(SOUND_HINTS[name] ?? name, 0.85, onEnd)
      } else {
        playRecordedClip(name, onEnd)
      }
      return
    }
    // For whole words, prefer a recorded word clip; fall back to speaking the word once.
    playRecordedClip(name, onEnd)
  }

  const flash = (i, ms = 520) => {
    setActive(i)
    later(() => setActive((current) => (current === i ? -1 : current)), ms)
  }

  const toggleSound = () => {
    const next = !soundOnRef.current
    soundOnRef.current = next
    setSoundOn(next)
    stopSound()
  }

  const tapSound = (sound, i) => {
    stopSound()
    flash(i)
    if (soundOnRef.current) playClip(sound)
  }

  const blend = () => {
    stopSound()
    const id = runId.current
    setBlended('')
    let step = 0
    let lastSpoken = ''

    const next = () => {
      if (id !== runId.current) return
      if (step >= sounds.length) {
        setActive(-1)
        setBlended(word)
        // Speak the full word once (no repeated per-letter replay).
        if (soundOnRef.current) say(word, 0.85)
        return
      }
      const i = step++
      const sound = sounds[i]
      setActive(i)
      if (!soundOnRef.current) {
        later(next, MUTED_STEP_MS)
        return
      }
      // Avoid repeating the same letter sound back-to-back (e.g. "sheep": E, E).
      if (sound === lastSpoken) {
        later(next, 250)
        return
      }
      lastSpoken = sound
      playClip(sound, () => later(next, STEP_GAP_MS))
    }

    next()
  }

  const nextWord = () => {
    stopSound()
    setWord((current) => pickWord(current))
    setActive(-1)
    setBlended('')
  }

  return (
    <div
      className="relative rounded-2xl border-[3px] border-indigo bg-white p-6 text-center shadow-hard-lg transition-transform duration-200 hover:rotate-0 md:rotate-1"
      aria-label="Sound blending demo"
    >
      {canHear && (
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
      <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
        {sounds.map((sound, i) => (
          <button
            key={`${word}-${sound}-${i}`}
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
        {blended || <span className="text-muted" aria-hidden="true">• • •</span>}
      </p>
      <div className="flex justify-center gap-2">
        <Button small onClick={blend}>Blend it</Button>
        <Button small variant="secondary" onClick={nextWord}>New word</Button>
      </div>
    </div>
  )
}
