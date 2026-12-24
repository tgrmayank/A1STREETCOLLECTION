/* New Year music (your track, re-encoded small). Plays softly in a loop while the Christmas home is open.
   Browsers only allow sound after the visitor touches the page, so we try at once and, if blocked, start on the first tap / click / key. */
export function createJingle(url, volume = 0.5) {
  let a = null, wanted = false, fade = 0
  const ramp = (to, ms, done) => {
    clearInterval(fade); if (!a) return
    const from = a.volume, t0 = performance.now()
    fade = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms)
      try { a.volume = Math.max(0, Math.min(1, from + (to - from) * k)) } catch { /* */ }
      if (k >= 1) { clearInterval(fade); done && done() }
    }, 50)
  }
  let playing = false
  const begin = () => {
    if (!wanted) return Promise.resolve(false)
    if (playing) return Promise.resolve(true)
    try {
      if (!a) {
        a = new Audio(url); a.loop = true; a.preload = 'auto'; a.volume = 0
        a.addEventListener('playing', () => { playing = true }); a.addEventListener('pause', () => { playing = false })
      }
      const p = a.play()
      if (!p || !p.then) { ramp(volume, 1800); return Promise.resolve(true) }
      return p.then(() => { ramp(volume, 1800); return true }, () => false) // false = blocked until the first tap
    } catch { return Promise.resolve(false) }
  }
  return {
    start() { wanted = true; return begin() },
    tryAgain() { wanted = true; return begin() },
    pause() { if (a && playing) ramp(0, 250, () => { try { a.pause() } catch { /* */ } }) },
    resume() { if (wanted) begin() },
    stop() { wanted = false; playing = false; clearInterval(fade); try { if (a) { a.pause(); a.removeAttribute('src'); a.load() } } catch { /* */ } a = null },
  }
}
