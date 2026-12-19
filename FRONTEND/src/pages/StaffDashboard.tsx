import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Hotel, LogOut, Users, BedDouble, CalendarCheck, ClipboardList, LayoutDashboard,
  PlaneLanding, PlaneTakeoff, UtensilsCrossed, Sparkles, MessageSquare, Check, X,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

type Tab = "overview" | "reservations" | "arrivals" | "departures" | "services" | "messages";

const tabs: { id: Tab; label: string; icon: any }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "reservations", label: "Reservations", icon: CalendarCheck },
  { id: "arrivals", label: "Today's Arrivals", icon: PlaneLanding },
  { id: "departures", label: "Today's Departures", icon: PlaneTakeoff },
  { id: "services", label: "Guest Services", icon: UtensilsCrossed },
  { id: "messages", label: "Messages", icon: MessageSquare },
];

const sameDay = (d: string) => new Date(d).toDateString() === new Date().toDateString();
const fmt = (d: string) => new Date(d).toLocaleDateString(undefined, { month: "short", day: "numeric" });

const StaffDashboard = () => {
  const { user, signOut, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [tab, setTab] = useState<Tab>("overview");
  const [rooms, setRooms] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [roomService, setRoomService] = useState<any[]>([]);
  const [amenities, setAmenities] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!loading && (!user || user.role === "guest")) navigate("/auth");
  }, [user, loading, navigate]);

  const load = async () => {
    setLoadingData(true);
    try {
      const [r, b, rs, am, msg] = await Promise.allSettled([
        api.getRooms(),
        api.getAllBookings(),
        api.getAllRoomServiceOrders(),
        api.getAllAmenityBookings(),
        api.getAllMessages(),
      ]);
      if (r.status === "fulfilled") setRooms(r.value);
      if (b.status === "fulfilled") setBookings(b.value);
      if (rs.status === "fulfilled") setRoomService(rs.value);
      if (am.status === "fulfilled") setAmenities(am.value);
      if (msg.status === "fulfilled") setMessages(msg.value);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => { if (user && user.role !== "guest") load(); }, [user]);

  const metrics = useMemo(() => {
    const today = new Date().toDateString();
    const arrivals = bookings.filter((b) => b.status === "approved" && new Date(b.checkIn).toDateString() === today);
    const departures = bookings.filter((b) => new Date(b.checkOut).toDateString() === today && b.status !== "cancelled");
    const inHouse = bookings.filter((b) => {
      const ci = new Date(b.checkIn), co = new Date(b.checkOut);
      return b.status === "approved" && ci <= new Date() && co >= new Date();
    });
    return {
      arrivals: arrivals.length,
      departures: departures.length,
      inHouse: inHouse.length,
      pending: bookings.filter((b) => b.status === "pending").length,
      availableRooms: rooms.filter((r) => r.available).length,
      occupiedRooms: rooms.length - rooms.filter((r) => r.available).length,
      totalBookings: bookings.length,
      openOrders: roomService.filter((o) => o.status === "pending").length,
    };
  }, [bookings, rooms, roomService]);

  const arrivals = useMemo(() => bookings.filter((b) => new Date(b.checkIn).toDateString() === new Date().toDateString() && b.status !== "cancelled"), [bookings]);
  const departures = useMemo(() => bookings.filter((b) => new Date(b.checkOut).toDateString() === new Date().toDateString() && b.status !== "cancelled"), [bookings]);

  const setStatus = async (id: string, status: "pending" | "approved" | "cancelled") => {
    try {
      await api.updateBookingStatus(id, status);
      setBookings((prev) => prev.map((b) => (b._id === id ? { ...b, status } : b)));
      toast({ title: "Updated", description: `Booking marked as ${status}.` });
    } catch (err: any) {
      toast({ title: "Update failed", description: err.message, variant: "destructive" });
    }
  };

  const handleSignOut = async () => { await signOut(); navigate("/"); };

  if (loading || !user || user.role === "guest") {
    return <div className="min-h-screen flex items-center justify-center text-[#858585] bg-ivory">Loading…</div>;
  }

  const cards = [
    { label: "Today's Arrivals", value: metrics.arrivals, icon: PlaneLanding },
    { label: "Today's Departures", value: metrics.departures, icon: PlaneTakeoff },
    { label: "In-House Guests", value: metrics.inHouse, icon: Users },
    { label: "Available Rooms", value: metrics.availableRooms, icon: BedDouble },
    { label: "Pending Requests", value: metrics.pending, icon: ClipboardList },
    { label: "Open Room Service", value: metrics.openOrders, icon: UtensilsCrossed },
  ];

  const BookingRow = ({ b, showActions = false }: { b: any; showActions?: boolean }) => (
    <div className="bg-white border border-black/5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="font-medium text-ink truncate">{b.room?.name || "Suite"} — {b.user?.name || "Guest"}</div>
        <div className="text-xs text-[#858585] mt-0.5">
          {fmt(b.checkIn)} → {fmt(b.checkOut)} · {b.guests} guest{b.guests > 1 ? "s" : ""} · {b.roomsCount || 1} room{(b.roomsCount || 1) > 1 ? "s" : ""}
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <span className={cn(
          "text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 border",
          b.status === "approved" && "bg-green-600/10 text-green-700 border-green-600/20",
          b.status === "cancelled" && "bg-red-600/10 text-red-600 border-red-600/20",
          b.status === "pending" && "bg-champagne/10 text-hotel-gold-deep border-champagne/30",
        )}>{b.status}</span>
        <span className="font-display text-ink">${b.totalPrice}</span>
        {showActions && b.status === "pending" && (
          <div className="flex gap-1.5">
            <Button size="sm" variant="luxury" className="h-8 px-3" onClick={() => setStatus(b._id, "approved")}><Check className="h-3.5 w-3.5" /></Button>
            <Button size="sm" variant="elegant" className="h-8 px-3" onClick={() => setStatus(b._id, "cancelled")}><X className="h-3.5 w-3.5" /></Button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <header className="border-b border-black/5 bg-white/90 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
            <Hotel className="h-6 w-6 text-champagne" />
            <span className="text-base font-display font-semibold tracking-[0.15em]">STAFF <span className="text-champagne">DESK</span></span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-[#858585] hidden sm:inline">{user.email}</span>
            <Button variant="elegant" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2 text-hotel-gold-deep" /> Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-medium">Good {new Date().getHours() < 12 ? "morning" : new Date().getHours() < 18 ? "afternoon" : "evening"}, {user.name?.split(" ")[0] || "there"}</h1>
          <p className="text-[#858585] text-sm mt-1">{new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })} · Hotel operations overview</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 overflow-x-auto scrollbar-hide border-b border-black/10">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-3 text-sm whitespace-nowrap border-b-2 -mb-px transition-colors",
                tab === t.id ? "border-champagne text-ink font-medium" : "border-transparent text-[#858585] hover:text-ink"
              )}
            >
              <t.icon className="h-4 w-4" /> {t.label}
              {t.id === "reservations" && metrics.pending > 0 && (
                <span className="text-[10px] bg-champagne text-ink px-1.5 py-0.5 font-semibold">{metrics.pending}</span>
              )}
            </button>
          ))}
        </div>

        {loadingData ? (
          <div className="py-20 text-center text-[#858585]">Loading operations data…</div>
        ) : (
          <>
            {tab === "overview" && (
              <div className="space-y-10">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {cards.map((c) => (
                    <div key={c.label} className="bg-white border border-black/5 p-5">
                      <c.icon className="h-5 w-5 text-champagne mb-3" />
                      <div className="text-3xl font-display font-medium">{c.value}</div>
                      <div className="text-xs uppercase tracking-[0.15em] text-[#858585] mt-1">{c.label}</div>
                    </div>
                  ))}
                </div>
                <div>
                  <h2 className="text-lg font-display font-medium mb-4">Pending Approvals</h2>
                  <div className="space-y-3">
                    {bookings.filter((b) => b.status === "pending").slice(0, 5).map((b) => <BookingRow key={b._id} b={b} showActions />)}
                    {bookings.filter((b) => b.status === "pending").length === 0 && (
                      <p className="text-sm text-[#858585]">No pending reservations — all clear.</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {tab === "reservations" && (
              <div className="space-y-3">
                {bookings.length === 0 && <p className="text-sm text-[#858585]">No bookings yet.</p>}
                {bookings.map((b) => <BookingRow key={b._id} b={b} showActions />)}
              </div>
            )}

            {(tab === "arrivals" || tab === "departures") && (
              <div className="space-y-3">
                {(tab === "arrivals" ? arrivals : departures).length === 0 && (
                  <p className="text-sm text-[#858585]">Nothing scheduled for today.</p>
                )}
                {(tab === "arrivals" ? arrivals : departures).map((b) => <BookingRow key={b._id} b={b} />)}
              </div>
            )}

            {tab === "services" && (
              <div className="space-y-10">
                <div>
                  <h2 className="text-lg font-display font-medium mb-4 flex items-center gap-2"><UtensilsCrossed className="h-4 w-4 text-champagne" /> Room Service Orders</h2>
                  <div className="space-y-3">
                    {roomService.length === 0 && <p className="text-sm text-[#858585]">No orders placed.</p>}
                    {roomService.slice(0, 10).map((o) => (
                      <div key={o._id} className="bg-white border border-black/5 p-4 flex justify-between items-center gap-3">
                        <div>
                          <div className="text-sm font-medium text-ink">{o.user?.name || "Guest"}</div>
                          <div className="text-xs text-[#858585] mt-0.5">{o.items.map((i: any) => `${i.name} ×${i.quantity}`).join(", ")}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-ink">${o.totalPrice}</div>
                          <span className={cn("text-[10px] font-semibold uppercase tracking-wider", o.status === "delivered" ? "text-green-600" : "text-hotel-gold-deep")}>{o.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h2 className="text-lg font-display font-medium mb-4 flex items-center gap-2"><Sparkles className="h-4 w-4 text-champagne" /> Amenity Reservations</h2>
                  <div className="space-y-3">
                    {amenities.length === 0 && <p className="text-sm text-[#858585]">No amenity bookings.</p>}
                    {amenities.slice(0, 10).map((a) => (
                      <div key={a._id} className="bg-white border border-black/5 p-4 flex justify-between items-center gap-3">
                        <div>
                          <div className="text-sm font-medium text-ink">{a.amenityName} — {a.user?.name || "Guest"}</div>
                          <div className="text-xs text-[#858585] mt-0.5">{new Date(a.bookingDate).toLocaleDateString()} · {a.timeSlot} · {a.guests} guest{a.guests > 1 ? "s" : ""}</div>
                        </div>
                        <div className="font-medium text-ink">{a.price > 0 ? `$${a.price}` : "Free"}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === "messages" && (
              <div className="space-y-3">
                {messages.length === 0 && <p className="text-sm text-[#858585]">No concierge messages.</p>}
                {messages.slice(-30).reverse().map((m) => (
                  <div key={m._id} className="bg-white border border-black/5 p-4">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-ink">{m.user?.name || "Guest"} <span className="text-[#858585] font-normal">· {m.sender === "guest" ? "Guest" : "Concierge"}</span></span>
                      <span className="text-[10px] text-[#858585]">{new Date(m.createdAt).toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-ink/80">{m.text}</p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default StaffDashboard;
