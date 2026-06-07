import { Reveal } from './Reveal'
import { CountUp } from './CountUp'

const macros = [
  { value: 50, suffix: 'g', decimals: 0, label: 'Per bar' },
  { value: 8, suffix: '', decimals: 0, label: 'Vitamins & minerals' },
  { value: 9.99, suffix: ' zł', decimals: 2, label: 'Price' },
]

const clarityIngredients = [
  {
    name: 'Creapure® Creatine',
    description:
      'Premium German creatine monohydrate for strength, power and high-intensity performance.',
    glyph: '◆',
  },
  {
    name: 'Milk Protein Isolate',
    description:
      'Over 90% protein, blending casein & whey for fast and sustained muscle recovery.',
    glyph: '✦',
  },
  {
    name: 'Collagen + Vitamins',
    description:
      'Collagen plus B6, B12, C, D3, E, magnesium, potassium & sodium for recovery and daily performance.',
    glyph: '◐',
  },
]

const baseIngredients = [
  { name: 'Cream cheese powder', role: 'Real, tangy cheesecake flavor' },
  { name: 'Oat flour & oat fiber', role: 'Biscuit-crust texture & fiber' },
  { name: 'Inulin (prebiotic fiber)', role: 'Smooth filling & gut health' },
]

export function ClarityBlend() {
  return (
    <section id="blend" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.3em] text-volt uppercase">
              The Pulsar formula
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] text-white-ish">
              The power <span className="text-energy">inside</span> every bar.
            </h2>
          </Reveal>

          <Reveal className="flex gap-6" delay={0.1}>
            {macros.map((macro) => (
              <div key={macro.label} className="card px-6 py-4 text-center">
                <CountUp
                  value={macro.value}
                  suffix={macro.suffix}
                  decimals={macro.decimals}
                  className="font-display text-3xl text-energy md:text-4xl"
                />
                <p className="mt-1 text-xs font-semibold tracking-widest text-fog-dim uppercase">
                  {macro.label}
                </p>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {clarityIngredients.map((item, i) => (
            <Reveal key={item.name} delay={0.05 * i}>
              <article className="card card-hover h-full p-8">
                <span className="text-3xl text-volt">{item.glyph}</span>
                <h3 className="mt-6 text-lg font-bold text-white-ish">{item.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fog-dim">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="card mt-4 grid gap-10 p-8 md:p-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-xs font-bold tracking-[0.3em] text-fog-dim uppercase">The base</p>
              <h3 className="mt-3 font-display text-2xl text-white-ish">
                Real cheesecake, engineered.
              </h3>
              <ul className="mt-8 space-y-5">
                {baseIngredients.map((ing) => (
                  <li
                    key={ing.name}
                    className="flex justify-between gap-4 border-b border-line pb-5"
                  >
                    <span className="font-semibold text-white-ish">{ing.name}</span>
                    <span className="text-right text-sm text-fog-dim">{ing.role}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center rounded-2xl border border-line bg-ink-2 p-8">
              <p className="text-xs font-semibold tracking-widest text-fog-dim uppercase">Flavor</p>
              <h3 className="mt-2 font-display text-3xl text-heat md:text-4xl">Raspberry Cheesecake</h3>
              <p className="mt-4 text-sm leading-relaxed text-fog-dim">
                Real and freeze-dried raspberries over a white cheesecake coating and a golden
                biscuit base — tart, creamy and indulgent, sweetened with erythritol instead of
                sugar.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
