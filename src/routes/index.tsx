import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  MessagesSquare,
  Mic2,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import hero from "@/assets/major-blue.jpg";
import chair from "@/assets/major-chair.jpg";
import { clientNames, services, selectedWork } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Major Petersam | Communication, Voice & Media" },
      {
        name: "description",
        content:
          "Major Petersam is a communication and media professional working across corporate hosting, panel moderation, commercial voice and communication development.",
      },
      { property: "og:title", content: "Major Petersam | Communication, Voice & Media" },
      {
        property: "og:description",
        content: "Voice, presence and connection for brands, organisations and live experiences.",
      },
    ],
  }),
  component: Home,
});

const pillars = [
  { icon: Mic2, title: "Voice & media", text: "Give your message a voice people remember." },
  {
    icon: MessagesSquare,
    title: "Hosting & moderation",
    text: "Make every room and conversation count.",
  },
  {
    icon: AudioLines,
    title: "Communication",
    text: "Help people communicate with clarity and confidence.",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="relative isolate overflow-hidden bg-[var(--navy)] text-white">
          <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
          <div className="absolute -right-32 top-0 -z-10 h-[520px] w-[520px] rounded-full border border-white/10" />
          <div className="absolute -right-16 top-16 -z-10 h-[360px] w-[360px] rounded-full border border-white/10" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 pt-16 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:pb-24 md:pt-24">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--gold)]">
                Communication · Voice · Presence
              </p>
              <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl md:text-7xl">
                The voice, presence and connection behind{" "}
                <span className="text-[var(--gold)]">powerful communication.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-white/70 md:text-lg">
                I help brands and organisations connect with people through voice, live experiences
                and purposeful conversations.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 rounded-full bg-[var(--gold)] px-6 py-4 text-sm font-semibold text-[var(--gold-foreground)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-gold)]"
                >
                  Work with Major <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-4 text-sm font-semibold text-white transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
                >
                  Explore selected work <ArrowDownRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/15 pt-6">
                <span className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                  Experience across
                </span>
                {clientNames.map((name) => (
                  <span key={name} className="font-display text-base text-white/75 md:text-lg">
                    {name}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="absolute -inset-4 rounded-[2rem] border border-[var(--gold)]/30" />
              <div className="relative overflow-hidden rounded-[1.7rem] border border-white/10 shadow-[var(--shadow-elegant)]">
                <img
                  src={hero}
                  alt="Major Petersam, communication and media professional"
                  width={1000}
                  height={1500}
                  fetchPriority="high"
                  className="h-[480px] w-full object-cover object-top sm:h-[580px] md:h-[650px]"
                />
              </div>
              <div className="absolute -bottom-5 -left-4 max-w-[230px] rounded-2xl border border-white/10 bg-[oklch(0.19_0.04_265/0.95)] p-4 shadow-xl backdrop-blur">
                <p className="font-display text-xl text-[var(--gold)]">Clarity in every word.</p>
                <p className="mt-1 text-xs leading-5 text-white/60">Connection in every room.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-foreground)]">
                A communication-first approach
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
                Good communication moves people.
              </h2>
            </div>
            <div>
              <p className="font-editorial text-[1.65rem] font-medium leading-[1.45] tracking-[-0.015em] text-muted-foreground md:text-[1.9rem]">
                The right words matter. So does the way they are delivered, the room they enter and
                the people they bring together. My work sits at that intersection: helping messages
                land, conversations flow and experiences feel intentional.
              </p>
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-[var(--gold-foreground)]"
              >
                More about my approach <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }, index) => (
              <div
                key={title}
                className="rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--navy)] text-[var(--gold)]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-7 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-display text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[oklch(0.96_0.012_80)] py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-foreground)]">
                  What I do
                </p>
                <h2 className="mt-3 font-display text-4xl md:text-5xl">Communication in action.</h2>
              </div>
              <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold">
                Explore all services <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-3 md:grid-cols-2">
              {services.map((service) => (
                <Link
                  to="/services"
                  key={service.number}
                  className="group rounded-2xl border border-black/10 bg-white/75 p-7 transition hover:border-[var(--gold)] hover:bg-white md:p-9"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-xs tracking-[0.2em] text-muted-foreground">
                      {service.number} / {service.eyebrow}
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--gold-foreground)]" />
                  </div>
                  <h3 className="mt-8 font-display text-2xl md:text-3xl">{service.title}</h3>
                  <p className="mt-3 max-w-lg text-sm leading-7 text-muted-foreground">
                    {service.desc}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:px-8 md:py-28">
          <div className="relative">
            <img
              src={chair}
              alt="Major Petersam in a professional portrait"
              width={1006}
              height={1344}
              loading="lazy"
              className="max-h-[560px] w-full rounded-[1.5rem] object-cover object-top"
            />
            <div className="absolute -bottom-5 -right-4 rounded-xl bg-[var(--gold)] px-5 py-4 text-sm font-semibold text-[var(--gold-foreground)]">
              Voice. Presence. Connection.
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-foreground)]">
              Selected experience
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              A message deserves more than delivery. It deserves intention.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">
              From commercial voice projects and brand campaigns to property marketing and
              communication development, I bring a considered approach to how messages are shaped
              and experienced.
            </p>
            <div className="mt-8 space-y-5">
              {selectedWork.map((work) => (
                <div key={work.title} className="border-t border-border pt-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {work.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl">{work.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{work.description}</p>
                </div>
              ))}
            </div>
            <Link
              to="/portfolio"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold"
            >
              View selected work <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <section className="bg-[var(--navy)] px-6 py-20 text-white md:px-8 md:py-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <Sparkles className="h-6 w-6 text-[var(--gold)]" />
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">
                Let's make the message matter
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
                Have something important to say?
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/60">
                Let's shape the right voice, conversation or experience around it.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[var(--gold)] px-7 py-4 text-sm font-semibold text-[var(--gold-foreground)] transition hover:-translate-y-0.5"
            >
              Start a conversation <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
