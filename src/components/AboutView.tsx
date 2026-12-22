import {
  COMPACT_TECH_STACK,
  EDUCATION,
  PROFILE,
} from '../data/portfolioData';
import { Footer } from './Footer';
import { SafeImage } from './SafeImage';

export function AboutView() {
  return (
    <div className="flex-1 flex flex-col justify-between bg-pure-alabaster">
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-12 flex flex-col gap-12">
        {/* Intro Story */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="self-start px-3 py-1 rounded-full bg-mist-olive text-on-mist-olive font-label text-[12px] font-medium leading-4 tracking-[0.025em]">
              Tentang Wisnu
            </span>
            <h1 className="font-headline text-[24px] lg:text-[34px] leading-[30px] lg:leading-[40px] tracking-[-0.015em] font-bold text-deep-ink text-balance">
              {PROFILE.aboutHeadline}
            </h1>
            <p className="font-body text-[16px] leading-6 text-muted-slate max-w-prose text-pretty">
              {PROFILE.aboutBio}
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="w-48 h-48 rounded-[12px] border border-outline-subtle bg-surface-muted overflow-hidden flex items-end justify-center">
              <SafeImage
                src={PROFILE.portraitSrc}
                alt={`Potret ${PROFILE.fullName}`}
                fallbackLabel={PROFILE.fullName}
                className="w-[175%] max-w-none h-auto max-h-full object-contain object-bottom mix-blend-multiply"
              />
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="flex flex-col gap-4">
          <h2 className="font-headline text-[24px] leading-8 tracking-[-0.015em] font-bold text-deep-ink">
            Pendidikan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {EDUCATION.map((item) => (
              <article
                key={item.institution}
                className="h-full p-6 rounded-[12px] border border-outline-subtle bg-pure-alabaster flex flex-col gap-1"
              >
                <span className="font-label text-[12px] font-medium leading-4 tracking-[0.025em] text-primary tabular-nums">
                  {item.period}
                </span>
                <h3 className="font-title text-[18px] leading-6 tracking-[0.01em] font-bold text-deep-ink">
                  {item.institution}
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-muted-slate">
                  {item.degree}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer items={COMPACT_TECH_STACK} />
    </div>
  );
}
