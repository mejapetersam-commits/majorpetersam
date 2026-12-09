import { ArrowUpRight, Instagram, Linkedin, Mail } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { socialLinks } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-[oklch(0.14_0.032_265)] text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl">Major Petersam</p>
            <p className="mt-3 max-w-sm text-sm leading-7 text-white/55">
              Voice, presence and connection for brands, organisations and live experiences.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
              Explore
            </p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
              <Link to="/about" className="hover:text-white">
                About
              </Link>
              <Link to="/services" className="hover:text-white">
                Services
              </Link>
              <Link to="/portfolio" className="hover:text-white">
                Portfolio
              </Link>
              <Link to="/media-kit" className="hover:text-white">
                Media kit
              </Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
              Connect
            </p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
              <a
                href={
                  socialLinks.email.startsWith("mailto:")
                    ? socialLinks.email
                    : `mailto:${socialLinks.email}`
                }
                className="flex items-center gap-2 hover:text-white"
              >
                <Mail className="h-4 w-4" /> Email
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-white"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-white"
              >
                <Instagram className="h-4 w-4" /> Instagram
              </a>
              <Link
                to="/contact"
                className="flex items-center gap-2 text-[var(--gold)] hover:text-white"
              >
                Booking enquiries <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Major Petersam. All rights reserved.</span>
          <span>Communication with clarity. Connection with purpose.</span>
        </div>
        <div className="mt-6 border-t border-white/10 pt-5 text-xs text-white/35">
          <span>The Big Voice Ltd</span>
          <span className="mx-2">·</span>
          <a
            href="https://thebigvoicelimited.co.ke"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white/70"
          >
            Event and production solutions <ArrowUpRight className="inline h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
