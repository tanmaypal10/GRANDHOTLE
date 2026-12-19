import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PublicLayout } from "@/components/PublicLayout";
import { PageHero } from "@/components/PageHero";
import { RoomCard, Room } from "@/components/RoomCard";
import { Seo } from "@/components/Seo";
import { Reveal } from "@/components/Reveal";
import { api } from "@/lib/api";
import { Search, SlidersHorizontal } from "lucide-react";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

const categorize = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes("presidential") || n.includes("suite")) return "Suites";
  if (n.includes("deluxe")) return "Deluxe";
  if (n.includes("family")) return "Family";
  return "Rooms";
};

const RoomsPage = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();

  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<SortKey>("featured");
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [dates, setDates] = useState({ checkIn: searchParams.get("checkIn") || "", checkOut: searchParams.get("checkOut") || "" });

  useEffect(() => {
    api.getRooms()
      .then((data) => {
        setRooms(data.map((r: any) => ({ ...r, category: categorize(r.name) })));
      })
      .catch((err) => console.error("Error loading rooms:", err))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(rooms.map((r) => r.category || "Rooms")))],
    [rooms]
  );
  const priceCeiling = useMemo(() => Math.max(500, ...rooms.map((r) => r.price)), [rooms]);

  const filtered = useMemo(() => {
    let list = rooms.filter((r) => (category === "All" ? true : (r.category || "Rooms") === category));
    if (maxPrice < priceCeiling) list = list.filter((r) => r.price <= maxPrice);
    switch (sort) {
      case "price-asc": return [...list].sort((a, b) => a.price - b.price);
      case "price-desc": return [...list].sort((a, b) => b.price - a.price);
      case "rating": return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
      default: return list;
    }
  }, [rooms, category, sort, maxPrice, priceCeiling]);

  const selectCls =
    "w-full bg-white border border-black/10 px-4 py-3 text-sm text-ink focus:outline-none focus:border-champagne appearance-none cursor-pointer";

  return (
    <PublicLayout>
      <Seo title="Rooms & Suites" description="Explore GRAND HOTEL's collection of luxury rooms and suites — deluxe, family, and presidential accommodations." />
      <PageHero
        eyebrow="Accommodations"
        title="Rooms & Suites"
        subtitle="From skyline deluxe rooms to the presidential penthouse — find the residence composed for your journey."
        image="/assets/hotel-hero.jpg"
      />

      <section className="py-16 md:py-20 bg-ivory min-h-[60vh]">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <Reveal className="bg-white border border-black/5 p-5 md:p-6 mb-12">
            <div className="flex items-center gap-2 mb-5 text-[11px] uppercase tracking-[0.25em] text-[#858585]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-champagne" /> Refine Your Search
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Category</span>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectCls}>
                  {categories.map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Sort By</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className={selectCls}>
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Max Price / night</span>
                <input
                  type="range"
                  min={200}
                  max={priceCeiling}
                  step={50}
                  value={Math.min(maxPrice, priceCeiling)}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#C5A46D] mt-3"
                />
                <span className="text-xs text-ink font-medium">${Math.min(maxPrice, priceCeiling)}+</span>
              </label>
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">Dates</span>
                <div className="flex gap-2">
                  <input type="date" value={dates.checkIn} onChange={(e) => setDates({ ...dates, checkIn: e.target.value })} className={selectCls + " !py-2.5"} aria-label="Check-in" />
                  <input type="date" value={dates.checkOut} onChange={(e) => setDates({ ...dates, checkOut: e.target.value })} className={selectCls + " !py-2.5"} aria-label="Check-out" />
                </div>
              </div>
            </div>
          </Reveal>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[0, 1, 2, 3].map((i) => <div key={i} className="aspect-[16/10] bg-sand animate-pulse" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <Search className="h-8 w-8 text-champagne mx-auto mb-4" />
              <p className="text-[#858585] font-light">No rooms match your criteria. Try widening the price range.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filtered.map((room, i) => <RoomCard key={room._id} room={room} index={i} />)}
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
};

export default RoomsPage;
