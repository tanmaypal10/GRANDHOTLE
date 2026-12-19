import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Users, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

export interface Room {
  _id: string;
  name: string;
  price: number;
  image: string;
  rating?: number;
  amenities?: string[];
  desc?: string;
  available?: boolean;
  category?: string;
}

interface RoomCardProps {
  room: Room;
  index?: number;
}

export const RoomCard = ({ room, index = 0 }: RoomCardProps) => (
  <Reveal delay={(index % 4) * 0.08} className="h-full">
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group h-full flex flex-col bg-white border border-black/5 overflow-hidden hover:shadow-[var(--shadow-elegant)] hover:border-champagne/40 transition-all duration-500"
    >
      <Link to={`/rooms/${room._id}`} className="relative block aspect-[16/10] overflow-hidden bg-sand">
        <img
          src={room.image}
          alt={room.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {room.rating !== undefined && (
          <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-ivory/95 text-ink text-xs font-medium tracking-wide">
            <Star className="h-3.5 w-3.5 fill-champagne text-champagne" />
            {room.rating?.toFixed(1)}
          </div>
        )}
        {!room.available && (
          <div className="absolute top-4 left-4 px-3 py-1.5 bg-ink/85 text-ivory text-[11px] uppercase tracking-[0.2em]">
            Unavailable
          </div>
        )}
        <div className="absolute bottom-4 right-4 w-10 h-10 bg-ivory text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-4 mb-2">
          <h3 className="text-xl font-display font-medium text-ink">{room.name}</h3>
          <div className="text-right shrink-0">
            <div className="font-display text-xl text-ink">${room.price}</div>
            <div className="text-[11px] uppercase tracking-[0.15em] text-[#858585]">per night</div>
          </div>
        </div>

        {room.desc && <p className="text-sm text-[#858585] leading-relaxed mb-4 line-clamp-2">{room.desc}</p>}

        {room.amenities && room.amenities.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {room.amenities.slice(0, 4).map((a) => (
              <span key={a} className="text-[11px] px-2.5 py-1 bg-sand text-[#555] tracking-wide">
                {a}
              </span>
            ))}
            {room.amenities.length > 4 && (
              <span className="text-[11px] px-2.5 py-1 text-[#858585]">+{room.amenities.length - 4} more</span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-black/5">
          <span className="inline-flex items-center gap-1.5 text-xs text-[#858585]">
            <Users className="h-3.5 w-3.5" /> Up to 4 guests
          </span>
          <Link
            to={`/rooms/${room._id}`}
            className="text-sm font-medium text-ink tracking-wide border-b border-champagne/60 pb-0.5 hover:border-ink transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.article>
  </Reveal>
);
