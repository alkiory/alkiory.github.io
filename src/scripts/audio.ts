// Pixabay content license:
// music: https://pixabay.com/music/inspiring-piano-645593/
// page flip: https://pixabay.com/sound-effects/page-flip-1-178322/
// whoosh: https://pixabay.com/sound-effects/whoosh-veloce-transizione-187280/
// page shuffle: https://pixabay.com/sound-effects/page-shuffle-transition-429869/

const SOUND_KEY = 'alkiory-sound'
const MUSIC_TIME_KEY = 'alkiory-music-time'
const MUSIC_VOLUME = 0.16

const EFFECTS = {
  flip: { src: '/audio/page-flip.mp3', volume: 0.4 },
  shuffle: { src: '/audio/page-shuffle.mp3', volume: 0.32 },
  whoosh: { src: '/audio/whoosh.mp3', volume: 0.45 },
} as const

type Effect = keyof typeof EFFECTS

let enabled = true
let music: HTMLAudioElement | null = null
let soundButton: HTMLButtonElement | null = null
const effects = new Map<Effect, HTMLAudioElement>()

function read(store: Storage, key: string): string | null {
  try {
    return store.getItem(key)
  } catch {
    return null
  }
}

function write(store: Storage, key: string, value: string) {
  try {
    store.setItem(key, value)
  } catch {
    // Storage can be blocked; the sound still works on this page.
  }
}

function getMusic(): HTMLAudioElement | null {
  if (music) return music
  const audio = document.querySelector<HTMLAudioElement>('[data-bg-music]')
  if (!audio) return null

  music = audio
  audio.volume = MUSIC_VOLUME

  const saved = Number(read(sessionStorage, MUSIC_TIME_KEY) ?? 0)
  if (Number.isFinite(saved) && saved > 0) {
    const restore = () => {
      if (Number.isFinite(audio.duration) && saved < audio.duration - 1) {
        audio.currentTime = saved
      }
    }
    if (audio.readyState >= 1) restore()
    else audio.addEventListener('loadedmetadata', restore, { once: true })
  }

  audio.addEventListener('timeupdate', () => {
    write(sessionStorage, MUSIC_TIME_KEY, String(audio.currentTime))
  })
  window.addEventListener('pagehide', () => {
    write(sessionStorage, MUSIC_TIME_KEY, String(audio.currentTime))
  })

  return audio
}

function startMusic() {
  const audio = getMusic()
  if (!audio || !enabled || !audio.paused) return
  audio.muted = false
  audio.play().catch(() => {
    // A browser can still refuse; the next gesture tries again.
  })
}

function syncSoundButton() {
  if (!soundButton) return
  soundButton.dataset.sound = enabled ? 'on' : 'off'
  soundButton.setAttribute('aria-pressed', String(enabled))
  const label = enabled ? soundButton.dataset.mute : soundButton.dataset.unmute
  if (label) soundButton.setAttribute('aria-label', label)
}

export function playSound(effect: Effect) {
  if (!enabled) return
  let audio = effects.get(effect)
  if (!audio) {
    const config = EFFECTS[effect]
    audio = new Audio(config.src)
    audio.preload = 'auto'
    audio.volume = config.volume
    effects.set(effect, audio)
  }
  try {
    audio.currentTime = 0
  } catch {
    // The file is not ready yet; play() starts it from the beginning.
  }
  audio.play().catch(() => {
    // A blocked effect must never break navigation.
  })
}

export function initAudio() {
  enabled = read(localStorage, SOUND_KEY) !== 'off'
  soundButton = document.querySelector<HTMLButtonElement>('[data-sound-toggle]')
  getMusic()
  syncSoundButton()

  for (const effect of Object.keys(EFFECTS) as Effect[]) {
    const config = EFFECTS[effect]
    const audio = new Audio(config.src)
    audio.preload = 'auto'
    audio.volume = config.volume
    effects.set(effect, audio)
  }

  soundButton?.addEventListener('click', () => {
    enabled = !enabled
    write(localStorage, SOUND_KEY, enabled ? 'on' : 'off')
    syncSoundButton()
    if (enabled) startMusic()
    else getMusic()?.pause()
  })

  // Browsers need a gesture before sound. The first click starts the music.
  const onGesture = (event: Event) => {
    if ((event.target as Element | null)?.closest('[data-sound-toggle]')) return
    startMusic()
  }
  document.addEventListener('pointerdown', onGesture, true)
  document.addEventListener('keydown', onGesture, true)
  document.addEventListener('touchstart', onGesture, true)

  // The Contact emblem asks for its own sound.
  document.addEventListener('alkiory:sound', (event) => {
    const detail = (event as CustomEvent<string>).detail
    if (detail === 'flip' || detail === 'shuffle' || detail === 'whoosh') playSound(detail)
  })

  // Page changes: a flip, or a shuffle for the Alkiory wordmark.
  document.addEventListener(
    'click',
    (event) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element | null)?.closest('a')
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return

      const url = new URL(link.href, location.href)
      if (url.origin !== location.origin || url.pathname === location.pathname) return
      playSound(link.dataset.logoLink !== undefined ? 'shuffle' : 'flip')
    },
    true,
  )
}
