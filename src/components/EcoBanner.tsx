import { Reveal } from './Reveal'

const points = [
  {
    title: 'Premium, not mass-market',
    detail: 'Functional ingredients like Creapure® creatine and collagen, designed for high-performing bodies.',
  },
  {
    title: 'A reward for hard work',
    detail: 'An indulgent Raspberry Cheesecake treat that validates your performance and discipline.',
  },
  {
    title: 'Better than the candy aisle',
    detail: 'No sugar syrup, no palm fat — quality nutrition that still tastes like dessert.',
  },
]

export function EcoBanner() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="card relative overflow-hidden p-8 md:p-14">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-volt/15 blur-[90px]" />
            <div className="relative grid items-center gap-12 md:grid-cols-2">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-volt/30 bg-volt/[0.06] px-3 py-1 text-xs font-bold tracking-wide text-volt uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-volt" />
                  Who it’s for
                </p>
                <h2 className="mt-5 font-display text-3xl text-white-ish md:text-5xl">
                  Not just for athletes. <span className="text-energy">For everyone who pushes.</span>
                </h2>
                <p className="mt-6 text-base leading-relaxed text-fog-dim">
                  There’s a myth that protein bars are only for bodybuilders. We disagree. Whether you
                  train daily, study late, work long or travel hard, Pulsar beats sugary chocolate:
                  real protein, real raspberries, functional ingredients and taste you’ll crave.
                </p>
              </div>
              <ul className="space-y-6">
                {points.map((item) => (
                  <li
                    key={item.title}
                    className="flex gap-4 border-b border-line pb-6 last:border-0 last:pb-0"
                  >
                    <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-volt text-xs font-bold text-ink">
                      ✓
                    </span>
                    <div>
                      <p className="font-semibold text-white-ish">{item.title}</p>
                      <p className="mt-1 text-sm text-fog-dim">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
