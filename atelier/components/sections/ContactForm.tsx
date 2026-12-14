
"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      action="https://formspree.io/f/xeebwyrq"
      method="POST"
      onSubmit={handleSubmit}
      className="mt-16 space-y-6"
    >
      <input
        name="nom"
        type="text"
        placeholder="Nom"
        autoComplete="name"
        required
        className="w-full rounded-xl border border-neutral-300 px-5 py-4 outline-none transition focus:border-[#B58A3C]"
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        autoComplete="email"
        required
        className="w-full rounded-xl border border-neutral-300 px-5 py-4 outline-none transition focus:border-[#B58A3C]"
      />

      <input
        name="objet"
        type="text"
        placeholder="Objet"
        required
        className="w-full rounded-xl border border-neutral-300 px-5 py-4 outline-none transition focus:border-[#B58A3C]"
      />

      <textarea
        name="message"
        rows={6}
        placeholder="Décrivez votre projet, votre idée de création, une transformation ou une réparation..."
        required
        className="w-full rounded-xl border border-neutral-300 px-5 py-4 outline-none transition focus:border-[#B58A3C]"
      />

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full border border-[#B58A3C] px-8 py-4 transition hover:bg-[#B58A3C] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "sending"
          ? "Envoi en cours..."
          : "Envoyer la demande"}
      </button>

      <div aria-live="polite">
        {status === "success" && (
          <p className="text-sm text-green-700">
            Votre demande a bien été envoyée. Merci pour votre confiance !
            Je reviendrai vers vous rapidement.
          </p>
        )}

        {status === "error" && (
          <p className="text-sm text-red-700">
            Une erreur est survenue lors de l'envoi.
            Merci de réessayer dans quelques instants.
          </p>
        )}
      </div>
    </form>
  );
}
