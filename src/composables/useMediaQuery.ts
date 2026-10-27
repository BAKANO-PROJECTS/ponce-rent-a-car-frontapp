import { onBeforeUnmount, ref } from 'vue'

/** `true` mientras el media query se cumpla; se actualiza al rotar o redimensionar. */
export function useMediaQuery(query: string) {
  const supported = typeof window !== 'undefined' && 'matchMedia' in window
  const mq = supported ? window.matchMedia(query) : null
  const matches = ref(mq ? mq.matches : false)
  const onChange = (e: MediaQueryListEvent) => (matches.value = e.matches)
  mq?.addEventListener('change', onChange)
  onBeforeUnmount(() => mq?.removeEventListener('change', onChange))
  return matches
}
