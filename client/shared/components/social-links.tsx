import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

interface SocialLinksProps {
  iconSize?: number;
  className?: string;
}

export function SocialLinks({ iconSize = 16, className }: SocialLinksProps) {
  return (
    <div className={`flex items-center gap-1 ${className ?? ""}`}>
      {socialLinks.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          className="w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-150"
          title={link.label}
        >
          <link.icon size={iconSize} strokeWidth={1.5} />
        </Link>
      ))}
    </div>
  );
}
