import type { StatItem } from '../types/portfolio';
import { Reveal } from '../components/common/Reveal';

interface StatsProps {
  stats: StatItem[];
}

export function Stats({ stats }: StatsProps) {
  return (
    <section
      aria-label="Key achievements and credibility"
      className="border-b border-[#E4E4E7] bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal>
          <div className="grid grid-cols-2 divide-y divide-[#E4E4E7] md:grid-cols-4 md:divide-x md:divide-y-0">
            {stats.map((stat, idx) => (
              <div
                key={stat.id}
                className={`py-8 sm:py-10 ${
                  idx === 0
                    ? 'pr-6 md:pl-0'
                    : idx === stats.length - 1
                      ? 'pl-0 md:pl-8'
                      : 'pr-6 md:px-8'
                } ${idx % 2 === 1 ? 'pl-6 md:pl-8' : ''}`}
              >
                <p className="font-mono text-2xl font-bold tracking-tight text-[#0A0A0A] tabular-nums sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-[#52525B]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
