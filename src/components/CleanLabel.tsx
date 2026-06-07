import { Reveal } from './Reveal'

const badges = [
  'Creapure® creatine',
  'Collagen + protein',
  '8 vitamins & minerals',
  'No sugar syrup or palm fat',
]

const transparentList = [
  'Milk protein isolate',
  'Cocoa butter',
  'Cream cheese powder',
  'Erythritol',
  'Oat flour',
  'Oat fiber',
  'Inulin (prebiotic fiber)',
  'Raspberries (real & freeze-dried)',
  'Collagen peptides',
  'Creapure® creatine monohydrate',
  'Vitamin & mineral complex',
  'Vanillin',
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
            No mystery blends. No sugar alcohols. A transparent list you can explain to yourself in
            ten seconds flat.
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
            <p className="text-center text-xs font-bold tracking-[0.3em] text-fog-dim uppercase">
              Full ingredient list
            </p>
            <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
              {transparentList.map((item, i) => (
                <li
                  key={item}
                  className="flex items-center justify-between border-b border-line py-4 text-sm"
                >
                  <span className="text-white-ish">{item}</span>
                  <span className="font-display text-xs text-volt/60">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-xs text-fog-dim">
              50 g bar · Protein, Creapure® creatine, collagen, vitamins & fiber · Sweetened with
              erythritol
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
