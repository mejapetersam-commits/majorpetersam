import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { socialLinks } from "@/lib/content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Bookings | Major Petersam" },
      {
        name: "description",
        content:
          "Enquire about corporate hosting, panel moderation, voiceover and communication engagements with Major Petersam.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [service, setService] = useState("Corporate hosting or panel moderation");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [details, setDetails] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Enquiry: ${service}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service}\nDate / timeline: ${date || "Not specified"}\n\nProject details:\n${details}`,
    );
    window.location.href = `mailto:${socialLinks.email}?subject=${subject}&body=${body}`;
  }

  const whatsappMessage = encodeURIComponent(
    "Hello Major, I'd like to discuss a professional engagement.",
  );
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="bg-[var(--navy)] text-white">
          <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold)]">
              Bookings & enquiries
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-5xl leading-tight md:text-7xl">
              Let's make the next conversation count.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/65">
              Share a little about what you're planning. I'll get back to you to discuss the brief,
              expectations and next steps.
            </p>
          </div>
        </section>
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:py-20">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-border bg-card p-6 md:p-9"
          >
            <div>
              <label htmlFor="service" className="mb-2 block text-sm font-medium">
                What would you like to discuss?
              </label>
              <select
                id="service"
                value={service}
                onChange={(event) => setService(event.target.value)}
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm"
              >
                <option>Corporate hosting or panel moderation</option>
                <option>Voiceover or advertising</option>
                <option>Communication training or facilitation</option>
                <option>Media collaboration</option>
                <option>Other enquiry</option>
              </select>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium">
                  Your name
                </label>
                <input
                  id="name"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm"
                  placeholder="Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm"
                  placeholder="you@company.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="date" className="mb-2 block text-sm font-medium">
                Event date or project timeline{" "}
                <span className="text-muted-foreground">(optional)</span>
              </label>
              <input
                id="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm"
                placeholder="e.g. 18 March 2027"
              />
            </div>
            <div>
              <label htmlFor="details" className="mb-2 block text-sm font-medium">
                Tell me about the project
              </label>
              <textarea
                id="details"
                required
                rows={5}
                value={details}
                onChange={(event) => setDetails(event.target.value)}
                className="w-full resize-y rounded-lg border border-input bg-background px-4 py-3 text-sm"
                placeholder="A little context about the event, campaign, audience or support you need..."
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-6 py-4 text-sm font-semibold text-[var(--gold-foreground)] transition hover:opacity-90"
            >
              Prepare email enquiry <ArrowUpRight className="h-4 w-4" />
            </button>
            <p className="text-xs leading-5 text-muted-foreground">
              This opens your email app with the enquiry details filled in. Nothing is stored on
              this website.
            </p>
          </form>
          <aside className="space-y-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-foreground)]">
                Direct contact
              </p>
              <h2 className="mt-3 font-display text-3xl">Prefer a direct conversation?</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Reach out through your preferred channel. For booking requests, include the date,
                location and a short description of the engagement.
              </p>
            </div>
            <a
              href={`${socialLinks.whatsapp}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-xl border border-[var(--gold)] bg-[var(--gold)] p-5 font-semibold text-[var(--gold-foreground)]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>WhatsApp Major</span>
              <ArrowUpRight className="ml-auto h-4 w-4" />
            </a>
            <a
              href={`mailto:${socialLinks.email}`}
              className="flex items-center gap-4 rounded-xl border border-border p-5 text-sm hover:border-[var(--gold)]"
            >
              <Mail className="h-5 w-5 text-[var(--gold-foreground)]" />
              {socialLinks.email}
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-xl border border-border p-5 text-sm hover:border-[var(--gold)]"
            >
              <Linkedin className="h-5 w-5 text-[var(--gold-foreground)]" />
              LinkedIn <ArrowUpRight className="ml-auto h-4 w-4" />
            </a>
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-xl border border-border p-5 text-sm hover:border-[var(--gold)]"
            >
              <Instagram className="h-5 w-5 text-[var(--gold-foreground)]" />
              @majorpetersam <ArrowUpRight className="ml-auto h-4 w-4" />
            </a>
            <p className="text-xs leading-6 text-muted-foreground">
              For event production, sound and broader event solutions, visit The Big Voice Ltd.
            </p>
            <a
              href="https://thebigvoicelimited.co.ke"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold"
            >
              The Big Voice Ltd <ArrowUpRight className="h-4 w-4" />
            </a>
          </aside>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
