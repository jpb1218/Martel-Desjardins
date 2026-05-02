import Image from "next/image";
import { ContactForm } from "@/components/ui/ContactForm";
import { contactInfo, firmNameLong, images } from "@/lib/content";

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden section-dark pb-16 pt-36">
        <Image src={images.contactTop} alt="Edifice de bureau" fill className="object-cover opacity-20" priority sizes="100vw" />
        <div className="absolute inset-0 bg-[rgba(10,10,15,0.75)]" />
        <div className="relative mx-auto w-full max-w-[1280px] px-6">
          <h1 className="font-serif text-[42px] text-[var(--color-text-primary)] md:text-[72px]">Contactez-nous</h1>
        </div>
      </section>

      <section className="section-light section-space">
        <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-4xl text-slate-900">Contactez-nous</h2>
            <p className="mt-5 text-slate-700">{firmNameLong}</p>
            <p className="text-slate-700">{contactInfo.addressLine1}</p>
            <p className="text-slate-700">{contactInfo.addressLine2}</p>
            <p className="mt-4 text-slate-700">{contactInfo.phone}</p>
            <p className="text-slate-700">{contactInfo.fax}</p>
            <div className="mt-6 rounded-[4px] border border-[rgba(200,169,110,0.35)] bg-[rgba(200,169,110,0.08)] p-4 text-slate-800">
              {contactInfo.notice}
            </div>
            <div className="mt-8 overflow-hidden rounded-[4px] border border-slate-200">
              <iframe
                title="Google Maps - Martel Desjardins"
                src="https://www.google.com/maps?q=1981+Avenue+McGill+College,+Montreal,+QC&output=embed"
                className="h-[360px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
