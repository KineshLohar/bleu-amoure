import { LocalizedLink } from "@/lib/LocalizedLink";
import { Mail } from "lucide-react";
import { NewsletterForm } from "./NewsletterForm";
import { Market } from "@/features/markets/market.types";
import { MarketSelector } from "@/features/markets/components/MarketSelector";

function PinterestIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
    </svg>
  );
}

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YouTubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.9V8.1l6.5 3.9-6.5 3.9Z" />
    </svg>
  );
}

type FooterLink = {
  title: string;
  url: string;
};

const FOOTER_LINKS: {
  collections: FooterLink[];
  help: FooterLink[];
  company: FooterLink[];
} = {
  collections: [
    { title: "All Jewelry", url: "/collections/all" },
    { title: "Kundan", url: "/collections/kundan" },
    { title: "Polki", url: "/collections/polki" },
    { title: "Temple", url: "/collections/temple" },
    { title: "Silver", url: "/collections/silver" },
    { title: "Ethnic Bridal", url: "/collections/ethnic-bridal" },
  ],

  help: [
    { title: "Contact Us", url: "/contact" },
    { title: "Shipping Policy", url: "/policies/shipping" },
    { title: "Returns", url: "/policies/returns" },
    { title: "Privacy Policy", url: "/policies/privacy" },
  ],

  company: [
    { title: "About Us", url: "/about" },
    { title: "Journals", url: "/journals" },
    { title: "Gifting", url: "/gifting" },
  ],
};

const SOCIAL_LINKS = [
  {
    href: "https://instagram.com/bleuamoure",
    label: "Instagram",
    Icon: InstagramIcon,
  },
  {
    href: "https://pinterest.com/bleuamoure",
    label: "Pinterest",
    Icon: PinterestIcon,
  },
  {
    href: "https://youtube.com/@bleuamoure",
    label: "YouTube",
    Icon: YouTubeIcon,
  },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <nav aria-label={title}>
      <h3 className="eyebrow mb-4 text-gold-500">{title}</h3>

      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={`${link.url}-${link.title}`}>
            <LocalizedLink
              href={link.url}
              className="
                block
                font-sans
                text-sm
                text-ivory/50
                transition-colors
                duration-300
                hover:text-ivory
              "
            >
              {link.title}
            </LocalizedLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer({
  activeCountryCode,
}: {
  activeCountryCode: Market["countryCode"];
}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-ivory">
      {/* Gold divider */}
      <div
        aria-hidden="true"
        className="h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent"
      />

      {/* Main footer */}
      <div className="container-bleu py-16 lg:py-20">
        <div
          className="
            grid
            grid-cols-1
            gap-12
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-7
            lg:gap-8
          "
        >
          {/* Brand */}
          <div className="lg:col-span-2">
            <LocalizedLink
              href="/"
              aria-label="Bleu Amoure — Home"
              className="group inline-block mb-4"
            >
              <span className="font-serif text-2xl font-light text-ivory">
                Bleu
              </span>

              <span className="ml-1 font-serif text-2xl font-light text-gold-400 transition-colors duration-300 group-hover:text-gold-300">
                Amoure
              </span>
            </LocalizedLink>

            <p className="mb-6 max-w-[220px] font-sans text-sm italic leading-relaxed text-ivory/60">
              Where Every Gem Tells a Blue Love Story.
            </p>

            {/* Social */}
            <div className="mb-6 flex gap-2">
              {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Bleu Amoure on ${label}`}
                  className="
                    flex h-9 w-9 items-center justify-center
                    rounded-lg
                    border border-gold-500/30
                    text-gold-500/60
                    transition-all duration-300
                    hover:border-gold-500/60
                    hover:bg-gold-500/5
                    hover:text-gold-400
                  "
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>

            {/* Email */}
            <a
              href="mailto:hello@bleuamoure.com"
              className="
                inline-flex items-center gap-2
                font-sans text-sm
                text-ivory/60
                transition-colors duration-300
                hover:text-gold-300
              "
            >
              <Mail size={13} aria-hidden="true" />
              <span>hello@bleuamoure.com</span>
            </a>
          </div>

          {/* Collections */}
          <FooterColumn title="Collections" links={FOOTER_LINKS.collections} />

          {/* Help */}
          <FooterColumn title="Help" links={FOOTER_LINKS.help} />

          {/* Company */}
          <FooterColumn title="Company" links={FOOTER_LINKS.company} />

          {/* Newsletter */}
          <div className="sm:col-span-2">
            <h3 className="eyebrow mb-3 text-gold-500">Join the Circle</h3>

            <p className="mb-4 max-w-sm font-sans text-sm leading-relaxed text-ivory/40">
              Early access, love notes, and quiet luxury.
            </p>

            <NewsletterForm />
            <div className="mt-4">
              <MarketSelector activeCountryCode={activeCountryCode} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold-500/20">
        <div
          className="
            container-bleu
            flex flex-col gap-5
            py-5
            text-xs text-ivory/45
            sm:flex-row sm:flex-wrap
            sm:items-center
            sm:justify-between
          "
        >
          {/* Copyright */}
          <p className="font-sans">
            © {currentYear} Bleu Amoure. All rights reserved.
          </p>

          {/* Policies */}
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-4">
              {[
                { title: "Shipping", url: "/policies/shipping" },
                { title: "Privacy", url: "/policies/privacy" },
                { title: "Terms", url: "/policies/terms" },
                { title: "Refunds", url: "/policies/returns" },
              ].map((link) => (
                <li key={link.url}>
                  <LocalizedLink
                    href={link.url}
                    className="font-sans transition-colors hover:text-ivory"
                  >
                    {link.title}
                  </LocalizedLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Payment methods */}
          <div
            className="flex flex-wrap gap-2"
            aria-label="Accepted payment methods"
          >
            {["Visa", "Mastercard", "UPI", "PayPal"].map((method) => (
              <span
                key={method}
                className="
                  rounded border border-ivory/10
                  px-2 py-0.5
                  font-sans text-[0.625rem]
                  tracking-wide
                "
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
