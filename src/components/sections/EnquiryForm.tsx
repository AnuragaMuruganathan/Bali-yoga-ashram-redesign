"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Send } from "lucide-react";
import { enquiryOptions } from "@/data/contact";
import { site } from "@/data/site";
import { SocialIcon } from "@/components/ui/SocialIcon";

const field = "w-full rounded-2xl border border-navy/15 bg-white px-4 py-3 text-base font-normal text-navy outline-none transition-colors placeholder:text-navy/35 focus:border-saffron focus:ring-2 focus:ring-saffron/20";
const label = "mb-1.5 block text-sm tracking-[0.1em] text-ink-muted uppercase";

// No backend: composes the enquiry and hands it to WhatsApp or the user's mail client.
export function EnquiryForm() {
  const sp = useSearchParams();
  const preCourse = sp.get("course") ?? "";
  // Best word-overlap match between ?course= and the dropdown options.
  const words = preCourse.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const matched = words.length
    ? enquiryOptions.courses
        .map((c) => ({ c, score: words.filter((w) => c.toLowerCase().includes(w)).length - c.split(" ").length * 0.01 }))
        .sort((a, b) => b.score - a.score)
        .find((x) => x.score >= 1)?.c
    : undefined;
  const [error, setError] = useState("");

  function compose(form: HTMLFormElement) {
    const d = new FormData(form);
    const lines = [
      "New enquiry — Bali Yoga Ashram",
      `Name: ${d.get("name")}`,
      `Email: ${d.get("email")}`,
      d.get("phone") && `Phone: ${d.get("phone")}`,
      d.get("country") && `Country: ${d.get("country")}`,
      `Course: ${d.get("course")}`,
      d.get("dates") && `Preferred dates: ${d.get("dates")}`,
      d.get("room") && `Accommodation: ${d.get("room")}`,
      d.get("heard") && `Heard about us: ${d.get("heard")}`,
      d.get("message") && `Message: ${d.get("message")}`,
    ].filter(Boolean);
    return lines.join("\n");
  }

  function send(form: HTMLFormElement, via: "whatsapp" | "email") {
    if (!form.checkValidity()) {
      form.reportValidity();
      setError("Please fill in the required fields.");
      return;
    }
    setError("");
    const text = compose(form);
    const url = via === "whatsapp" ? `${site.whatsapp}?text=${encodeURIComponent(text)}` : `mailto:${site.email}?subject=${encodeURIComponent("Course enquiry")}&body=${encodeURIComponent(text)}`;
    window.open(url, via === "whatsapp" ? "_blank" : "_self", "noopener");
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        send(e.currentTarget, "whatsapp");
      }}
      noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>Full name *</label>
        <input id="name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className={label}>Email *</label>
        <input id="email" name="email" type="email" required autoComplete="email" spellCheck={false} className={field} />
      </div>
      <div>
        <label htmlFor="phone" className={label}>Phone / WhatsApp</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </div>
      <div>
        <label htmlFor="country" className={label}>Country</label>
        <input id="country" name="country" autoComplete="country-name" className={field} />
      </div>
      <div>
        <label htmlFor="course" className={label}>Course *</label>
        <select id="course" name="course" required defaultValue={matched ?? ""} className={field}>
          <option value="" disabled>Select a course</option>
          {enquiryOptions.courses.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="dates" className={label}>Preferred dates</label>
        <input id="dates" name="dates" defaultValue={sp.get("dates") ?? ""} placeholder="e.g. 01 Dec – 21 Dec 2026…" className={field} />
      </div>
      <div>
        <label htmlFor="room" className={label}>Accommodation</label>
        <select id="room" name="room" defaultValue="" className={field}>
          <option value="">No preference</option>
          {enquiryOptions.accommodation.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="heard" className={label}>How did you find us?</label>
        <select id="heard" name="heard" defaultValue="" className={field}>
          <option value="">Select</option>
          {enquiryOptions.heardFrom.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>Message</label>
        <textarea id="message" name="message" rows={4} className={field} />
      </div>
      {error && (
        <p role="alert" className="text-sm font-normal text-saffron-deep sm:col-span-2">{error}</p>
      )}
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" className="btn bg-[#25d366] text-white hover:bg-[#1eb457]">
          <SocialIcon name="whatsapp" className="size-4" /> Send on WhatsApp
        </button>
        <button type="button" onClick={(e) => e.currentTarget.form && send(e.currentTarget.form, "email")} className="btn btn-dark">
          <Send className="size-4" aria-hidden /> Send by email
        </button>
      </div>
    </form>
  );
}
