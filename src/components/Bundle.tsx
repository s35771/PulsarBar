import { Reveal } from './Reveal'

// Replace with your real store/checkout endpoint (Shopify, Stripe, etc.).
const CHECKOUT_URL = 'https://shop.pulsarbar.com/checkout'
const SKU = 'pulsar-raspberry-cheesecake'

const checkoutLink = (qty: number) => `${CHECKOUT_URL}?sku=${SKU}&qty=${qty}`

const perks = [
  'A full clinical 2 g creatine dose, every day',
  'Never run out mid-week or mid-cut',
  'Free up your decision fatigue — one less thing to buy',
]

export function Bundle() {
  return (
    <section id="buy" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-cyan/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-volt uppercase">Stock up &amp; save</p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] text-white-ish">
            Buy 10, <span className="text-energy">save 10%.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-fog-dim">
            Creatine works best taken every day. Grab a bulk box so consistency is never the thing
            that stops you.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-4xl items-stretch gap-5 md:grid-cols-2">
          {/* Single */}
          <Reveal delay={0.05}>
            <div className="card flex h-full flex-col p-8 md:p-10">
              <p className="text-xs font-bold tracking-[0.3em] text-fog-dim uppercase">Single bar</p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl text-white-ish">9.99</span>
                <span className="text-sm text-fog-dim">zł / bar</span>
              </div>
              <p className="mt-3 text-sm text-fog-dim">
                Try it once, or keep one in the gym bag for emergencies.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-fog-dim">
                <li className="flex items-center gap-3">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-volt/15 text-[10px] text-volt">
                    ✓
                  </span>
                  1 × Raspberry Cheesecake bar
                </li>
              </ul>
              <a
                href={checkoutLink(1)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center rounded-full border border-volt/40 px-6 py-3 text-sm font-bold tracking-wide text-volt transition hover:bg-volt hover:text-ink"
              >
                Add one
              </a>
            </div>
          </Reveal>

          {/* Bulk box */}
          <Reveal delay={0.12}>
            <div className="card card-hover relative flex h-full flex-col border-volt/40 bg-volt/[0.05] p-8 md:p-10">
              <span className="absolute -top-3 right-6 rounded-full bg-volt px-3 py-1 text-xs font-bold tracking-wide text-ink uppercase">
                Save 10%
              </span>
              <p className="text-xs font-bold tracking-[0.3em] text-volt uppercase">
                Bulk box · 10+ bars
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl text-energy">8.99</span>
                <span className="text-sm text-fog-dim">zł / bar</span>
                <span className="ml-1 text-sm text-fog-dim line-through decoration-fuchsia/50">
                  9.99
                </span>
              </div>
              <p className="mt-3 text-sm text-fog-dim">
                From <span className="font-semibold text-white-ish">89.91 zł</span> for a box of 10
                — that’s 9.99 zł saved per box.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-white-ish">
                {perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-3">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-volt text-[10px] font-bold text-ink">
                      ✓
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>
              <a
                href={checkoutLink(10)}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-volt px-6 py-3 text-sm font-bold tracking-wide text-ink transition hover:bg-cyan"
              >
                Buy the bulk box
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </Reveal>
        </div>

        <p className="mt-6 text-center text-xs text-fog-dim">
          The 10% discount applies automatically when your cart hits 10 bars or more.
        </p>
      </div>
    </section>
  )
}
