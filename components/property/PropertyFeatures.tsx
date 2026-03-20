import { Bed, Bath, Square, Car } from "lucide-react";

interface Feature {
  label: string;
  value: string;
  icon: string;
}

interface PropertyFeaturesProps {
  features: Feature[];
}

export function PropertyFeatures({ features }: PropertyFeaturesProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "square_foot": return <Square className="size-6" />;
      case "bed": return <Bed className="size-6" />;
      case "shower": return <Bath className="size-6" />;
      case "directions_car": return <Car className="size-6" />;
      default: return <Square className="size-6" />;
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
      <h2 className="text-lg font-semibold mb-6 text-nordic-dark">Property Features</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
            <div className="text-mosque mb-2">
              {getIcon(feature.icon)}
            </div>
            <span className="text-xl font-bold text-nordic-dark">{feature.value}</span>
            <span className="text-[10px] uppercase tracking-wider text-nordic-dark/50 text-center">{feature.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
