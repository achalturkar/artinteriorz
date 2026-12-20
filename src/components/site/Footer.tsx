import { Link } from "wouter";
import { footerData } from "@/data/footerData";
import { SocialLinks } from "@/components/site/SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-charcoal text-warm-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-10">
        <div className="grid md:grid-cols-12 gap-12 pb-16 border-b border-warm-white/10">
          <div className="md:col-span-5">
            <div className="font-display text-3xl">
              {footerData.brand}<span className="text-gradient-gold">.</span>
            </div>
            <p className="mt-5 text-warm-white/60 max-w-sm leading-relaxed">
              {footerData.tagline}
            </p>
            <SocialLinks
              className="mt-8 flex flex-wrap gap-3"
              linkClassName="flex h-10 w-10 items-center justify-center border border-warm-white/15 transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            />
          </div>

          <div className="md:col-span-3">
            <div className="text-[10px] tracking-luxury uppercase text-gold-soft mb-5">Explore</div>
            <ul className="space-y-3 text-warm-white/70">
              {footerData.explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-[10px] tracking-luxury uppercase text-gold-soft mb-5">Studio</div>
            <ul className="space-y-3 text-warm-white/70">
              {footerData.studio.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li className="pt-2 text-xs tracking-luxury uppercase text-warm-white/40">
                {footerData.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-warm-white/40">
          <div>Copyright 2017, ART Interiorz, All Rights Reserved.</div>
        </div>
      </div>
    </footer>
  );
}
