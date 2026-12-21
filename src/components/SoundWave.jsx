// An animated sound wave drawn with plain bars, so it has no background and
// takes the colour of the text around it. Purely decorative.

const BARS = 41

// Fixed pseudo-random numbers so the wave looks the same on every load.
function seeded(i) {
  const x = Math.sin(i * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

const bars = Array.from({ length: BARS }, (_, i) => {
  // Tallest in the middle, tapering toward both ends.
  const fromCentre = Math.abs(i - (BARS - 1) / 2) / ((BARS - 1) / 2)
  const envelope = Math.cos((fromCentre * Math.PI) / 2) ** 1.4
  const height = 0.12 + envelope * (0.45 + seeded(i) * 0.55)
  return {
    height: Math.min(height, 1),
    duration: 0.7 + seeded(i + 100) * 0.9,
    delay: -seeded(i + 200) * 2,
  }
})

export default function SoundWave({ className = '' }) {
  return (
    <div className={`sound-wave ${className}`} aria-hidden="true">
      {bars.map((bar, i) => (
        <span
          key={i}
          className="sound-wave__bar"
          style={{
            '--bar-h': bar.height,
            animationDuration: `${bar.duration}s`,
            animationDelay: `${bar.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
