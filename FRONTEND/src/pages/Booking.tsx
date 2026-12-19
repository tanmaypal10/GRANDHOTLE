import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, useSearchParams, Link } from "react-router-dom";
import { PublicLayout } from "@/components/PublicLayout";
import { Seo } from "@/components/Seo";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays, Users, BedDouble, User as UserIcon, ClipboardCheck, CheckCircle2,
  ArrowLeft, ArrowRight, Lock, Hotel,
} from "lucide-react";
import { Room } from "@/components/RoomCard";

const steps = [
  { n: 1, label: "Dates", icon: CalendarDays },
  { n: 2, label: "Guests", icon: Users },
  { n: 3, label: "Room", icon: BedDouble },
  { n: 4, label: "Details", icon: UserIcon },
  { n: 5, label: "Review", icon: ClipboardCheck },
  { n: 6, label: "Confirmed", icon: CheckCircle2 },
];

const Booking = () => {
  const { roomId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();

  const [room, setRoom] = useState<Room | null>(null);
  const [loadingRoom, setLoadingRoom] = useState(true);
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [guests, setGuests] = useState(Number(searchParams.get("guests")) || 2);
  const [roomsCount, setRoomsCount] = useState(Number(searchParams.get("rooms")) || 1);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [requests, setRequests] = useState("");

  useEffect(() => {
    if (!roomId) return;
    api.getRoom(roomId)
      .then(setRoom)
      .catch(() => toast({ title: "Room unavailable", description: "We couldn't load this suite.", variant: "destructive" }))
      .finally(() => setLoadingRoom(false));
  }, [roomId]);

  useEffect(() => {
    if (user) {
      setGuestName((p) => p || user.name || "");
      setGuestEmail((p) => p || user.email || "");
    }
  }, [user]);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const d = Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000);
    return d > 0 ? d : 0;
  }, [checkIn, checkOut]);

  const subtotal = room ? nights * room.price * roomsCount : 0;
  const taxes = Math.round(subtotal * 0.1 * 100) / 100;
  const total = subtotal + taxes;

  const canNext = () => {
    if (step === 1) return !!checkIn && !!checkOut && nights > 0;
    if (step === 2) return guests >= 1 && roomsCount >= 1;
    if (step === 4) return guestName.trim() && /\S+@\S+\.\S+/.test(guestEmail);
    return true;
  };

  const go = (dir: number) => {
    setDirection(dir);
    setStep((s) => Math.min(6, Math.max(1, s + dir)));
  };

  const submit = async () => {
    if (!room || !roomId) return;
    setSubmitting(true);
    try {
      const booking = await api.createBooking({
        roomId,
        checkIn,
        checkOut,
        guests,
        roomsCount,
      });
      setBookingRef(booking?._id?.slice(-6).toUpperCase() || "GH-0000");
      setDirection(1);
      setStep(6);
    } catch (err: any) {
      toast({ title: "Booking failed", description: err.message || "Please try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full bg-white border border-black/10 px-4 py-3.5 text-sm text-ink placeholder:text-[#b5b0a6] focus:outline-none focus:border-champagne transition-colors";

  if (loadingRoom || authLoading) {
    return <PublicLayout><div className="pt-40 pb-24 min-h-[60vh] flex items-center justify-center text-[#858585]">Preparing your reservation…</div></PublicLayout>;
  }

  if (!room) {
    return (
      <PublicLayout>
        <div className="pt-40 pb-24 min-h-[60vh] flex flex-col items-center gap-4">
          <p className="text-[#858585]">We couldn't find that suite.</p>
          <Link to="/rooms" className="text-sm font-medium text-ink border-b border-champagne/70 pb-0.5">Browse Rooms</Link>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <Seo title={`Book ${room.name}`} description={`Complete your reservation at GRAND HOTEL — ${room.name}.`} />

      <section className="pt-32 pb-20 md:pt-36 bg-ivory min-h-[80vh]">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="mb-10">
            <Link to={`/rooms/${room._id}`} className="inline-flex items-center gap-1.5 text-sm text-[#858585] hover:text-ink mb-4 transition-colors">
              <ArrowLeft className="h-4 w-4" /> {room.name}
            </Link>
            <h1 className="text-4xl md:text-5xl font-display font-medium text-ink">Reserve Your Stay</h1>
            <p className="text-[#858585] font-light mt-2">Six simple steps to your suite.</p>
          </div>

          {/* Stepper */}
          <div className="flex items-center mb-12 overflow-x-auto scrollbar-hide">
            {steps.map((s, i) => (
              <div key={s.n} className="flex items-center flex-1 min-w-max last:flex-none">
                <button
                  onClick={() => s.n < step && setStep(s.n)}
                  disabled={s.n >= step}
                  className={`flex items-center gap-2.5 transition-opacity ${s.n > step ? "opacity-40 cursor-default" : "cursor-pointer"}`}
                >
                  <span className={`w-9 h-9 flex items-center justify-center border text-xs font-medium transition-colors ${
                    step === s.n ? "bg-ink text-ivory border-ink" : step > s.n ? "bg-champagne/20 text-ink border-champagne/50" : "border-black/15 text-[#858585]"
                  }`}>
                    {step > s.n ? <CheckCircle2 className="h-4 w-4" /> : s.n}
                  </span>
                  <span className={`text-xs tracking-[0.15em] uppercase hidden sm:block ${step === s.n ? "text-ink font-semibold" : "text-[#858585]"}`}>
                    {s.label}
                  </span>
                </button>
                {i < steps.length - 1 && <div className={`flex-1 h-px mx-4 min-w-[16px] ${step > s.n ? "bg-champagne/60" : "bg-black/10"}`} />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              initial={{ opacity: 0, x: direction * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -30 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="bg-white border border-black/5 p-7 md:p-10"
            >
              {/* STEP 1 — Dates */}
              {step === 1 && (
                <div>
                  <h2 className="text-2xl font-display font-medium text-ink mb-2">When are you arriving?</h2>
                  <p className="text-sm text-[#858585] mb-8">Check-in from 3:00 PM · Check-out by 11:00 AM.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="block">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Check-in Date</span>
                      <input type="date" value={checkIn} min={new Date().toISOString().split("T")[0]} onChange={(e) => setCheckIn(e.target.value)} className={inputCls + " mt-2"} />
                    </label>
                    <label className="block">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Check-out Date</span>
                      <input type="date" value={checkOut} min={checkIn || new Date().toISOString().split("T")[0]} onChange={(e) => setCheckOut(e.target.value)} className={inputCls + " mt-2"} />
                    </label>
                  </div>
                  {checkIn && checkOut && nights <= 0 && (
                    <p className="text-sm text-red-600 mt-4">Check-out must be after check-in.</p>
                  )}
                </div>
              )}

              {/* STEP 2 — Guests */}
              {step === 2 && (
                <div>
                  <h2 className="text-2xl font-display font-medium text-ink mb-2">Who's joining you?</h2>
                  <p className="text-sm text-[#858585] mb-8">This suite accommodates up to {guests >= 4 ? "6" : "4"} guests comfortably.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="block">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Guests per room</span>
                      <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={inputCls + " mt-2"}>
                        {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>)}
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Number of rooms</span>
                      <select value={roomsCount} onChange={(e) => setRoomsCount(Number(e.target.value))} className={inputCls + " mt-2"}>
                        {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Room" : "Rooms"}</option>)}
                      </select>
                    </label>
                  </div>
                </div>
              )}

              {/* STEP 3 — Room */}
              {step === 3 && (
                <div>
                  <h2 className="text-2xl font-display font-medium text-ink mb-8">Confirm your suite</h2>
                  <div className="flex flex-col sm:flex-row gap-6 items-start">
                    <img src={room.image} alt={room.name} className="w-full sm:w-56 aspect-[4/3] object-cover bg-sand" />
                    <div className="flex-1">
                      <h3 className="text-2xl font-display font-medium text-ink">{room.name}</h3>
                      <p className="text-sm text-[#858585] font-light mt-2 leading-relaxed">{room.desc}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {(room.amenities || []).slice(0, 6).map((a) => (
                          <span key={a} className="text-[11px] px-2.5 py-1 bg-sand text-[#555]">{a}</span>
                        ))}
                      </div>
                      <div className="mt-5 text-lg font-display text-ink">${room.price} <span className="text-sm text-[#858585] font-sans">per night</span></div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4 — Guest details */}
              {step === 4 && (
                <div>
                  <h2 className="text-2xl font-display font-medium text-ink mb-2">Guest Information</h2>
                  <p className="text-sm text-[#858585] mb-8">We'll use this for your confirmation and check-in.</p>
                  {!user && (
                    <div className="mb-6 flex items-center gap-3 bg-sand/70 border border-champagne/40 p-4">
                      <Lock className="h-4 w-4 text-champagne-deep shrink-0" />
                      <p className="text-sm text-ink/80">
                        You'll be asked to sign in to complete the booking.{' '}
                        <Link to="/auth" className="font-medium underline underline-offset-4">Sign in now</Link>
                      </p>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="block">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Full Name *</span>
                      <input value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="Jane Doe" className={inputCls + " mt-2"} />
                    </label>
                    <label className="block">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Email *</span>
                      <input type="email" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} placeholder="jane@example.com" className={inputCls + " mt-2"} />
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Phone (optional)</span>
                      <input value={guestPhone} onChange={(e) => setGuestPhone(e.target.value)} placeholder="+1 555 000 0000" className={inputCls + " mt-2"} />
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Special Requests (optional)</span>
                      <textarea value={requests} onChange={(e) => setRequests(e.target.value)} rows={3} placeholder="High floor, early check-in, anniversary…" className={inputCls + " mt-2 resize-none"} />
                    </label>
                  </div>
                </div>
              )}

              {/* STEP 5 — Review */}
              {step === 5 && (
                <div>
                  <h2 className="text-2xl font-display font-medium text-ink mb-8">Review Your Reservation</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="space-y-5 text-sm">
                      <div className="flex gap-4">
                        <img src={room.image} alt={room.name} className="w-24 aspect-[4/3] object-cover bg-sand" />
                        <div>
                          <div className="font-display text-lg text-ink">{room.name}</div>
                          <div className="text-[#858585]">{roomsCount} room{roomsCount > 1 ? "s" : ""} · {guests} guest{guests > 1 ? "s" : ""}</div>
                        </div>
                      </div>
                      <div className="space-y-2 text-[#555]">
                        <div className="flex justify-between"><span>Check-in</span><span className="text-ink">{checkIn}</span></div>
                        <div className="flex justify-between"><span>Check-out</span><span className="text-ink">{checkOut}</span></div>
                        <div className="flex justify-between"><span>Nights</span><span className="text-ink">{nights}</span></div>
                      </div>
                      <div className="pt-4 border-t border-black/5 space-y-2 text-sm">
                        <div className="flex justify-between text-[#555]"><span>Guest</span><span className="text-ink">{guestName}</span></div>
                        <div className="flex justify-between text-[#555]"><span>Email</span><span className="text-ink">{guestEmail}</span></div>
                      </div>
                    </div>
                    <div className="bg-sand/60 border border-black/5 p-6 h-fit">
                      <h3 className="text-[11px] uppercase tracking-[0.25em] text-[#858585] mb-4">Price Breakdown</h3>
                      <div className="space-y-2.5 text-sm">
                        <div className="flex justify-between text-[#555]">
                          <span>${room.price} × {nights} night{nights !== 1 ? "s" : ""} × {roomsCount} room{roomsCount > 1 ? "s" : ""}</span>
                          <span>${subtotal}</span>
                        </div>
                        <div className="flex justify-between text-[#555]"><span>Taxes & fees (10%)</span><span>${taxes.toFixed(2)}</span></div>
                        <div className="flex justify-between font-display text-xl text-ink pt-3 border-t border-black/10">
                          <span>Total</span><span>${total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 6 — Confirmation */}
              {step === 6 && (
                <div className="text-center py-6">
                  <CheckCircle2 className="h-16 w-16 text-champagne mx-auto mb-6" />
                  <h2 className="text-3xl font-display font-medium text-ink mb-3">Reservation Confirmed</h2>
                  <p className="text-[#858585] font-light max-w-md mx-auto mb-2">
                    Thank you, {guestName.split(" ")[0] || "valued guest"}. Your {room.name} is held for {nights} night{nights !== 1 ? "s" : ""}.
                  </p>
                  <p className="text-sm text-[#858585] mb-8">
                    Confirmation ref <span className="font-semibold text-ink tracking-widest">GH-{bookingRef}</span> · A confirmation email is on its way.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link to="/guest-portal"><Button variant="luxury">Go to Guest Portal</Button></Link>
                    <Link to="/"><Button variant="elegant">Back to Home</Button></Link>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Footer nav */}
          {step < 6 && (
            <div className="flex items-center justify-between mt-8">
              <Button variant="ghost" onClick={() => go(-1)} disabled={step === 1} className="text-[#555]">
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
              {step < 5 ? (
                <Button variant="luxury" onClick={() => go(1)} disabled={!canNext()}>
                  Continue <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  variant="luxury"
                  onClick={() => (!user ? navigate("/auth") : submit())}
                  disabled={submitting || !canNext()}
                >
                  {submitting ? "Confirming…" : !user ? "Sign In to Confirm" : "Confirm Reservation"}
                </Button>
              )}
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
};

export default Booking;
