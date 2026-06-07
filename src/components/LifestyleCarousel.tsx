import { Reveal } from './Reveal'

const scenarios = [
  {
    title: 'After training',
    pain: 'Reaching for a sugary recovery snack.',
    relief:
      'The ideal moment. High-quality protein and creatine support muscle recovery, while magnesium and key nutrients help your body bounce back after intense activity.',
    tag: 'Recovery',
    num: '01',
  },
  {
    title: 'Before training',
    pain: 'Pre-workout sweets that spike then crash.',
    relief:
      'A convenient source of protein and long-lasting energy — a practical pre-workout snack without the excessive sugar of traditional treats.',
    tag: 'Energy',
    num: '02',
  },
  {
    title: 'Between meals',
    pain: 'Vending-machine chocolate to kill the hunger.',
    relief:
      'Protein and fiber keep you fuller for longer while supporting your daily nutritional goals — satisfying, not sabotaging.',
    tag: 'Satiety',
    num: '03',
  },
  {
    title: 'On busy days',
    pain: 'No time to eat well at work or on the road.',
    relief:
      'At work, university or traveling — quality nutrition on the move, without compromising on taste. A rewarding treat that still performs.',
    tag: 'On the go',
    num: '04',
  },
]

export function LifestyleCarousel() {
  return (
    <section id="life" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.3em] text-volt uppercase">
            When should you eat it?
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] text-white-ish">
            Built for every <span className="text-energy">demanding moment.</span>
          </h2>
        </Reveal>

        <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
          {scenarios.map((scenario, i) => (
            <Reveal
              key={scenario.title}
              delay={0.05 * i}
              className="w-[min(85vw,360px)] shrink-0 snap-start"
            >
              <article className="card card-hover flex h-full flex-col p-8">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-volt/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-volt uppercase">
                    {scenario.tag}
                  </span>
                  <span className="font-display text-2xl text-line">{scenario.num}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl text-white-ish">{scenario.title}</h3>
                <p className="mt-5 text-sm text-fuchsia/70 line-through decoration-fuchsia/30">
                  {scenario.pain}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-fog-dim">{scenario.relief}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-sm text-fog-dim">
          Swipe → for athletes, students, professionals and travelers — anyone who refuses to settle
          for candy.
        </p>
      </div>
    </section>
  )
}
