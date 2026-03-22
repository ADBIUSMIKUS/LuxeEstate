import { Building2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { ImageGallery } from "@/components/property/ImageGallery";
import { PropertyHeader } from "@/components/property/PropertyHeader";
import { AgentContact } from "@/components/property/AgentContact";
import { PropertyFeatures } from "@/components/property/PropertyFeatures";
import { AboutProperty } from "@/components/property/AboutProperty";
import { Amenities } from "@/components/property/Amenities";
import { MortgageCalculator } from "@/components/property/MortgageCalculator";
import { PROPERTY_DATA } from "@/lib/constants";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export default function PropertyDetailsPage() {
  return (
    <div className="min-h-screen bg-[#EEF6F6] text-[#19322F] font-display selection:bg-mosque/20 flex flex-col">
      <Nav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-4">
            <ImageGallery images={PROPERTY_DATA.images} />
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-4 relative">
            <div className="sticky top-28 space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-mosque/5">
                <PropertyHeader price={PROPERTY_DATA.price} location={PROPERTY_DATA.location} />
                <Separator className="my-6 bg-slate-100" />
                <AgentContact agent={PROPERTY_DATA.agent} />
              </div>

              {/* Map Preview placeholder */}
              <div className="bg-white p-2 rounded-xl shadow-sm border border-mosque/5">
                <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-100">
                  <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                    <Building2 className="text-mosque size-8" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-white/90 text-[10px] font-bold px-2 py-1 rounded shadow-sm text-[#19322F]">
                    View on Map
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Content Sections */}
          <div className="lg:col-span-8 lg:row-start-2 lg:-mt-8 space-y-8">
            <PropertyFeatures features={PROPERTY_DATA.features} />
            <AboutProperty description={PROPERTY_DATA.description} />
            <Amenities amenities={PROPERTY_DATA.amenities} />
            <MortgageCalculator estimatedPayment={PROPERTY_DATA.estimatedPayment} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
