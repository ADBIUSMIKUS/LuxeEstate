import { MapPin } from "lucide-react";

interface PropertyHeaderProps {
  price: string;
  location: string;
}

export function PropertyHeader({ price, location }: PropertyHeaderProps) {
  return (
    <div className="mb-4">
      <h1 className="text-4xl font-display font-light text-nordic-dark mb-2">{price}</h1>
      <p className="text-nordic-muted font-medium flex items-center gap-1">
        <MapPin className="text-mosque size-4" />
        {location}
      </p>
    </div>
  );
}
