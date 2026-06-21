import { Reveal } from './Reveal'

const badges = ['20 g protein', '2 g Creapure® creatine', '16 g fiber', '8 vitamins & minerals']

const transparentList = [
  { name: 'Milk protein isolate (MPI)', amount: '20 g' },
  { name: 'Inulin fiber', amount: '8 g' },
  { name: 'Oat fiber', amount: '8 g' },
  { name: 'Raspberry powder', amount: '4 g' },
  { name: 'Cream cheese powder', amount: '3 g' },
  { name: 'Creatine monohydrate (Creapure®)', amount: '2 g' },
  { name: 'Collagen', amount: '2 g' },
  { name: 'Natural flavors & sweeteners', amount: '2 g' },
  { name: 'Vitamins & minerals blend', amount: '1 g' },
]

export function CleanLabel() {
  return (
    <section id="ingredients" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-cyan/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-volt uppercase">Clean label</p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] text-white-ish">
            Nothing to hide. <span className="text-energy">Read it all.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-fog-dim">
            No mystery blends, no hidden junk. Every gram of our 50 g, 190-calorie bar, laid out — so
            you know exactly what fuels you.
          </p>
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap justify-center gap-3" delay={0.05}>
          {badges.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-volt/30 bg-volt/[0.06] px-5 py-2 text-sm font-semibold tracking-wide text-volt"
            >
              {badge}
            </span>
          ))}
        </Reveal>

        <Reveal className="mx-auto mt-12 max-w-2xl" delay={0.1}>
          <div className="card overflow-hidden p-8 md:p-10">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-[0.3em] text-fog-dim uppercase">
                Composition
              </p>
              <p className="text-xs font-bold tracking-[0.3em] text-fog-dim uppercase">Per bar</p>
            </div>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {transparentList.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between border-b border-line py-4 text-sm"
                >
                  <span className="text-white-ish">{item.name}</span>
                  <span className="font-display text-sm text-volt">{item.amount}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center justify-between border-t border-volt/30 pt-5">
              <span className="font-display text-sm tracking-wide text-white-ish uppercase">
                Total
              </span>
              <span className="font-display text-base text-energy">50 g</span>
            </div>
            <p className="mt-6 text-center text-xs leading-relaxed text-fog-dim">
              Vitamins &amp; minerals blend: Vitamin C 75&nbsp;mg, E 15&nbsp;mg, B6 2&nbsp;mg, D3
              20&nbsp;µg, B12 3&nbsp;µg, plus elemental potassium, magnesium &amp; sodium.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
