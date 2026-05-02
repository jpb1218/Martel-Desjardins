import Image from "next/image";
import { CareersForm } from "@/components/ui/CareersForm";
import { JobCard } from "@/components/ui/JobCard";
import { careersContent, externalLinks, images } from "@/lib/content";

export default function CareersPage() {
  return (
    <>
      <section className="relative overflow-hidden section-dark pb-16 pt-36">
        <Image src={images.careersHero} alt="Équipe professionnelle" fill className="object-cover opacity-25" priority sizes="100vw" />
        <div className="absolute inset-0 bg-[rgba(10,10,15,0.75)]" />
        <div className="relative mx-auto w-full max-w-[1280px] px-6">
          <h1 className="font-serif text-[42px] text-[var(--color-text-primary)] md:text-[72px]">Carrières</h1>
        </div>
      </section>

      <section className="section-light section-space">
        <div className="mx-auto w-full max-w-[1280px] space-y-8 px-6 text-slate-700">
          <p>{careersContent.paragraph1}</p>
          <p>{careersContent.paragraph2}</p>
          <p>{careersContent.paragraph3}</p>

          <div className="grid gap-6 md:grid-cols-2">
            <JobCard title="Offre d'emploi - Technicien(ne) comptable" href={externalLinks.jobTechnicien} />
            <JobCard title="Offre d'emploi - Comptable" href={externalLinks.jobComptable} />
          </div>
        </div>
      </section>

      <section className="section-dark section-space">
        <div className="mx-auto w-full max-w-[760px] px-6">
          <CareersForm />
        </div>
      </section>
    </>
  );
}
