import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { api } from "@/lib/api";
import { RoomCard, Room } from "./RoomCard";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export const Rooms = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getRooms(true)
      .then(setRooms)
      .catch((err) => console.error("Error loading rooms:", err))
      .finally(() => setLoading(false));
  }, []);

  const featured = rooms.slice(0, 4);

  return (
    <section id="rooms" className="py-24 md:py-32 bg-ivory">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Accommodations"
          title="Rooms & Suites"
          subtitle="Each residence is composed like a private atelier — curated textures, cinematic light, and unobstructed views."
        />

        {loading ? (
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="aspect-[16/10] bg-sand animate-pulse" />
            ))}
          </div>
        ) : featured.length === 0 ? (
          <p className="mt-16 text-center text-[#858585]">Rooms are being prepared. Please check back shortly.</p>
        ) : (
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {featured.map((room, i) => <RoomCard key={room._id} room={room} index={i} />)}
          </div>
        )}

        <Reveal className="mt-14 text-center">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-sm font-medium tracking-[0.15em] uppercase text-ink border-b border-champagne/70 pb-1 hover:border-ink transition-colors"
          >
            View All Suites <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};
