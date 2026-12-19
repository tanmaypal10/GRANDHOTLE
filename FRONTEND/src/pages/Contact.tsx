import { useState } from "react";
import { PublicLayout } from "@/components/PublicLayout";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const details = [
  { icon: MapPin, title: "Address", lines: ["1 Grand Hotel Boulevard", "Monaco-Ville 98000"] },
  { icon: Phone, title: "Reservations", lines: ["+1 (555) 010-2025", "+1 (555) 010-2026 (concierge)"] },
  { icon: Mail, title: "Email", lines: ["stay@grandhotel.com", "events@grandhotel.com"] },
  { icon: Clock, title: "Front Desk", lines: ["Open 24 hours", "Check-in 3 PM · Check-out 11 AM"] },
];

const ContactPage = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:stay@grandhotel.com?subject=${encodeURIComponent("[Grand Hotel] " + form.subject)}&body=${body}`;
    toast({ title: "Opening your email client", description: "Your message will be sent to our concierge team." });
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const inputCls =
    "w-full bg-white border border-black/10 px-4 py-3.5 text-sm text-ink placeholder:text-[#b5b0a6] focus:outline-none focus:border-champagne transition-colors";

  return (
    <PublicLayout>
      <Seo title="Contact" description="Reach the GRAND HOTEL concierge — reservations, events, and guest services." />
      <PageHero
        eyebrow="Concierge"
        title="Contact Us"
        subtitle="Whether a question or a reservation, our concierge replies within the hour — day or night."
      />

      <section className="py-20 md:py-28 bg-ivory">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <SectionHeading align="left" eyebrow="Reach Us" title="We Are At Your Service" />
              {details.map((d, i) => (
                <Reveal key={d.title} delay={i * 0.06}>
                  <div className="flex gap-4 bg-white border border-black/5 p-5">
                    <d.icon className="h-5 w-5 text-champagne shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.25em] text-[#858585] mb-1.5">{d.title}</div>
                      {d.lines.map((l) => <div key={l} className="text-sm text-ink/85">{l}</div>)}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1} className="lg:col-span-3">
              <form onSubmit={submit} className="bg-white border border-black/5 p-8 md:p-10 space-y-5">
                <h2 className="text-2xl font-display font-medium text-ink mb-2">Send a Message</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Name *</span>
                    <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className={inputCls + " mt-2"} />
                  </label>
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Email *</span>
                    <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className={inputCls + " mt-2"} />
                  </label>
                </div>
                <label className="block">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Subject</span>
                  <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Reservation, event, feedback…" className={inputCls + " mt-2"} />
                </label>
                <label className="block">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Message *</span>
                  <textarea required rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How may we assist you?" className={inputCls + " mt-2 resize-none"} />
                </label>
                <Button type="submit" variant="luxury" className="w-full sm:w-auto">
                  <Send className="h-4 w-4" /> Send to Concierge
                </Button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default ContactPage;
