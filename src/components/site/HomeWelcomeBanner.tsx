import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { Link, useLocation } from "wouter";
import { createWhatsAppSubmissionUrl } from "@/lib/whatsapp";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const whatsappUrl = createWhatsAppSubmissionUrl(
  "Hello, I visited your website and would like to discuss an interior design project.",
  {},
);
const SHOWN_KEY = "artinteriorz-home-banner-shown";

export function HomeWelcomeBanner() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const hasShownThisSession = useRef(false);

  useEffect(() => {
    if (location !== "/") {
      setOpen(false);
      return;
    }

    if (hasShownThisSession.current) return;

    try {
      if (window.sessionStorage.getItem(SHOWN_KEY) === "true") {
        hasShownThisSession.current = true;
        return;
      }
    } catch (error) {
      console.error("Could not read the welcome banner session state.", error);
    }

    const timeoutId = window.setTimeout(() => {
      hasShownThisSession.current = true;
      try {
        window.sessionStorage.setItem(SHOWN_KEY, "true");
      } catch (error) {
        console.error("Could not save the welcome banner session state.", error);
      }
      setOpen(true);
    }, 900);

    return () => window.clearTimeout(timeoutId);
  }, [location]);

  useEffect(() => {
    if (!open) return;

    const timeoutId = window.setTimeout(() => setOpen(false), 4000);
    return () => window.clearTimeout(timeoutId);
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="z-[100] grid max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl grid-cols-1 gap-0 overflow-y-auto rounded-2xl border border-[#dfd4bf] bg-charcoal p-0 text-warm-white shadow-[0_30px_90px_rgba(0,0,0,0.35)] sm:rounded-2xl md:grid-cols-2"
        overlayClassName="z-[90] bg-charcoal/80 backdrop-blur-sm"
      >
        <div className="relative min-h-[220px] overflow-hidden md:min-h-[420px]">
          <img
            src="/assets/about-contact-hero.png"
            alt="A warm, contemporary living room interior"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/10 to-transparent" />
          <span className="absolute bottom-5 left-6 text-[10px] font-medium uppercase tracking-[0.24em] text-warm-white/80">
            Thoughtful interiors · Nagpur
          </span>
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-10 md:p-12">
          <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold-soft">
            Welcome to Art Interiorz
          </span>
          <DialogTitle className="mt-4 font-display text-4xl font-normal leading-[1.05] text-warm-white sm:text-5xl">
            A more beautiful home begins here.
          </DialogTitle>
          <DialogDescription className="mt-4 text-sm leading-7 text-warm-white/65 sm:text-base">
            Thoughtfully designed interiors, crafted around the way you live.
          </DialogDescription>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <DialogClose asChild>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-gold px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-warm-white transition-colors hover:bg-warm-white hover:text-charcoal"
              >
                Plan Your Space <ArrowRight size={14} />
              </Link>
            </DialogClose>
            <DialogClose asChild>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#1eae54]"
              >
                <MessageCircle size={14} /> WhatsApp
              </a>
            </DialogClose>
            <DialogClose asChild>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 border-b border-warm-white/30 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-warm-white/80 transition-colors hover:border-gold hover:text-gold"
              >
                Explore Our Work <ArrowUpRight size={13} />
              </Link>
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
