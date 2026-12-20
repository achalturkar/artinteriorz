import {
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  MessageCircle,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { footerData } from "@/data/footerData";

const socialIcons: Record<string, LucideIcon> = {
  Instagram,
  Facebook,
  YouTube: Youtube,
  LinkedIn: Linkedin,
  "Google Business": MapPin,
  WhatsApp: MessageCircle,
};

const socialColors: Record<string, string> = {
  Instagram: "text-[#E4405F]",
  Facebook: "text-[#1877F2]",
  YouTube: "text-[#FF0000]",
  LinkedIn: "text-[#0A66C2]",
  "Google Business": "text-[#4285F4]",
  WhatsApp: "text-[#25D366]",
};

type SocialLinksProps = {
  className?: string;
  linkClassName?: string;
  showLabels?: boolean;
  brandColors?: boolean;
};

export function SocialLinks({
  className = "",
  linkClassName = "",
  showLabels = false,
  brandColors = false,
}: SocialLinksProps) {
  return (
    <div className={className}>
      {footerData.socials.map((social) => {
        const Icon = socialIcons[social.label];

        return (
          <a
            key={social.label}
            href={social.href}
            aria-label={showLabels ? undefined : social.label}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            <Icon
              size={16}
              strokeWidth={1.5}
              className={brandColors ? socialColors[social.label] : undefined}
              aria-hidden="true"
            />
            {showLabels && <span>{social.label}</span>}
          </a>
        );
      })}
    </div>
  );
}
