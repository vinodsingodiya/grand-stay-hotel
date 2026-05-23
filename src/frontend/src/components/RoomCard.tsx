import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Room } from "@/types";
import { Link } from "@tanstack/react-router";
import { Coffee, Maximize, Star, Users, Wifi } from "lucide-react";

const ROOM_TYPE_LABELS: Record<string, string> = {
  standard: "Standard",
  deluxe: "Deluxe",
  suite: "Suite",
  penthouse: "Penthouse",
};

interface RoomCardProps {
  room: Room;
  index?: number;
}

export function RoomCard({ room, index = 1 }: RoomCardProps) {
  const label = ROOM_TYPE_LABELS[room.type] ?? room.type;

  return (
    <Card
      className="overflow-hidden shadow-welcome hover:shadow-luxury transition-smooth group border-border"
      data-ocid={`rooms.item.${index}`}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-muted">
        <img
          src={room.images[0] ?? "/assets/generated/room-suite.dim_800x600.jpg"}
          alt={room.name}
          className="w-full h-full object-cover transition-smooth group-hover:scale-105"
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className="bg-card/90 text-foreground border-border text-xs backdrop-blur-sm font-body tracking-wide">
            {label}
          </Badge>
          {room.featured && (
            <Badge className="gradient-warm text-primary-foreground text-xs font-body tracking-wide border-0">
              <Star className="w-3 h-3 mr-1 fill-current" />
              Featured
            </Badge>
          )}
        </div>
        {!room.available && (
          <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
            <span className="text-sm font-body text-card font-semibold tracking-widest uppercase">
              Sold Out
            </span>
          </div>
        )}
      </div>

      <CardContent className="p-5">
        {/* Title & Price */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display text-lg font-semibold text-foreground leading-tight">
            {room.name}
          </h3>
          <div className="text-right shrink-0">
            <p className="font-display text-xl font-bold text-primary">
              ${room.pricePerNight.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground font-body">/night</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
          {room.description}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-primary" />
            <span>Up to {room.capacity} guests</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize className="w-3.5 h-3.5 text-primary" />
            <span>{room.size} sq ft</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Wifi className="w-3.5 h-3.5 text-primary" />
            <span>Free WiFi</span>
          </span>
        </div>

        {/* Amenity chips */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {room.amenities.slice(0, 3).map((a) => (
            <span
              key={a}
              className="inline-flex items-center gap-1 text-xs bg-muted/60 text-muted-foreground px-2 py-0.5 rounded-full"
            >
              <Coffee className="w-3 h-3" />
              {a}
            </span>
          ))}
          {room.amenities.length > 3 && (
            <span className="text-xs text-muted-foreground px-2 py-0.5">
              +{room.amenities.length - 3} more
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            to="/booking"
            className="flex-1"
            data-ocid={`rooms.book.${index}.primary_button`}
          >
            <Button
              className="w-full gradient-warm text-primary-foreground font-body tracking-wide transition-smooth"
              disabled={!room.available}
            >
              Book This Room
            </Button>
          </Link>
          <Link
            to="/booking"
            search={{ roomId: room.id }}
            data-ocid={`rooms.details.${index}.secondary_button`}
          >
            <Button
              variant="outline"
              className="font-body border-border hover:border-primary hover:text-primary transition-colors duration-200"
            >
              Details
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
