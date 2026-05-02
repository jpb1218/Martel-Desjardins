"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  contact: string;
  date: string;
  time: string;
  isClient?: "Oui" | "Non";
  message?: string;
};

const contacts = [
  "Bureau general",
  "Alain Robichaud",
  "Andreanne Cloutier",
  "Johanne Paradis",
  "Lisa Gingras-Rose",
  "Nathalie Ouellet",
  "Regent-Yves Desjardins",
  "Ruslan Ahunov",
];

export function ContactForm({ title = "Demander un rendez-vous" }: { title?: string }) {
  const [submitted, setSubmitted] = useState(false);

  const times = useMemo(() => {
    const values: string[] = [];
    for (let hour = 7; hour <= 21; hour += 1) {
      values.push(`${hour}:00`);
      if (hour !== 21) {
        values.push(`${hour}:30`);
      }
    }
    return values;
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>();

  const onSubmit = () => {
    setSubmitted(true);
    reset();
  };

  return (
    <div className="rounded-[4px] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 text-[var(--color-text-primary)]">
      <h2 className="mb-5 font-serif text-3xl">{title}</h2>
      {submitted && (
        <p className="mb-4 rounded-[4px] border border-emerald-400/40 bg-emerald-500/10 p-3 text-sm text-emerald-300">
          Votre demande a ete envoyee. Nous vous contacterons sous peu.
        </p>
      )}
      <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label className="mb-1 block text-sm">Prenom*</label>
          <input {...register("firstName", { required: true })} className="input" />
          {errors.firstName && <span className="error">Champ requis</span>}
        </div>
        <div>
          <label className="mb-1 block text-sm">Nom de famille*</label>
          <input {...register("lastName", { required: true })} className="input" />
          {errors.lastName && <span className="error">Champ requis</span>}
        </div>
        <div>
          <label className="mb-1 block text-sm">Adresse de courriel*</label>
          <input type="email" {...register("email", { required: true })} className="input" />
          {errors.email && <span className="error">Champ requis</span>}
        </div>
        <div>
          <label className="mb-1 block text-sm">Telephone</label>
          <input {...register("phone")} className="input" />
        </div>
        <div>
          <label className="mb-1 block text-sm">Contact*</label>
          <select {...register("contact", { required: true })} className="input">
            <option value="">Selectionner</option>
            {contacts.map((person) => (
              <option key={person} value={person}>
                {person}
              </option>
            ))}
          </select>
          {errors.contact && <span className="error">Champ requis</span>}
        </div>
        <div>
          <label className="mb-1 block text-sm">Date*</label>
          <input type="date" {...register("date", { required: true })} className="input" />
          {errors.date && <span className="error">Champ requis</span>}
        </div>
        <div>
          <label className="mb-1 block text-sm">Heure*</label>
          <select {...register("time", { required: true })} className="input">
            <option value="">Selectionner</option>
            {times.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {errors.time && <span className="error">Champ requis</span>}
        </div>
        <fieldset>
          <legend className="mb-1 block text-sm">Etes-vous un client du cabinet?</legend>
          <div className="flex gap-4 text-sm">
            <label className="flex items-center gap-2">
              <input type="radio" value="Oui" {...register("isClient")} /> Oui
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" value="Non" {...register("isClient")} /> Non
            </label>
          </div>
        </fieldset>
        <div>
          <label className="mb-1 block text-sm">Message</label>
          <textarea rows={4} {...register("message")} className="input" />
        </div>
        <button type="submit" className="rounded-[4px] bg-[var(--color-cta)] px-5 py-3 text-sm font-semibold text-[var(--color-text-dark)] transition-colors hover:bg-[#d6b980]">
          Demander un rendez-vous
        </button>
      </form>
    </div>
  );
}
