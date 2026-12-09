import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownToLine, ArrowUpRight, Copy } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import portrait from "@/assets/major-blue.jpg";
import { longBio, shortBio } from "@/lib/content";

export const Route = createFileRoute("/media-kit")({
  head: () => ({
    meta: [
      { title: "Media Kit | Major Petersam" },
      {
        name: "description",
        content:
          "Professional biography, areas of work and booking information for Major Petersam.",
      },
    ],
  }),
  component: MediaKit,
});

function MediaKit() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="bg-[var(--navy)] text-white">
          <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold)]">
              Media & booking resources
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-5xl leading-tight md:text-7xl">
              A quick introduction to Major Petersam.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/65">
              A concise profile for event organisers, agencies, producers and organisations
              considering a collaboration.
            </p>
          </div>
        </section>
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:grid-cols-[0.7fr_1.3fr] md:px-8 md:py-20">
          <div>
            <img
              src={portrait}
              alt="Major Petersam portrait"
              width={1000}
              height={1500}
              className="w-full rounded-2xl object-cover"
            />
            <a
              href="/major-petersam-bio.txt"
              download
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold hover:border-[var(--gold)]"
            >
              <ArrowDownToLine className="h-4 w-4" /> Download short biography
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-foreground)]">
              Short biography
            </p>
            <div className="mt-4 rounded-2xl border border-border bg-card p-6">
              <p className="text-base leading-8 text-muted-foreground">{shortBio}</p>
              <button
                onClick={() => navigator.clipboard?.writeText(shortBio)}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold"
              >
                <Copy className="h-4 w-4" /> Copy short biography
              </button>
            </div>
            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-foreground)]">
              Extended biography
            </p>
            <p className="mt-4 text-sm leading-8 text-muted-foreground">{longBio}</p>
            <div className="mt-10 border-t border-border pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Areas of work
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Commercial voice",
                  "Corporate hosting",
                  "Panel moderation",
                  "Media presenting",
                  "Communication training",
                  "Facilitation",
                ].map((item) => (
                  <span key={item} className="rounded-full bg-muted px-4 py-2 text-xs font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-[var(--gold-foreground)]"
            >
              Booking enquiries <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
