import { Link } from "react-router-dom";
import { Hotel, Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Reveal } from "./Reveal";

const explore = [
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Special Offers", href: "/offers" },
  { label: "About Us", href: "/about" },
];

const guests = [
  { label: "Guest Portal", href: "/guest-portal" },
  { label: "Sign In", href: "/auth" },
  { label: "Contact", href: "/contact" },
];

export const Footer = () => {
  const { toast } = useToast();
  return (
    <footer id="contact" className="bg-ink text-ivory">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-16 md:py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <Reveal>
            <div className="eyebrow !text-champagne mb-4">Begin Your Stay</div>
            <h2 className="text-3xl md:text-4xl font-display font-medium text-ivory leading-tight">
              Your suite is waiting.
            </h2>
            <p className="text-ivory/60 font-light mt-3 max-w-md">
              Reserve directly for our best-rate guarantee and a welcome amenity on arrival.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/rooms">
              <Button variant="luxury" size="xl">Reserve Now <ArrowUpRight className="h-4 w-4" /></Button>
            </Link>
          </Reveal>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-5">
              <Hotel className="h-6 w-6 text-champagne" />
              <span className="text-lg font-display font-semibold tracking-[0.18em] text-ivory">
                GRAND<span className="text-champagne">HOTEL</span>
              </span>
            </div>
            <p className="text-ivory/55 text-sm leading-relaxed mb-6 max-w-xs">
              A timeless sanctuary of luxury, where every detail is composed for moments worth remembering.
            </p>
            <div className="flex gap-2">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="p-2.5 border border-white/15 text-ivory/70 hover:text-champagne hover:border-champagne/50 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h4 className="text-[11px] uppercase tracking-[0.3em] text-champagne mb-5">Explore</h4>
            <ul className="space-y-3 text-sm text-ivory/65">
              {explore.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="hover:text-champagne transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <h4 className="text-[11px] uppercase tracking-[0.3em] text-champagne mb-5">Guests</h4>
            <ul className="space-y-3 text-sm text-ivory/65 mb-8">
              {guests.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="hover:text-champagne transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
            <h4 className="text-[11px] uppercase tracking-[0.3em] text-champagne mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-ivory/65">
              <li className="flex gap-2.5"><MapPin className="h-4 w-4 text-champagne shrink-0 mt-0.5" />1 Grand Hotel Boulevard</li>
              <li className="flex gap-2.5"><Phone className="h-4 w-4 text-champagne shrink-0 mt-0.5" />+1 (555) 010-2025</li>
              <li className="flex gap-2.5"><Mail className="h-4 w-4 text-champagne shrink-0 mt-0.5" />stay@grandhotel.com</li>
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <h4 className="text-[11px] uppercase tracking-[0.3em] text-champagne mb-5">The Inner Circle</h4>
            <p className="text-sm text-ivory/55 mb-4 leading-relaxed">
              Seasonal stories, private previews, and member-only rates.
            </p>
            <form
              onSubmit={(e) => { e.preventDefault(); toast({ title: "Subscribed", description: "Welcome to the GRAND HOTEL inner circle." }); }}
              className="flex flex-col sm:flex-row gap-2"
            >
              <Input
                type="email"
                required
                placeholder="your@email.com"
                className="bg-white/5 border-white/15 text-ivory placeholder:text-ivory/40 focus-visible:ring-champagne/50"
              />
              <Button type="submit" variant="luxury" size="sm" className="shrink-0">Join</Button>
            </form>
          </Reveal>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-ivory/40">
          <div>© {new Date().getFullYear()} GRAND HOTEL. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-champagne transition-colors">Privacy</a>
            <a href="#" className="hover:text-champagne transition-colors">Terms</a>
            <a href="#" className="hover:text-champagne transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
