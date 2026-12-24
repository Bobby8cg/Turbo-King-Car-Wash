import { useEffect, useRef, useState } from 'react'
import { PauseIcon, PlayIcon } from './Icons.jsx'

// Looping background video. The photo underneath stays visible until the video
// actually plays, and is all that people see if they asked for less motion or
// to save data.
export default function HeroVideo({ video, videoMobile, labels }) {
  const ref = useRef(null)
  const [src] = useState(() => {
    const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (lessMotion || navigator.connection?.saveData) return ''
    return window.matchMedia('(max-width: 767px)').matches ? videoMobile : video
  })
  const [playing, setPlaying] = useState(false)

  // Browsers can refuse autoplay (low power mode, for example). The photo stays.
  useEffect(() => {
    if (src) ref.current.play().catch(() => {})
  }, [src])

  if (!src) return null

  const toggle = () => (playing ? ref.current.pause() : ref.current.play().catch(() => {}))

  return (
    <>
      <video
        ref={ref}
        className="hero__image hero__video"
        src={src}
        muted
        loop
        playsInline
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={(event) => {
          event.currentTarget.classList.add('is-ready')
          setPlaying(true)
        }}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="hero__toggle"
        aria-label={playing ? labels.pause : labels.play}
        onClick={toggle}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
    </>
  )
}
