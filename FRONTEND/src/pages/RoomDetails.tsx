import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, useSearchParams, Link } from "react-router-dom";
import { PublicLayout } from "@/components/PublicLayout";
import { Seo } from "@/components/Seo";
import { Reveal } from "@/components/Reveal";
import { RoomCard, Room } from "@/components/RoomCard";
import { api } from "@/lib/api";
import { Star, Users, BedDouble, Maximize, Check, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const specs = [
  { icon: Maximize, label: "Size", value: "45 m²" },
  { icon: Users, label: "Occupancy", value: "Up to 4 Guests" },
  { icon: BedDouble, label: "Bed", value: "King · 200 × 200 cm" },
  { icon: Star, label: "View", value: "Panoramic" },
];

const RoomDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [room, setRoom] = useState<Room | null>(null);
  const [allRooms, setAllRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [guests, setGuests] = useState(Number(searchParams.get("guests")) || 2);
  const [roomsCount, setRoomsCount] = useState(Number(searchParams.get("rooms")) || 1);

  useEffect(() => {
    if (!id) return;
    Promise.all([api.getRoom(id), api.getRooms()])
      .then(([r, all]: any) => {
        setRoom(r);
        setAllRooms(all.filter((x: any) => x._id !== id));
      })
      .catch((err) => console.error("Error loading room:", err))
      .finally(() => setLoading(false));
  }, [id]);

  const similar = useMemo(() => allRooms.slice(0, 3), [allRooms]);
  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const d = Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000);
    return d > 0 ? d : 0;
  }, [checkIn, checkOut]);

  const inputCls =
    "w-full bg-white border border-black/10 px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-champagne [color-scheme:light]";

  const startBooking = () => {
    const p = new URLSearchParams();
    if (checkIn) p.set("checkIn", checkIn);
    if (checkOut) p.set("checkOut", checkOut);
    p.set("guests", String(guests));
    p.set("rooms", String(roomsCount));
    navigate(`/booking/${id}?${p.toString()}`);
  };

  if (loading) {
    return (
      <PublicLayout>
        <div className="pt-40 pb-24 min-h-[60vh] flex items-center justify-center text-[#858585]">Loading suite…</div>
      </PublicLayout>
    );
  }

  if (!room) {
    return (
      <PublicLayout>
        <div className="pt-40 pb-24 min-h-[60vh] flex flex-col items-center justify-center gap-4">
          <p className="text-[#858585]">This suite could not be found.</p>
          <Link to="/rooms" className="text-sm font-medium text-ink border-b border-champagne/70 pb-0.5">Back to Rooms</Link>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <Seo title={room.name} description={room.desc} />

      {/* Hero image */}
      <section className="relative h-[60vh] md:h-[70vh] bg-ink overflow-hidden">
        <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/30" />
        <div className="absolute bottom-0 inset-x-0">
          <div className="container mx-auto px-4 pb-10">
            <Link to="/rooms" className="inline-flex items-center gap-1.5 text-ivory/70 hover:text-champagne text-sm mb-4 transition-colors">
              <ArrowLeft className="h-4 w-4" /> All Suites
            </Link>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="eyebrow !text-champagne mb-3">{room.category || "Suite"}</div>
                <h1 className="text-4xl md:text-6xl font-display font-medium text-ivory">{room.name}</h1>
              </div>
              <div className="text-ivory">
                <span className="font-display text-4xl">${room.price}</span>
                <span className="text-ivory/60 text-sm ml-2">/ night</span>
                {room.rating !== undefined && (
                  <span className="ml-4 inline-flex items-center gap-1 text-champagne text-sm">
                    <Star className="h-4 w-4 fill-champagne" /> {room.rating?.toFixed(1)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-ivory">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2">
              <Reveal>
                <h2 className="text-2xl font-display font-medium text-ink mb-4">The Residence</h2>
                <p className="text-[#555] font-light leading-relaxed text-lg">{room.desc}</p>
              </Reveal>

              <Reveal delay={0.05} className="mt-12">
                <h2 className="text-2xl font-display font-medium text-ink mb-6">Amenities & Features</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(room.amenities || []).map((a) => (
                    <div key={a} className="flex items-center gap-3 bg-white border border-black/5 px-4 py-3">
                      <Check className="h-4 w-4 text-champagne shrink-0" />
                      <span className="text-sm text-ink/80">{a}</span>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.1} className="mt-12">
                <h2 className="text-2xl font-display font-medium text-ink mb-6">Specifications</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {specs.map((s) => (
                    <div key={s.label} className="bg-white border border-black/5 p-5 text-center">
                      <s.icon className="h-5 w-5 text-champagne mx-auto mb-3" />
                      <div className="text-[10px] uppercase tracking-[0.2em] text-[#858585] mb-1">{s.label}</div>
                      <div className="text-sm font-medium text-ink">{s.value}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Booking card */}
            <Reveal delay={0.1}>
              <div className="bg-white border border-black/5 p-7 lg:sticky lg:top-28">
                <div className="flex items-baseline justify-between mb-6 pb-5 border-b border-black/5">
                  <span className="text-sm text-[#858585]">From</span>
                  <span className="font-display text-3xl text-ink">${room.price}<span className="text-sm text-[#858585] font-sans"> /night</span></span>
                </div>

                <div className="space-y-4">
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Check-in</span>
                    <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={inputCls + " mt-1.5"} />
                  </label>
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Check-out</span>
                    <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className={inputCls + " mt-1.5"} />
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="block">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Guests</span>
                      <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={inputCls + " mt-1.5"}>
                        {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Rooms</span>
                      <select value={roomsCount} onChange={(e) => setRoomsCount(Number(e.target.value))} className={inputCls + " mt-1.5"}>
                        {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </label>
                  </div>
                </div>

                {nights > 0 && (
                  <div className="mt-5 space-y-1.5 text-sm border-t border-black/5 pt-4">
                    <div className="flex justify-between text-[#555]"><span>{nights} night{nights > 1 ? "s" : ""} × ${room.price} × {roomsCount} room{roomsCount > 1 ? "s" : ""}</span></div>
                    <div className="flex justify-between font-semibold text-ink pt-1">
                      <span>Total</span><span>${nights * room.price * roomsCount}</span>
                    </div>
                  </div>
                )}

                <Button variant="luxury" className="w-full mt-6 h-12" onClick={startBooking} disabled={!room.available}>
                  {room.available ? "Book Now" : "Currently Unavailable"}
                </Button>
                <p className="text-[11px] text-[#858585] text-center mt-3 tracking-wide">
                  Free cancellation up to 48h before check-in
                </p>
              </div>
            </Reveal>
          </div>

          {/* Similar rooms */}
          {similar.length > 0 && (
            <div className="mt-24">
              <Reveal>
                <h2 className="text-3xl font-display font-medium text-ink mb-10">You May Also Prefer</h2>
              </Reveal>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {similar.map((r, i) => <RoomCard key={r._id} room={r} index={i} />)}
              </div>
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
};

export default RoomDetails;
