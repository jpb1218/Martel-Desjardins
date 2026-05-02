"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

type CareersFormValues = {
  name: string;
  email: string;
  message: string;
  cv?: FileList;
};

export function CareersForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CareersFormValues>();

  const onSubmit = () => {
    setSubmitted(true);
    reset();
  };

  return (
    <div className="rounded-[4px] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 text-[var(--color-text-primary)]">
      <h2 className="mb-5 font-serif text-3xl">Postuler</h2>
      {submitted && (
        <p className="mb-4 rounded-[4px] border border-emerald-400/40 bg-emerald-500/10 p-3 text-sm text-emerald-300">
          Votre demande a ete envoyee. Nous vous contacterons sous peu.
        </p>
      )}
      <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label className="mb-1 block text-sm">Nom*</label>
          <input {...register("name", { required: true })} className="input" />
          {errors.name && <span className="error">Champ requis</span>}
        </div>
        <div>
          <label className="mb-1 block text-sm">Adresse de courriel*</label>
          <input type="email" {...register("email", { required: true })} className="input" />
          {errors.email && <span className="error">Champ requis</span>}
        </div>
        <div>
          <label className="mb-1 block text-sm">Message*</label>
          <textarea rows={5} {...register("message", { required: true })} className="input" />
          {errors.message && <span className="error">Champ requis</span>}
        </div>
        <div>
          <label className="mb-1 block text-sm">Joindre un C.V.</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            {...register("cv")}
            className="block w-full text-sm file:mr-4 file:rounded-[4px] file:border-0 file:bg-[var(--color-cta)] file:px-4 file:py-2 file:font-semibold file:text-[var(--color-text-dark)]"
          />
        </div>
        <button type="submit" className="rounded-[4px] bg-[var(--color-cta)] px-5 py-3 text-sm font-semibold text-[var(--color-text-dark)] transition-colors hover:bg-[#d6b980]">
          Postuler
        </button>
      </form>
    </div>
  );
}
