import { Reveal } from './Reveal'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pt-20 pb-12">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-volt/12 blur-[130px]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-volt uppercase">
            Keep moving forward
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.8rem,11vw,8rem)] leading-[0.85] text-white-ish">
            Fuel your <span className="text-energy-shimmer">defiance.</span>
          </h2>
          <a
            href="#buy"
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-volt px-10 py-4 text-sm font-bold tracking-wide text-ink transition hover:bg-cyan"
          >
            Shop Pulsar — 9.99 zł
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </Reveal>

        <div className="mt-20 flex flex-col items-center justify-between gap-8 border-t border-line pt-10 md:flex-row">
          <a href="#" className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-energy">
              <span className="h-2.5 w-2.5 rounded-full bg-ink" />
            </span>
            <span className="font-display text-xl text-white-ish">Pulsar</span>
          </a>
          <div className="flex flex-wrap justify-center gap-8 text-sm text-fog-dim">
            <a href="#strength" className="transition hover:text-volt">
              Why Pulsar
            </a>
            <a href="#blend" className="transition hover:text-volt">
              Formula
            </a>
            <a href="#ingredients" className="transition hover:text-volt">
              Ingredients
            </a>
            <a href="#buy" className="transition hover:text-volt">
              Shop
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-fog-dim/70 md:flex-row">
          <p>© {new Date().getFullYear()} Pulsar. All rights reserved.</p>
          <p>Raspberry Cheesecake · 50 g protein bar · Protein · Creatine · Collagen</p>
        </div>
      </div>
    </footer>
  )
}
