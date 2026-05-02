import Image from "next/image";
import Link from "next/link";
import { externalLinks, homeContent, images } from "@/lib/content";

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[var(--color-bg-primary)] pb-16 pt-36">
        <div className="absolute inset-0 bg-[rgba(10,10,15,0.7)]" />
        <Image src={images.about} alt="Profil du cabinet" fill className="object-cover opacity-30" priority sizes="100vw" />
        <div className="relative mx-auto w-full max-w-[1280px] px-6">
          <h1 className="font-serif text-[42px] text-[var(--color-text-primary)] md:text-[72px]">Profil du cabinet</h1>
        </div>
      </section>

      <section className="section-light section-space">
        <div className="content-grid items-center">
          <div>
            <p className="text-base leading-8 text-slate-700">{homeContent.heroSubtitle}</p>
            <p className="mt-6 text-base leading-8 text-slate-700">{homeContent.aboutBody}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={externalLinks.privacyPolicy} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-[4px] border border-slate-300 px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-slate-900 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]">
                Politique de confidentialité
              </Link>
              <Link href="/contact" className="inline-flex rounded-[4px] bg-slate-900 px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white hover:bg-slate-700">
                Contactez-nous
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
            <Image src={images.contactTop} alt="Bureau de Montréal" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </div>
      </section>
    </>
  );
}
