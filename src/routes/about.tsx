import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import portrait from "@/assets/major-chair.jpg";
import { longBio } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Major Petersam | Communication & Media" },
      {
        name: "description",
        content:
          "Discover Major Petersam's communication-first approach across broadcasting, voice, corporate hosting, moderation and learning and development.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="bg-[var(--navy)] text-white">
          <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold)]">
              About Major
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[1.08] md:text-7xl">
              Communication built around clarity and impact.
            </h1>
          </div>
        </section>
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[0.8fr_1.2fr] md:items-start md:px-8 md:py-24">
          <div className="md:sticky md:top-28">
            <img
              src={portrait}
              alt="Major Petersam"
              width={1006}
              height={1344}
              className="max-h-[620px] w-full rounded-[1.5rem] object-cover object-top"
            />
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Major Petersam · Communication & Media
            </p>
          </div>
          <article className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-foreground)]">
              My approach
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              Experience across voice, media and people development.
            </h2>
            <p className="mt-7 text-lg leading-8 text-muted-foreground">{longBio}</p>
            <div className="mt-10 grid gap-4 border-y border-border py-7 sm:grid-cols-2">
              <div>
                <p className="font-display text-2xl">Voice & media</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Broadcasting, commercial voice and presenting.
                </p>
              </div>
              <div>
                <p className="font-display text-2xl">People & experiences</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Corporate hosting, panel moderation, facilitation and training.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--gold-foreground)]"
            >
              Work with Major <ArrowUpRight className="h-4 w-4" />
            </Link>
          </article>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
