import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Hotel, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Offers", href: "/offers" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const onDarkHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-ivory/90 backdrop-blur-xl border-b border-black/5 py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <Hotel className={cn("h-6 w-6 transition-colors", onDarkHero ? "text-champagne" : "text-ink")} />
          <span className={cn(
            "text-lg font-display font-semibold tracking-[0.18em] transition-colors",
            onDarkHero ? "text-ivory" : "text-ink"
          )}>
            GRAND<span className="text-champagne">HOTEL</span>
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-0.5">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.label}
                to={l.href}
                className={cn(
                  "relative px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors group",
                  onDarkHero ? "text-ivory/85 hover:text-ivory" : "text-ink/70 hover:text-ink",
                  active && (onDarkHero ? "text-ivory" : "text-ink")
                )}
              >
                {l.label}
                <span className={cn(
                  "absolute left-3.5 right-3.5 bottom-1 h-px bg-champagne scale-x-0 group-hover:scale-x-100 transition-transform origin-left",
                  active && "scale-x-100"
                )} />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant={onDarkHero ? "glass" : "elegant"}
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => navigate("/auth")}
          >
            Sign In
          </Button>
          <Button
            variant="luxury"
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => navigate("/rooms")}
          >
            Reserve
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={cn("lg:hidden", onDarkHero && "text-ivory hover:bg-white/10 hover:text-ivory")}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-ivory/97 backdrop-blur-xl border-t border-black/5"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col">
              {links.map((l) => (
                <Link
                  key={l.label}
                  to={l.href}
                  className="px-4 py-3.5 text-sm font-medium text-ink/80 hover:text-ink border-b border-black/5 last:border-0"
                >
                  {l.label}
                </Link>
              ))}
              <div className="flex gap-3 pt-4">
                <Button variant="elegant" className="flex-1" onClick={() => navigate("/auth")}>Sign In</Button>
                <Button variant="luxury" className="flex-1" onClick={() => navigate("/rooms")}>Reserve</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
