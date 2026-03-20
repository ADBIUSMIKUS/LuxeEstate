import { Building2, Search, Bell } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ImageGallery } from "@/components/property/ImageGallery";
import { PropertyHeader } from "@/components/property/PropertyHeader";
import { AgentContact } from "@/components/property/AgentContact";
import { PropertyFeatures } from "@/components/property/PropertyFeatures";
import { AboutProperty } from "@/components/property/AboutProperty";
import { Amenities } from "@/components/property/Amenities";
import { MortgageCalculator } from "@/components/property/MortgageCalculator";
import { PROPERTY_DATA } from "@/lib/constants";

export default function PropertyDetailsPage() {
  return (
    <div className="min-h-screen bg-[#EEF6F6] text-[#19322F] font-display selection:bg-mosque/20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#EEF6F6]/95 backdrop-blur-md border-b border-mosque/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-mosque flex items-center justify-center">
                <Building2 className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-[#19322F]">LuxeEstate</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-10">
              <a className="text-mosque font-semibold text-sm relative py-2" href="#">
                Buy
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-mosque"></span>
              </a>
              <a className="text-[#19322F]/70 hover:text-mosque font-semibold text-sm transition-colors py-2" href="#">Rent</a>
              <a className="text-[#19322F]/70 hover:text-mosque font-semibold text-sm transition-colors py-2" href="#">Sell</a>
              <a className="text-[#19322F]/70 hover:text-mosque font-semibold text-sm transition-colors py-2" href="#">Saved Homes</a>
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-2 text-[#19322F] hover:text-mosque transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 text-[#19322F] hover:text-mosque transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-mosque rounded-full"></span>
              </button>
              <button className="flex items-center gap-2 pl-2 border-l border-mosque/10 ml-2">
                <Avatar className="size-9 border border-mosque/20">
                  <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
          <div className="lg:col-span-8 lg:row-start-2 -mt-8 space-y-8">
            <PropertyFeatures features={PROPERTY_DATA.features} />
            <AboutProperty description={PROPERTY_DATA.description} />
            <Amenities amenities={PROPERTY_DATA.amenities} />
            <MortgageCalculator estimatedPayment={PROPERTY_DATA.estimatedPayment} />
          </div>
        </div>
      </main>
    </div>
  );
}
