import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, Users, BedDouble, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const BookingBar = () => {
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);

  const search = () => {
    const params = new URLSearchParams();
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    params.set("guests", String(guests));
    params.set("rooms", String(rooms));
    navigate(`/rooms?${params.toString()}`);
  };

  const field =
    "w-full bg-white/10 border border-white/20 backdrop-blur-md px-4 py-3 text-sm text-ivory placeholder-ivory/50 focus:outline-none focus:border-champagne/70 focus:bg-white/15 transition-colors [color-scheme:dark]";

  return (
    <div className="bg-ink/55 backdrop-blur-2xl border border-white/15 shadow-[var(--shadow-luxury)]">
      <div className="px-6 pt-5 pb-2 flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-[0.3em] text-champagne font-medium">Reserve Your Stay</span>
        <span className="hidden sm:block text-[11px] text-ivory/50 tracking-wide">Best rate guaranteed</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-white/10">
        <label className="bg-ink/70 p-4 flex flex-col gap-1.5">
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/60">
            <CalendarDays className="h-3 w-3 text-champagne" /> Check-in
          </span>
          <input type="date" value={checkIn} min={today} onChange={(e) => setCheckIn(e.target.value)} className={field} />
        </label>
        <label className="bg-ink/70 p-4 flex flex-col gap-1.5">
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/60">
            <CalendarDays className="h-3 w-3 text-champagne" /> Check-out
          </span>
          <input type="date" value={checkOut} min={checkIn || today} onChange={(e) => setCheckOut(e.target.value)} className={field} />
        </label>
        <label className="bg-ink/70 p-4 flex flex-col gap-1.5">
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/60">
            <Users className="h-3 w-3 text-champagne" /> Guests
          </span>
          <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={field}>
            {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>)}
          </select>
        </label>
        <label className="bg-ink/70 p-4 flex flex-col gap-1.5 hidden md:flex">
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/60">
            <BedDouble className="h-3 w-3 text-champagne" /> Rooms
          </span>
          <select value={rooms} onChange={(e) => setRooms(Number(e.target.value))} className={field}>
            {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Room" : "Rooms"}</option>)}
          </select>
        </label>
        <div className="bg-ink/70 p-4 flex items-stretch">
          <Button variant="luxury" className="w-full h-full min-h-[46px] text-sm" onClick={search}>
            Search <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
