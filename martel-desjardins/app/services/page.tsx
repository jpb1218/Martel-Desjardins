import Link from "next/link";
import Image from "next/image";
import { images, servicesPage } from "@/lib/content";

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[var(--color-bg-primary)] pb-16 pt-36">
        <Image src={images.servicesHero} alt="Documents fiscaux" fill className="object-cover opacity-30" priority sizes="100vw" />
        <div className="absolute inset-0 bg-[rgba(10,10,15,0.72)]" />
        <div className="relative mx-auto w-full max-w-[1280px] px-6">
          <h1 id="top" className="font-serif text-[42px] text-[var(--color-text-primary)] md:text-[72px]">
            Services offerts
          </h1>
          <p className="mt-6 max-w-3xl text-[var(--color-text-muted)]">{servicesPage.intro}</p>
        </div>
      </section>

      <section className="section-light section-space">
        <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-6 lg:grid-cols-[280px_1fr]">
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <nav className="rounded-[4px] border border-slate-200 bg-white p-4 text-sm">
              <p className="mb-3 font-semibold text-slate-900">Navigation</p>
              <ul className="space-y-2">
                <li><Link href="#entreprises" className="hover:text-[var(--color-accent)]">Services aux entreprises</Link></li>
                <li><Link href="#particuliers" className="hover:text-[var(--color-accent)]">Services aux particuliers</Link></li>
                <li><Link href="/contact" className="font-semibold text-slate-900">Des questions? Contactez-nous</Link></li>
              </ul>
            </nav>
          </aside>

          <div className="space-y-16">
            <section id="entreprises" className="scroll-mt-28">
              <h2 className="font-serif text-4xl text-slate-900">Services aux entreprises</h2>
              <p className="mt-4 text-slate-700">{servicesPage.entreprisesIntro}</p>
              <div className="mt-8 space-y-10">
                {servicesPage.entreprises.map((section) => (
                  <article key={section.id} id={section.id} className="scroll-mt-28 border-b border-slate-200 pb-8">
                    <h3 className="text-[22px] font-semibold text-slate-900">{section.title}</h3>
                    <ul className="mt-4 space-y-2 text-slate-700">
                      {section.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="#top" className="mt-4 inline-block text-xs uppercase tracking-[0.12em] text-slate-500 hover:text-[var(--color-accent)]">
                      Haut de la page
                    </Link>
                  </article>
                ))}
              </div>
            </section>

            <section id="particuliers" className="scroll-mt-28">
              <h2 className="font-serif text-4xl text-slate-900">Services aux particuliers</h2>
              <p className="mt-4 text-slate-700">{servicesPage.particuliersIntro}</p>
              <div className="mt-8 space-y-10">
                {servicesPage.particuliers.map((section) => (
                  <article key={section.id} id={section.id} className="scroll-mt-28 border-b border-slate-200 pb-8">
                    <h3 className="text-[22px] font-semibold text-slate-900">{section.title}</h3>
                    <ul className="mt-4 space-y-2 text-slate-700">
                      {section.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="#top" className="mt-4 inline-block text-xs uppercase tracking-[0.12em] text-slate-500 hover:text-[var(--color-accent)]">
                      Haut de la page
                    </Link>
                  </article>
                ))}
              </div>
            </section>

            <p className="text-slate-700">{servicesPage.outro}</p>
          </div>
        </div>
      </section>
    </>
  );
}
