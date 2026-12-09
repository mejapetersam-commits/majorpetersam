import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { selectedWork } from "@/lib/content";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Selected Work | Major Petersam" },
      {
        name: "description",
        content:
          "Selected voice, advertising, brand representation and media work by Major Petersam.",
      },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="bg-[var(--navy)] text-white">
          <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold)]">
              Selected work & experience
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-5xl leading-tight md:text-7xl">
              Selected brand, voice and media work.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/65">
              Selected projects across commercial voice, advertising and brand representation.
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 py-14 md:px-8 md:py-20">
          <div className="grid gap-5 md:grid-cols-3">
            {selectedWork.map((work, index) => (
              <article key={work.title} className="rounded-2xl border border-border bg-card p-7">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {work.category}
                </p>
                <h2 className="mt-6 font-display text-2xl">{work.title}</h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{work.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {work.names.map((name) => (
                    <span
                      key={name}
                      className="rounded-full bg-muted px-3 py-1.5 text-xs font-medium"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-20 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Portraits</p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl">
                Professional profile
              </h2>
            </div>
            <Link to="/media-kit" className="inline-flex items-center gap-2 text-sm font-semibold">
              Media kit <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.w}
                height={photo.h}
                loading="lazy"
                className="h-[420px] w-full rounded-2xl border border-border object-cover object-top"
              />
            ))}
          </div>
        </section>
        <section className="bg-[var(--navy)] px-6 py-16 text-white md:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-3xl md:text-4xl">
                Need a voice for your next project?
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Share the brief, audience and intended outcome.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-[var(--gold-foreground)]"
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
