// Pixabay content license:
// music: https://pixabay.com/music/inspiring-piano-645593/
// page flip: https://pixabay.com/sound-effects/page-flip-1-178322/
// whoosh: https://pixabay.com/sound-effects/whoosh-veloce-transizione-187280/
// page shuffle: https://pixabay.com/sound-effects/page-shuffle-transition-429869/

const MUSIC_KEY = 'alkiory-music'
const MUSIC_TIME_KEY = 'alkiory-music-time'
const MUSIC_VOLUME = 0.16

const EFFECTS = {
  flip: { src: '/audio/page-flip.mp3', volume: 0.4 },
  shuffle: { src: '/audio/page-shuffle.mp3', volume: 0.32 },
  whoosh: { src: '/audio/whoosh.mp3', volume: 0.45 },
} as const

type Effect = keyof typeof EFFECTS

let music: HTMLAudioElement | null = null
let soundButtons: HTMLButtonElement[] = []
let muted = false
let started = false
let globalAudioBound = false
let musicListenersBound = false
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

// Every music button mirrors the audio element: on only while the track plays.
function syncMusicButtons() {
  const playing = Boolean(music && !music.paused)
  for (const button of soundButtons) {
    button.dataset.sound = playing ? 'on' : 'off'
    button.setAttribute('aria-pressed', String(playing))
    const label = playing ? button.dataset.mute : button.dataset.play
    if (label) button.setAttribute('aria-label', label)
  }
}

export function playSound(effect: Effect) {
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
  soundButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-sound-toggle]'))
  muted = read(localStorage, MUSIC_KEY) === 'off'
  getMusic()
  syncMusicButtons()
  if (music && !music.paused) started = true

  // The audio element is persisted; its listeners must not stack up.
  if (music && !musicListenersBound) {
    musicListenersBound = true
    music.addEventListener('play', syncMusicButtons)
    music.addEventListener('pause', syncMusicButtons)
  }

  if (effects.size === 0) {
    for (const effect of Object.keys(EFFECTS) as Effect[]) {
      const config = EFFECTS[effect]
      const audio = new Audio(config.src)
      audio.preload = 'auto'
      audio.volume = config.volume
      effects.set(effect, audio)
    }
  }

  for (const button of soundButtons) {
    if (button.dataset.soundBound === 'true') continue
    button.dataset.soundBound = 'true'
    button.addEventListener('click', () => {
      const audio = getMusic()
      if (!audio) return
      started = true
      if (audio.paused) {
        muted = false
        write(localStorage, MUSIC_KEY, 'on')
        audio.play().catch(() => {})
      } else {
        muted = true
        write(localStorage, MUSIC_KEY, 'off')
        audio.pause()
      }
    })
  }

  // These listen on the document, so they are bound once for the whole visit.
  if (globalAudioBound) return
  globalAudioBound = true

  // A browser needs a gesture. The first one starts the music, unless the
  // user muted it before, and the buttons follow the real play/pause state.
  const startOnGesture = (event: Event) => {
    if (started || muted) return
    if ((event.target as Element | null)?.closest('[data-sound-toggle]')) return
    started = true
    const audio = getMusic()
    if (audio && audio.paused) audio.play().catch(() => {})
  }
  document.addEventListener('pointerdown', startOnGesture, true)
  document.addEventListener('keydown', startOnGesture, true)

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
