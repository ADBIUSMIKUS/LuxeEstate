import { CheckCircle2 } from "lucide-react";

interface AmenitiesProps {
  amenities: string[];
}

export function Amenities({ amenities }: AmenitiesProps) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
      <h2 className="text-lg font-semibold mb-6 text-nordic-dark">Amenities</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
        {amenities.map((amenity, index) => (
          <div key={index} className="flex items-center gap-3 text-nordic-muted">
            <CheckCircle2 className="text-mosque/60 size-5" />
            <span className="text-sm font-medium">{amenity}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
