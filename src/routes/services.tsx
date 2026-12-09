import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { services } from "@/lib/content";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | Major Petersam" },
      {
        name: "description",
        content:
          "Corporate hosting, panel moderation, commercial voice and communication development by Major Petersam.",
      },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="bg-[var(--navy)] text-white">
          <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold)]">
              Services
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-5xl leading-tight md:text-7xl">
              Communication that connects people to what matters.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/65">
              From the first word in a campaign to the final moment of a live event, every
              engagement is an opportunity to make communication more effective.
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-20">
          <div className="divide-y divide-border border-y border-border">
            {services.map((service) => (
              <article
                key={service.number}
                className="grid gap-5 py-9 md:grid-cols-[100px_0.9fr_1.1fr] md:gap-10 md:py-12"
              >
                <span className="font-display text-3xl text-[var(--gold-foreground)]">
                  {service.number}
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {service.eyebrow}
                  </p>
                  <h2 className="mt-2 font-display text-3xl md:text-4xl">{service.title}</h2>
                </div>
                <div>
                  <p className="text-sm leading-7 text-muted-foreground">{service.desc}</p>
                  <p className="mt-4 border-l-2 border-[var(--gold)] pl-4 text-sm font-medium leading-6">
                    {service.outcome}
                  </p>
                  <Link
                    to="/contact"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold"
                  >
                    Enquire about this service <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="bg-[oklch(0.96_0.012_80)] px-6 py-16 md:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Have a brief in mind?
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl">
                Let's talk about what you need.
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[var(--navy)] px-6 py-3 text-sm font-semibold text-white"
            >
              Make an enquiry <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
