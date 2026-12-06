# Phonics audio clips

These are the recorded sounds used by the **Sound it out** demo in `src/components/SoundBlender.jsx`. The files live in `public/audio/phonics/`.

- **Voice:** `en-US-AvaNeural` (warm, friendly neural voice), rate −12%.
- **Format:** mono MP3, 44.1 kHz, 64 kbps. Each clip is trimmed, faded, and normalised to −3 dBFS.
- **Phonemes:** the five short vowels are cut from the words *at, egg, igloo, octopus, up*; the /s/ is cut from *sun*; the remaining consonants use phonics spellings such as *kuh, duh, guh*.
- **Words:** `cat`, `dog`, `sun`, `pig`, `hen`, `bus`.

To use human recordings or a different voice, replace the files while keeping the same names. The demo will pick them up automatically.
