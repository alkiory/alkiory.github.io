type Handler = (event: PointerEvent) => void

const handlers = new Set<Handler>()
let attached = false

/** One window listener for every module that follows the pointer. */
export function onPointerMove(handler: Handler) {
  handlers.add(handler)
  if (attached) return
  attached = true
  window.addEventListener(
    'pointermove',
    (event) => {
      for (const entry of handlers) entry(event)
    },
    { passive: true },
  )
}
