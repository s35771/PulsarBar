const words = [
  'Fuel your defiance',
  'Creapure® creatine',
  'Raspberry cheesecake',
  'Collagen + protein',
  'Keep moving forward',
]

type EnergyBandProps = {
  variant?: 'charge' | 'energy'
  reverse?: boolean
}

export function EnergyBand({ variant = 'charge', reverse = false }: EnergyBandProps) {
  const items = [...words, ...words, ...words]
  return (
    <div className="relative my-4 overflow-hidden">
      <div
        className={`skew-band overflow-hidden py-4 ${
          variant === 'charge' ? 'bg-charge' : 'bg-energy'
        }`}
      >
        <div className="skew-reset">
          <div
            className={`flex w-max gap-6 whitespace-nowrap ${
              reverse ? 'marquee-track-rev' : 'marquee-track'
            }`}
          >
            {items.map((w, i) => (
              <span
                key={i}
                className="flex items-center gap-6 font-display text-2xl tracking-wide text-ink md:text-3xl"
              >
                {w}
                <span className="text-ink/50">★</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
