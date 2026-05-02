import { ContactForm } from "@/components/ui/ContactForm";
import { TeamCard } from "@/components/ui/TeamCard";
import { teamMembers } from "@/lib/team";

export default function TeamPage() {
  return (
    <>
      <section className="section-dark pb-16 pt-36">
        <div className="mx-auto w-full max-w-[1280px] px-6">
          <h1 className="font-serif text-[42px] text-[var(--color-text-primary)] md:text-[72px]">Notre équipe</h1>
          <p className="mt-4 max-w-2xl text-[var(--color-text-muted)]">Martel Desjardins comptables professionnels agréés inc.</p>
        </div>
      </section>

      <section className="section-light section-space">
        <div className="mx-auto w-full max-w-[1280px] px-6">
          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {teamMembers.map((member) => (
              <TeamCard key={member.name} name={member.name} title={member.title} photo={member.photo} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-dark section-space">
        <div className="mx-auto w-full max-w-[760px] px-6">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
