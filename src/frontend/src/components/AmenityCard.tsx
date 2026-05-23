import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Amenity } from "@/types";
import {
  Baby,
  Car,
  Coffee,
  Dumbbell,
  Music,
  Plane,
  Shield,
  Sparkles,
  Utensils,
  Waves,
  Wifi,
  Wine,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  pool: Waves,
  gym: Dumbbell,
  restaurant: Utensils,
  wifi: Wifi,
  parking: Car,
  spa: Sparkles,
  bar: Wine,
  cafe: Coffee,
  lounge: Music,
  security: Shield,
  kids: Baby,
  concierge: Plane,
};

function AmenityIcon({
  icon,
  className,
}: { icon: string; className?: string }) {
  const Icon = ICON_MAP[icon.toLowerCase()] ?? Sparkles;
  return <Icon className={className} />;
}

interface AmenityCardProps {
  amenity: Amenity;
  index?: number;
}

export function AmenityCard({ amenity, index = 1 }: AmenityCardProps) {
  return (
    <Card
      className="group shadow-welcome hover:shadow-luxury transition-smooth border-border hover:border-primary/30"
      data-ocid={`amenities.item.${index}`}
    >
      <CardContent className="p-6 flex flex-col items-start gap-4">
        {/* Icon badge */}
        <div className="w-12 h-12 rounded-xl gradient-warm flex items-center justify-center shadow-welcome group-hover:scale-110 transition-smooth">
          <AmenityIcon
            icon={amenity.icon}
            className="w-6 h-6 text-primary-foreground"
          />
        </div>

        {/* Category badge */}
        <Badge
          variant="secondary"
          className="text-[10px] uppercase tracking-widest font-body px-2 py-0.5"
        >
          {amenity.category}
        </Badge>

        {/* Content */}
        <div>
          <h3 className="font-display text-base font-semibold text-foreground mb-1.5">
            {amenity.name}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {amenity.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
