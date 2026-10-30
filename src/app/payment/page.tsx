import type { Metadata } from "next";
import { CreditCard, ShieldCheck, Wallet } from "lucide-react";
import { payment, paypalForm } from "@/data/payment";
import { site } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Payment",
  description: payment.intro,
  alternates: { canonical: "/payment" },
};

export default function PaymentPage() {
  return (
    <>
      <PageHero title="Reserve your seat" text="Pay a small deposit online to hold your place, then settle the balance when you arrive in Bali." image={{ src: "/images/bali-yoga-ashram-in-indonesia-0-1.webp", alt: "Students at Bali Yoga Ashram" }} crumbs={[{ label: "Payment" }]} />

      <section className="section-y bg-cream">
        <div className="container-x grid gap-3 lg:grid-cols-12">
          <Reveal className="petal flex flex-col gap-8 self-start bg-navy p-8 text-white md:p-10 lg:col-span-5">
            <div>
              <Wallet className="size-10 text-apricot" aria-hidden />
              <p className="mt-6 text-sm tracking-[0.14em] text-white/70 uppercase">Advance fee</p>
              <p className="text-8xl leading-none font-bold">
                $270
              </p>
              <p className="mt-3 text-white/75">USD 250 deposit + USD 20 PayPal charge. Balance on arrival.</p>
            </div>
            <form action={paypalForm.action} method="post" target="_blank">
              {Object.entries(paypalForm.fields).map(([k, v]) => (
                <input key={k} type="hidden" name={k} value={v} />
              ))}
              <button type="submit" className="btn btn-primary w-full">
                <CreditCard className="size-4" aria-hidden /> Pay with PayPal
              </button>
            </form>
          </Reveal>
          <div className="grid gap-3 lg:col-span-7">
            {payment.methods.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.08} className={`p-7 md:p-8 ${i ? "petal-r bg-mist" : "rounded-[2rem] bg-sage"}`}>
                <h2 className="text-3xl">{m.name}</h2>
                <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-3">
                  {m.details.map((d) => (
                    <div key={d.label}>
                      <dt className="text-sm tracking-[0.12em] text-ink-muted uppercase">{d.label}</dt>
                      <dd className="text-lg font-normal">{d.value}</dd>
                    </div>
                  ))}
                </dl>
                {m.note && <p className="mt-4 text-ink-muted">{m.note}</p>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-peach-soft">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="h-section">Booking policy</h2>
            <p className="lead mt-4 text-ink-muted">
              Questions? <a href={site.whatsapp} className="text-saffron-deep underline underline-offset-4">WhatsApp us</a>.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <ul className="divide-y divide-navy/10 rounded-3xl bg-white px-6">
              {payment.policy.map((p) => (
                <li key={p} className="flex gap-4 py-4 text-lg">
                  <ShieldCheck className="mt-1 size-5 shrink-0 text-saffron" aria-hidden /> {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      <CtaBand image="/images/gallery/2025/gallery-002.webp" />
    </>
  );
}
