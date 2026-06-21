import { motion } from 'motion/react'
import { CountUp } from './CountUp'

const ticker = [
  '190 calories',
  '20g protein',
  '2g Creapure® creatine',
  '2g collagen',
  '16g fiber',
  '8 vitamins & minerals',
  'Milk protein isolate',
  'Raspberry cheesecake',
  'Fuel your defiance',
  '50g bar',
  'Electrolytes',
]

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-0 md:pt-32">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_25%,black,transparent)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:pt-16">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-volt uppercase"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-volt" />
            Raspberry Cheesecake · 50 g · Performance protein bar
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-[clamp(3.2rem,9vw,7rem)] leading-[0.88] text-white-ish"
          >
            Fuel your
            <br />
            <span className="text-energy-shimmer">defiance.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-7 max-w-md text-lg leading-relaxed text-fog-dim"
          >
            A Raspberry Cheesecake protein bar built for people who push harder — premium protein,
            Creapure® creatine, collagen, vitamins and fiber.
            <span className="text-fog"> Not a candy bar pretending to be fitness. A real performance tool.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="#buy"
              className="group inline-flex items-center gap-2 rounded-full bg-volt px-9 py-4 text-sm font-bold tracking-wide text-ink transition hover:bg-cyan"
            >
              Get fueled now
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#strength"
              className="text-sm font-medium tracking-wide text-fog-dim underline-offset-4 transition hover:text-volt hover:underline"
            >
              See the science
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-4"
          >
            {[
              { value: 190, suffix: '', v: 'Calories' },
              { value: 20, suffix: 'g', v: 'Protein' },
              { value: 2, suffix: 'g', v: 'Creatine' },
              { value: 8, suffix: '', v: 'Vitamins & minerals' },
            ].map((s) => (
              <div key={s.v}>
                <CountUp
                  value={s.value}
                  suffix={s.suffix}
                  className="font-display text-2xl text-volt"
                />
                <p className="text-xs tracking-wide text-fog-dim uppercase">{s.v}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: charged energy + flying product */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center"
        >
          <div className="absolute h-44 w-44 rounded-full bg-cyan/25 blur-[60px]" />

          {/* speed streaks */}
          <div className="pointer-events-none absolute inset-0 text-cyan">
            {[
              { top: '24%', w: '70%', delay: '0s' },
              { top: '40%', w: '95%', delay: '0.7s' },
              { top: '58%', w: '60%', delay: '1.3s' },
              { top: '72%', w: '85%', delay: '0.4s' },
            ].map((s) => (
              <span
                key={s.top}
                className="streak right-0"
                style={{ top: s.top, width: s.w, animationDelay: s.delay }}
              />
            ))}
          </div>

          {[0, 1.2, 2.4].map((d) => (
            <span
              key={d}
              className="pulse-ring absolute h-72 w-72 md:h-80 md:w-80"
              style={{ animationDelay: `${d}s` }}
            />
          ))}
          <div className="animate-spin-slow absolute h-72 w-72 rounded-full border border-dashed border-volt/25 md:h-80 md:w-80" />

          <img
            src="/pulsar-bar.png"
            alt="Pulsar Raspberry Cheesecake protein bar with premium protein, Creapure® creatine, collagen, vitamins and fiber"
            className="animate-float relative w-full max-w-md drop-shadow-[0_28px_55px_rgba(255,61,127,0.45)]"
          />
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative mt-16 overflow-hidden border-y border-line bg-surface/40 py-4">
        <div className="marquee-track flex w-max gap-8 whitespace-nowrap">
          {[...ticker, ...ticker].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-8 font-display text-lg tracking-wide text-fog-dim"
            >
              {item}
              <span className="text-volt">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
