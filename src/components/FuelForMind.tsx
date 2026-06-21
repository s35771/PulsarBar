import { Reveal } from './Reveal'
import { CountUp } from './CountUp'

export function FuelForMind() {
  return (
    <section id="strength" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.3em] text-volt uppercase">
            More than a snack
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] text-white-ish">
            Not a <span className="text-heat">candy bar.</span> A{' '}
            <span className="text-energy">performance tool.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-fog-dim">
            Most “protein” snacks are candy in disguise — sugar syrup, palm fat, empty calories.
            Pulsar is engineered for the grind: premium protein, Creapure® creatine and collagen for
            real recovery, plus vitamins, minerals and fiber to keep you moving.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <Reveal delay={0.05}>
            <div className="card h-full p-8 md:p-10">
              <span className="inline-flex rounded-full border border-fuchsia/30 bg-fuchsia/10 px-3 py-1 text-xs font-bold tracking-wide text-fuchsia uppercase">
                Typical protein snack
              </span>
              <ul className="mt-7 space-y-4">
                {['Sugar syrup as the #1 ingredient', 'Sugar spikes, then a crash', 'Cheap palm fat & fillers', 'Just a sweet treat in disguise'].map(
                  (t) => (
                    <li key={t} className="flex items-center gap-3 text-fog-dim">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-fuchsia/15 text-xs text-fuchsia">
                        ✕
                      </span>
                      <span className="line-through decoration-fuchsia/40">{t}</span>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="card card-hover h-full border-volt/30 bg-volt/[0.04] p-8 md:p-10">
              <span className="inline-flex rounded-full bg-volt px-3 py-1 text-xs font-bold tracking-wide text-ink uppercase">
                The Pulsar Bar
              </span>
              <ul className="mt-7 space-y-4">
                {['20 g premium milk protein isolate', '2 g Creapure® creatine + 2 g collagen', '8 vitamins, minerals & 16 g fiber', 'A reward that actually performs'].map(
                  (t) => (
                    <li key={t} className="flex items-center gap-3 text-white-ish">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-volt text-xs font-bold text-ink">
                        ✓
                      </span>
                      {t}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              { num: 50, suffix: 'g', word: null, v: 'Of advanced nutrition in every single bar.' },
              { num: 5, suffix: '', word: null, v: 'Actives: protein, creatine, collagen, vitamins, fiber.' },
              { num: null, suffix: '', word: 'No', v: 'Sugar syrup, no palm fat, no empty calories.' },
            ].map((s) => (
              <div key={s.v} className="card card-hover p-7">
                {s.num !== null ? (
                  <CountUp
                    value={s.num}
                    suffix={s.suffix}
                    className="font-display text-4xl text-energy"
                  />
                ) : (
                  <p className="font-display text-4xl text-energy">{s.word}</p>
                )}
                <p className="mt-3 text-sm text-fog-dim">{s.v}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
