import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Hotel, LogOut, BedDouble, Utensils, Dumbbell, MapPin, CreditCard, MessageSquare, Calendar, X, Plus, Minus, ShoppingCart, Send, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const GuestPortal = () => {
  const { user, signOut, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [bookings, setBookings] = useState<any[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [showBookingsModal, setShowBookingsModal] = useState(false);

  // --- Feature States ---
  // Room Service
  const [showRoomServiceModal, setShowRoomServiceModal] = useState(false);
  const [roomServiceOrders, setRoomServiceOrders] = useState<any[]>([]);
  const [loadingRoomService, setLoadingRoomService] = useState(false);
  const [roomServiceTab, setRoomServiceTab] = useState<"menu" | "orders">("menu");
  const [cart, setCart] = useState<{ [key: string]: number }>({});

  // Amenities
  const [showAmenitiesModal, setShowAmenitiesModal] = useState(false);
  const [amenityBookings, setAmenityBookings] = useState<any[]>([]);
  const [loadingAmenities, setLoadingAmenities] = useState(false);
  const [selectedAmenityIndex, setSelectedAmenityIndex] = useState(0);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTimeSlot, setBookingTimeSlot] = useState("10:00 AM");
  const [bookingGuests, setBookingGuests] = useState(1);

  // Local Guide
  const [showGuideModal, setShowGuideModal] = useState(false);

  // Billing
  const [showBillingModal, setShowBillingModal] = useState(false);
  const [invoice, setInvoice] = useState<any>(null);
  const [loadingInvoice, setLoadingInvoice] = useState(false);

  // Concierge Chat
  const [showChatModal, setShowChatModal] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sendingMessage, setSendingMessage] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  // --- Static Data ---
  const roomServiceMenu = [
    { name: "Grand Wagyu Beef Burger", price: 34, desc: "Aged Wagyu beef, truffle aioli, brioche bun, house fries." },
    { name: "Atlantic Salmon Fillet", price: 42, desc: "Pan-seared salmon, wild asparagus, lemon butter reduction." },
    { name: "Truffle & Parmesan Fries", price: 18, desc: "Crisp fries tossed in white truffle oil and fresh parmesan." },
    { name: "Imperial Club Sandwich", price: 26, desc: "Roasted turkey, smoked bacon, heirloom tomato, avocado." },
    { name: "Cabernet Sauvignon Wine", price: 95, desc: "A premium bold red wine from Napa Valley (Full Bottle)." },
    { name: "Molten Chocolate Lava Cake", price: 16, desc: "Warm chocolate cake, liquid center, Madagascar vanilla gelato." }
  ];

  const amenitiesList = [
    { name: "Imperial Spa Treatment", price: 150, desc: "Rejuvenating 60-min deep tissue massage & hot stones." },
    { name: "Summit Fitness Personal Training", price: 0, desc: "Access to private trainers and state-of-the-art gym." },
    { name: "Cabana Pool Lounge Rental", price: 75, desc: "All-day private luxury cabana with refreshments." },
    { name: "Clay Tennis Court Booking", price: 40, desc: "1-hour private court access with professional gear." }
  ];

  const guideItems = [
    { name: "Palace Dining Room", category: "Fine Dining", dist: "0.2 miles", rating: 4.9, desc: "Michelin-starred French haute cuisine in an opulent historic setting." },
    { name: "Grand Harbor Cruises", category: "Sightseeing", dist: "1.5 miles", rating: 4.8, desc: "Luxury private yacht cruises offering skyline views and champagne dinner." },
    { name: "Metropolitan Museum of Art", category: "Culture", dist: "2.1 miles", rating: 4.7, desc: "World-famous museum housing masterworks from across human history." },
    { name: "Royal Botanical Gardens", category: "Nature & Leisure", dist: "0.8 miles", rating: 4.8, desc: "Stunning historic glass greenhouses, rare orchids, and serene walking paths." }
  ];

  // --- Effects ---
  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      const fetchBookings = async () => {
        try {
          const list = await api.getMyBookings();
          setBookings(list);
        } catch (err) {
          console.error("Failed to load user bookings:", err);
        } finally {
          setLoadingBookings(false);
        }
      };
      fetchBookings();
    }
  }, [user]);

  // Load chat messages when modal opens
  useEffect(() => {
    if (user && showChatModal) {
      const fetchMessages = async () => {
        setLoadingMessages(true);
        try {
          const list = await api.getMessages();
          setMessages(list);
        } catch (err) {
          console.error("Failed to load chat history:", err);
        } finally {
          setLoadingMessages(false);
        }
      };
      fetchMessages();
    }
  }, [user, showChatModal]);

  // Load invoice when modal opens
  useEffect(() => {
    if (user && showBillingModal) {
      const fetchInvoice = async () => {
        setLoadingInvoice(true);
        try {
          const data = await api.getInvoice();
          setInvoice(data);
        } catch (err) {
          console.error("Failed to load invoice details:", err);
        } finally {
          setLoadingInvoice(false);
        }
      };
      fetchInvoice();
    }
  }, [user, showBillingModal]);

  // Load Room Service Orders when modal opens
  useEffect(() => {
    if (user && showRoomServiceModal) {
      const fetchOrders = async () => {
        setLoadingRoomService(true);
        try {
          const list = await api.getRoomServiceOrders();
          setRoomServiceOrders(list);
        } catch (err) {
          console.error("Failed to load room service orders:", err);
        } finally {
          setLoadingRoomService(false);
        }
      };
      fetchOrders();
    }
  }, [user, showRoomServiceModal]);

  // Load Amenity Bookings when modal opens
  useEffect(() => {
    if (user && showAmenitiesModal) {
      const fetchAmenities = async () => {
        setLoadingAmenities(true);
        try {
          const list = await api.getAmenityBookings();
          setAmenityBookings(list);
        } catch (err) {
          console.error("Failed to load amenity bookings:", err);
        } finally {
          setLoadingAmenities(false);
        }
      };
      fetchAmenities();
    }
  }, [user, showAmenitiesModal]);

  // --- Handlers ---
  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  // Cart operations
  const updateCartQty = (name: string, diff: number) => {
    setCart((prev) => {
      const current = prev[name] || 0;
      const next = current + diff;
      const updated = { ...prev };
      if (next <= 0) {
        delete updated[name];
      } else {
        updated[name] = next;
      }
      return updated;
    });
  };

  const handlePlaceRoomServiceOrder = async () => {
    const items = Object.entries(cart).map(([name, qty]) => {
      const menuItem = roomServiceMenu.find((m) => m.name === name)!;
      return {
        name,
        price: menuItem.price,
        quantity: qty,
      };
    });

    if (items.length === 0) return;

    try {
      await api.createRoomServiceOrder(items);
      toast({
        title: "Order Placed!",
        description: "Your delicious meals are being prepared by our chefs.",
      });
      setCart({});
      setShowRoomServiceModal(false);
      // Reload invoices if needed
      const data = await api.getInvoice();
      setInvoice(data);
    } catch (err: any) {
      toast({
        title: "Order Failed",
        description: err.message || "Failed to order room service.",
        variant: "destructive",
      });
    }
  };

  // Amenity Booking
  const handleBookAmenity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate) {
      toast({ title: "Validation Error", description: "Please select a booking date.", variant: "destructive" });
      return;
    }

    const amenity = amenitiesList[selectedAmenityIndex];
    try {
      await api.bookAmenity({
        amenityName: amenity.name,
        bookingDate,
        timeSlot: bookingTimeSlot,
        guests: bookingGuests,
        price: amenity.price,
      });

      toast({
        title: "Booking Successful!",
        description: `Your appointment for ${amenity.name} is confirmed.`,
      });

      setShowAmenitiesModal(false);
      // Reset inputs
      setBookingDate("");
      setBookingGuests(1);
      // Reload invoices
      const data = await api.getInvoice();
      setInvoice(data);
    } catch (err: any) {
      toast({
        title: "Booking Failed",
        description: err.message || "Failed to reserve amenity.",
        variant: "destructive",
      });
    }
  };

  // Concierge Messages
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const messageText = newMessage.trim();
    setNewMessage("");
    setSendingMessage(true);

    try {
      // Optmistically append user message
      const tempUserMsg = { _id: Date.now().toString(), sender: "guest", text: messageText, createdAt: new Date() };
      setMessages((prev) => [...prev, tempUserMsg]);

      // Trigger typing animation shortly after
      setTimeout(() => {
        setIsTyping(true);
      }, 400);

      const res = await api.sendMessage(messageText);

      // Resolve typing status and append both official records
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => {
          // Remove optmistic user message and add official ones from backend response
          const filtered = prev.filter((m) => m._id !== tempUserMsg._id);
          return [...filtered, res.guestMessage, res.conciergeMessage];
        });
      }, 1500);

    } catch (err: any) {
      toast({
        title: "Failed to send message",
        description: err.message || "Something went wrong.",
        variant: "destructive",
      });
    } finally {
      setSendingMessage(false);
    }
  };

  const portalItems = [
    {
      icon: BedDouble,
      title: "My Bookings",
      desc: "View and manage your reservations",
      action: () => setShowBookingsModal(true)
    },
    {
      icon: Utensils,
      title: "Room Service",
      desc: "Order gourmet food & beverages directly to your suite",
      action: () => setShowRoomServiceModal(true)
    },
    {
      icon: Dumbbell,
      title: "Amenities",
      desc: "Book our luxury spa, fitness sessions, and courts",
      action: () => setShowAmenitiesModal(true)
    },
    {
      icon: MapPin,
      title: "Local Guide",
      desc: "Curated guide to city attractions and premium dining",
      action: () => setShowGuideModal(true)
    },
    {
      icon: CreditCard,
      title: "Billing",
      desc: "Track pending charges and print your itemized statements",
      action: () => setShowBillingModal(true)
    },
    {
      icon: MessageSquare,
      title: "Support",
      desc: "24/7 instant chat with our concierge desk",
      action: () => setShowChatModal(true)
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-white/5 bg-slate-900 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
            <Hotel className="h-7 w-7 text-amber-500" />
            <span className="text-lg font-bold font-display gold-text">Guest Portal</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-400 hidden sm:inline">{user?.email}</span>
            <Button variant="elegant" size="sm" onClick={handleSignOut} className="border-white/10 hover:border-amber-500/50">
              <LogOut className="h-4 w-4 mr-2 text-amber-500" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-semibold gold-text">Welcome back, {user?.name || "Guest"}!</h1>
          <p className="text-slate-400 text-sm mt-1">Explore services and manage your luxury stay with us</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portalItems.map((item) => (
            <Card
              key={item.title}
              className="cursor-pointer bg-slate-900 border-white/5 hover:border-amber-500/30 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              onClick={item.action}
            >
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-lg text-slate-100">{item.title}</CardTitle>
                  <CardDescription className="text-slate-400 text-xs mt-0.5">{item.desc}</CardDescription>
                </div>
              </CardHeader>
              {item.title === "My Bookings" && bookings.length > 0 && (
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[10px] font-bold">
                  {bookings.length} Booking(s)
                </div>
              )}
            </Card>
          ))}
        </div>
      </main>

      {/* MY BOOKINGS LIST MODAL */}
      {showBookingsModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-strong rounded-3xl w-full max-w-2xl p-8 border border-white/15 relative max-h-[85vh] overflow-y-auto glow-gold">
            <button
              onClick={() => setShowBookingsModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>
            
            <h3 className="text-2xl font-display font-semibold mb-6 gold-text">
              My Reservations
            </h3>

            {loadingBookings ? (
              <div className="py-12 text-center text-slate-500">Loading bookings...</div>
            ) : bookings.length > 0 ? (
              <div className="space-y-4">
                {bookings.map((b) => (
                  <div key={b._id} className="p-5 rounded-2xl bg-white/5 border border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h4 className="font-semibold text-slate-200 text-base">{b.room?.name || "Suite"}</h4>
                      <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5 font-light">
                        <Calendar className="h-3.5 w-3.5 text-amber-500" />
                        {new Date(b.checkIn).toLocaleDateString()} to {new Date(b.checkOut).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5 font-light">
                        {b.guests} Guests • {b.roomsCount || 1} Room(s)
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-end justify-between w-full sm:w-auto border-t sm:border-0 border-white/5 pt-3 sm:pt-0">
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        b.status === "approved" ? "bg-green-500/10 text-green-400 border border-green-500/20" :
                        b.status === "cancelled" ? "bg-red-500/10 text-red-400 border border-red-500/20" :
                        "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      }`}>
                        {b.status}
                      </span>
                      <span className="text-lg font-semibold text-amber-500 sm:mt-2">
                        ${b.totalPrice}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500 font-light">
                You have no room bookings at this time. Go reserve a suite to get started!
              </div>
            )}
          </div>
        </div>
      )}

      {/* ROOM SERVICE MODAL */}
      {showRoomServiceModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-strong rounded-3xl w-full max-w-4xl p-8 border border-white/15 relative max-h-[85vh] overflow-y-auto glow-gold">
            <button
              onClick={() => setShowRoomServiceModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-4 border-b border-white/5">
              <div>
                <h3 className="text-2xl font-display font-semibold gold-text">In-Suite Dining</h3>
                <p className="text-xs text-slate-400 mt-0.5 font-light">Gourmet room service crafted by culinary experts</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={roomServiceTab === "menu" ? "luxury" : "ghost"}
                  size="sm"
                  onClick={() => setRoomServiceTab("menu")}
                  className="rounded-lg"
                >
                  Dining Menu
                </Button>
                <Button
                  variant={roomServiceTab === "orders" ? "luxury" : "ghost"}
                  size="sm"
                  onClick={() => setRoomServiceTab("orders")}
                  className="rounded-lg"
                >
                  Order History
                </Button>
              </div>
            </div>

            {roomServiceTab === "menu" ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Menu items */}
                <div className="lg:col-span-2 space-y-4 max-h-[50vh] overflow-y-auto pr-2">
                  {roomServiceMenu.map((item) => (
                    <div key={item.name} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex gap-4 items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-200 text-sm">{item.name}</h4>
                        <p className="text-slate-400 text-xs mt-1 font-light leading-relaxed">{item.desc}</p>
                        <span className="text-amber-500 font-semibold text-sm mt-2 block">${item.price}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        {(cart[item.name] || 0) > 0 ? (
                          <>
                            <button
                              onClick={() => updateCartQty(item.name, -1)}
                              className="p-1 rounded bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="text-sm font-semibold w-5 text-center">{cart[item.name]}</span>
                            <button
                              onClick={() => updateCartQty(item.name, 1)}
                              className="p-1 rounded bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </>
                        ) : (
                          <Button
                            variant="elegant"
                            size="sm"
                            onClick={() => updateCartQty(item.name, 1)}
                            className="text-xs h-8 border-white/5"
                          >
                            <ShoppingCart className="h-3.5 w-3.5 mr-1 text-amber-500" />
                            Add
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Cart summary */}
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5 flex flex-col justify-between h-fit">
                  <div>
                    <h4 className="font-display font-medium text-amber-500 uppercase tracking-wider text-xs border-b border-white/5 pb-2.5 mb-4">
                      My Order Cart
                    </h4>
                    {Object.keys(cart).length === 0 ? (
                      <p className="text-xs text-slate-500 py-6 text-center font-light">Your dining cart is empty.</p>
                    ) : (
                      <div className="space-y-3.5 mb-6">
                        {Object.entries(cart).map(([name, qty]) => {
                          const item = roomServiceMenu.find((m) => m.name === name)!;
                          return (
                            <div key={name} className="flex justify-between items-center text-xs">
                              <span className="text-slate-300 font-light truncate max-w-[140px]">{name} <span className="text-slate-400 font-medium">x{qty}</span></span>
                              <span className="font-semibold text-slate-100">${item.price * qty}</span>
                            </div>
                          );
                        })}
                        <div className="border-t border-white/5 pt-3 flex justify-between items-center text-sm font-semibold">
                          <span>Total Amount</span>
                          <span className="text-amber-500">
                            ${Object.entries(cart).reduce((sum, [name, qty]) => sum + (roomServiceMenu.find(m => m.name === name)!.price * qty), 0)}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <Button
                    onClick={handlePlaceRoomServiceOrder}
                    disabled={Object.keys(cart).length === 0}
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-semibold py-2.5 rounded-xl disabled:opacity-30 transition"
                  >
                    Place Suite Order
                  </Button>
                </div>
              </div>
            ) : (
              // Orders Tab
              <div className="space-y-4 max-h-[50vh] overflow-y-auto">
                {loadingRoomService ? (
                  <div className="py-12 text-center text-slate-500">Loading order history...</div>
                ) : roomServiceOrders.length > 0 ? (
                  roomServiceOrders.map((order) => (
                    <div key={order._id} className="p-5 rounded-2xl bg-white/5 border border-white/5 flex justify-between items-center gap-4">
                      <div>
                        <div className="flex flex-wrap gap-1.5 mb-1.5">
                          {order.items.map((i: any, index: number) => (
                            <span key={index} className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/5 text-slate-300">
                              {i.name} ({i.quantity})
                            </span>
                          ))}
                        </div>
                        <span className="text-[10px] text-slate-400 font-light block">
                          Ordered on {new Date(order.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-amber-500 font-semibold block">${order.totalPrice}</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-green-400 mt-1 block">
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-12 text-center text-slate-500 font-light">No in-suite dining records found.</div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* AMENITIES BOOKING MODAL */}
      {showAmenitiesModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-strong rounded-3xl w-full max-w-4xl p-8 border border-white/15 relative max-h-[85vh] overflow-y-auto glow-gold">
            <button
              onClick={() => setShowAmenitiesModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-2xl font-display font-semibold mb-6 gold-text">
              Amenities & Experiences
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Left Column: Select / Book */}
              <div className="lg:col-span-3 space-y-6">
                <form onSubmit={handleBookAmenity} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-slate-400 font-medium block">
                      Choose Experience
                    </label>
                    <select
                      value={selectedAmenityIndex}
                      onChange={(e) => setSelectedAmenityIndex(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200"
                    >
                      {amenitiesList.map((item, idx) => (
                        <option key={item.name} value={idx}>
                          {item.name} {item.price > 0 ? `($${item.price})` : "(Free)"}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-slate-400 font-medium block">
                        Select Date
                      </label>
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-slate-400 font-medium block">
                        Select Time Slot
                      </label>
                      <select
                        value={bookingTimeSlot}
                        onChange={(e) => setBookingTimeSlot(e.target.value)}
                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200"
                      >
                        <option value="09:00 AM">09:00 AM</option>
                        <option value="11:00 AM">11:00 AM</option>
                        <option value="02:00 PM">02:00 PM</option>
                        <option value="04:00 PM">04:00 PM</option>
                        <option value="06:00 PM">06:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-slate-400 font-medium block">
                      Number of Guests
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      required
                      value={bookingGuests}
                      onChange={(e) => setBookingGuests(parseInt(e.target.value) || 1)}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200"
                    />
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center text-sm font-semibold">
                    <span className="text-slate-400">Total Price</span>
                    <span className="text-lg text-amber-500">
                      {amenitiesList[selectedAmenityIndex].price > 0 ? `$${amenitiesList[selectedAmenityIndex].price}` : "Free"}
                    </span>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-semibold py-3 rounded-xl transition shadow-lg"
                  >
                    Confirm Experience Booking
                  </Button>
                </form>
              </div>

              {/* Right Column: Descriptions & Booked list */}
              <div className="lg:col-span-2 space-y-6 flex flex-col justify-between">
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                  <h4 className="font-display font-medium text-amber-500 uppercase tracking-wider text-xs border-b border-white/5 pb-2.5 mb-3">
                    Experience Description
                  </h4>
                  <p className="text-slate-200 text-sm font-semibold mb-1">
                    {amenitiesList[selectedAmenityIndex].name}
                  </p>
                  <p className="text-slate-400 text-xs font-light leading-relaxed">
                    {amenitiesList[selectedAmenityIndex].desc}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/5 border border-white/5 flex-1 mt-4">
                  <h4 className="font-display font-medium text-slate-400 uppercase tracking-wider text-xs border-b border-white/5 pb-2.5 mb-4">
                    My Bookings Log
                  </h4>
                  <div className="space-y-3.5 max-h-[22vh] overflow-y-auto pr-1">
                    {loadingAmenities ? (
                      <p className="text-xs text-slate-500 text-center py-4">Loading...</p>
                    ) : amenityBookings.length > 0 ? (
                      amenityBookings.map((b) => (
                        <div key={b._id} className="flex justify-between items-start text-xs border-b border-white/5 pb-2">
                          <div>
                            <span className="text-slate-200 font-medium block">{b.amenityName}</span>
                            <span className="text-[10px] text-slate-400 font-light block">
                              {new Date(b.bookingDate).toLocaleDateString()} • {b.timeSlot}
                            </span>
                          </div>
                          <span className="font-semibold text-amber-500">{b.price > 0 ? `$${b.price}` : "Free"}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-slate-500 text-center py-6 font-light">No experience bookings made yet.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LOCAL GUIDE MODAL */}
      {showGuideModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-strong rounded-3xl w-full max-w-3xl p-8 border border-white/15 relative max-h-[85vh] overflow-y-auto glow-gold">
            <button
              onClick={() => setShowGuideModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-2xl font-display font-semibold mb-1 gold-text">Local Attractions</h3>
            <p className="text-slate-400 text-xs font-light mb-6">Curated directory of fine dining, luxury experiences, and culture</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {guideItems.map((item) => (
                <div key={item.name} className="p-5 rounded-2xl bg-white/5 border border-white/5 flex flex-col justify-between hover:border-amber-500/20 transition-all duration-300">
                  <div>
                    <div className="flex justify-between items-start mb-2.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-500">
                        {item.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-light">{item.dist} away</span>
                    </div>
                    <h4 className="font-semibold text-slate-200 text-sm mb-1">{item.name}</h4>
                    <p className="text-slate-400 text-xs font-light leading-relaxed mb-4">{item.desc}</p>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-white/5 text-xs">
                    <span className="text-slate-400 flex items-center gap-1 font-light">
                      Rating: <span className="font-semibold text-amber-500">{item.rating} ⭐</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* BILLING MODAL */}
      {showBillingModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-strong rounded-3xl w-full max-w-3xl p-8 border border-white/15 relative max-h-[85vh] overflow-y-auto glow-gold">
            <button
              onClick={() => setShowBillingModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/5">
              <div>
                <h3 className="text-2xl font-display font-semibold gold-text">Itemized Statement</h3>
                <p className="text-xs text-slate-400 mt-0.5 font-light">Review placed in-suite charges and invoices</p>
              </div>
              <Button
                variant="elegant"
                size="sm"
                onClick={() => window.print()}
                className="border-white/10 hover:border-amber-500/50 text-xs"
              >
                <FileText className="h-3.5 w-3.5 mr-1.5 text-amber-500" />
                Print Statement
              </Button>
            </div>

            {loadingInvoice ? (
              <div className="py-12 text-center text-slate-500">Loading invoice details...</div>
            ) : invoice ? (
              <div className="space-y-6">
                {/* User Details */}
                <div className="grid grid-cols-2 gap-4 text-xs p-4 rounded-xl bg-white/5 border border-white/5 font-light text-slate-400">
                  <div>
                    <span className="block font-semibold text-slate-300">GUEST INVOICE</span>
                    <span className="block mt-1 font-medium text-slate-200">{user?.name}</span>
                    <span className="block">{user?.email}</span>
                  </div>
                  <div className="text-right">
                    <span className="block font-semibold text-slate-300">GRAND HOTEL RESORT</span>
                    <span className="block mt-1">100 Luxury Boulevard</span>
                    <span className="block">Napa Valley, CA</span>
                  </div>
                </div>

                {/* Line Items */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/5 text-slate-400 font-semibold uppercase tracking-wider">
                        <th className="py-3 px-2">Description</th>
                        <th className="py-3 px-2">Date</th>
                        <th className="py-3 px-2 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* Room Charges */}
                      {invoice.roomCharges.map((item: any, idx: number) => (
                        <tr key={`room-${idx}`} className="border-b border-white/5 hover:bg-white/5">
                          <td className="py-3 px-2 font-medium">{item.description}</td>
                          <td className="py-3 px-2 font-light text-slate-400">{new Date(item.date).toLocaleDateString()}</td>
                          <td className="py-3 px-2 text-right font-semibold text-slate-200">${item.amount}</td>
                        </tr>
                      ))}

                      {/* Room Service Charges */}
                      {invoice.serviceCharges.map((item: any, idx: number) => (
                        <tr key={`service-${idx}`} className="border-b border-white/5 hover:bg-white/5">
                          <td className="py-3 px-2 font-medium">{item.description}</td>
                          <td className="py-3 px-2 font-light text-slate-400">{new Date(item.date).toLocaleDateString()}</td>
                          <td className="py-3 px-2 text-right font-semibold text-slate-200">${item.amount}</td>
                        </tr>
                      ))}

                      {/* Amenity Charges */}
                      {invoice.amenityCharges.map((item: any, idx: number) => (
                        <tr key={`amenity-${idx}`} className="border-b border-white/5 hover:bg-white/5">
                          <td className="py-3 px-2 font-medium">{item.description}</td>
                          <td className="py-3 px-2 font-light text-slate-400">{new Date(item.date).toLocaleDateString()}</td>
                          <td className="py-3 px-2 text-right font-semibold text-slate-200">${item.amount}</td>
                        </tr>
                      ))}

                      {/* Empty State */}
                      {invoice.roomCharges.length === 0 && invoice.serviceCharges.length === 0 && invoice.amenityCharges.length === 0 && (
                        <tr>
                          <td colSpan={3} className="py-8 text-center text-slate-500 font-light">No billing history found.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Subtotals & Grand Total */}
                <div className="border-t border-white/10 pt-4 flex flex-col items-end text-xs space-y-1.5 pr-2">
                  <div className="flex gap-12 justify-between w-64">
                    <span className="text-slate-400 font-light">Subtotal:</span>
                    <span className="font-semibold text-slate-200">${invoice.summary.subtotal}</span>
                  </div>
                  <div className="flex gap-12 justify-between w-64">
                    <span className="text-slate-400 font-light">Luxury Service Tax (10%):</span>
                    <span className="font-semibold text-slate-200">${invoice.summary.tax}</span>
                  </div>
                  <div className="flex gap-12 justify-between w-64 pt-2 border-t border-white/5 text-sm font-bold">
                    <span className="text-amber-500">Total Balance Due:</span>
                    <span className="text-amber-500">${invoice.summary.grandTotal}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500 font-light">Unable to load statement.</div>
            )}
          </div>
        </div>
      )}

      {/* CONCIERGE CHAT MODAL */}
      {showChatModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-strong rounded-3xl w-full max-w-2xl p-6 md:p-8 border border-white/15 relative h-[78vh] flex flex-col justify-between glow-gold">
            <button
              onClick={() => setShowChatModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-slate-400 hover:text-white transition z-10"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Chat Header */}
            <div className="pb-4 border-b border-white/5 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500">
                <MessageSquare className="h-5 w-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-display font-semibold gold-text">Concierge Desk</h3>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-light flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 bg-green-500 rounded-full inline-block" />
                  Instant Desk Assistant Online
                </p>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto my-4 space-y-4 pr-1">
              {loadingMessages ? (
                <div className="py-12 text-center text-slate-500 text-xs">Loading chat logs...</div>
              ) : messages.length > 0 ? (
                messages.map((m) => (
                  <div
                    key={m._id}
                    className={`flex flex-col max-w-[80%] ${
                      m.sender === "guest" ? "ml-auto items-end" : "mr-auto items-start"
                    }`}
                  >
                    <div
                      className={`p-3.5 rounded-2xl text-sm ${
                        m.sender === "guest"
                          ? "bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 font-medium rounded-tr-none"
                          : "bg-white/5 border border-white/5 text-slate-100 rounded-tl-none font-light"
                      }`}
                    >
                      {m.text}
                    </div>
                    <span className="text-[9px] text-slate-500 font-light mt-1 px-1">
                      {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))
              ) : (
                <div className="py-12 text-center text-slate-500 font-light text-xs">
                  Greeting from the concierge! Type a message below to start chatting.
                </div>
              )}

              {/* Bot typing simulation */}
              {isTyping && (
                <div className="flex flex-col items-start mr-auto max-w-[80%]">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-slate-400 rounded-tl-none font-light flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce delay-75" />
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce delay-150" />
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce delay-300" />
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="pt-3 border-t border-white/5 flex gap-3 items-center">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                disabled={sendingMessage}
                placeholder="Type your concierge request here..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition duration-200"
              />
              <Button
                type="submit"
                disabled={sendingMessage || !newMessage.trim()}
                className="p-3 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl transition duration-200 shrink-0"
              >
                <Send className="h-4.5 w-4.5" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GuestPortal;

