import Image from "next/image";
import { 
  Building2, 
  Search, 
  Bell, 
  MapPin, 
  Heart, 
  Bed, 
  Bath, 
  Square,
  Grid,
  Calendar,
  Mail,
  Star,
  Phone,
  MessageSquare,
  ChevronRight,
  CheckCircle2,
  Calculator
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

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
              <span className="text-xl font-bold tracking-tight text-nordic-dark">LuxeEstate</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-10">
              <a className="text-mosque font-semibold text-sm relative py-2" href="#">
                Buy
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-mosque"></span>
              </a>
              <a className="text-nordic-dark/70 hover:text-mosque font-semibold text-sm transition-colors py-2" href="#">Rent</a>
              <a className="text-nordic-dark/70 hover:text-mosque font-semibold text-sm transition-colors py-2" href="#">Sell</a>
              <a className="text-nordic-dark/70 hover:text-mosque font-semibold text-sm transition-colors py-2" href="#">Saved Homes</a>
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-2 text-nordic-dark hover:text-mosque transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 text-nordic-dark hover:text-mosque transition-colors relative">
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
            {/* Main Image Container */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-sm group">
              <Image 
                src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop" 
                alt="Modern luxury home exterior" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge className="bg-mosque text-white hover:bg-mosque/90 border-none px-3 py-1.5 rounded-full uppercase tracking-wider text-[10px] font-bold">Premium</Badge>
                <Badge className="bg-white/90 backdrop-blur text-nordic-dark hover:bg-white border-none px-3 py-1.5 rounded-full uppercase tracking-wider text-[10px] font-bold">New</Badge>
              </div>
              <Button className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-nordic-dark px-4 py-2 rounded-lg text-sm font-medium shadow-lg backdrop-blur transition-all flex items-center gap-2 border-none">
                <Grid className="size-4" />
                View All Photos
              </Button>
            </div>

            {/* Thumbnail Carousel placeholder */}
            <div className="flex gap-4 overflow-x-auto hide-scroll pb-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`flex-none w-48 aspect-[4/3] rounded-lg overflow-hidden cursor-pointer transition-all ${i === 1 ? 'ring-2 ring-mosque ring-offset-2 ring-offset-[#EEF6F6]' : 'opacity-70 hover:opacity-100'}`}>
                  <Image 
                    src={`https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop`} 
                    alt={`Property view ${i}`}
                    width={192}
                    height={144}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Sticky Sidebar placeholder */}
          <div className="lg:col-span-4 relative">
            <div className="sticky top-28 space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-mosque/5">
                <div className="mb-4">
                  <h1 className="text-4xl font-display font-light text-nordic-dark mb-2">$1,250,000</h1>
                  <p className="text-nordic-muted font-medium flex items-center gap-1">
                    <MapPin className="text-mosque size-4" />
                    1234 Serenity Lane, Palo Alto, CA
                  </p>
                </div>
                
                <Separator className="my-6 bg-slate-100" />

                {/* Agent Info */}
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="size-14 border-2 border-white shadow-sm">
                    <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop" />
                    <AvatarFallback>SJ</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-nordic-dark">Sarah Jenkins</h3>
                    <div className="flex items-center gap-1 text-xs text-mosque font-medium">
                      <Star className="size-3 fill-mosque" />
                      <span>Top Rated Agent</span>
                    </div>
                  </div>
                  <div className="ml-auto flex gap-2">
                    <Button size="icon" variant="secondary" className="rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white transition-colors size-9">
                      <MessageSquare className="size-4" />
                    </Button>
                    <Button size="icon" variant="secondary" className="rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white transition-colors size-9">
                      <Phone className="size-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full bg-mosque hover:bg-mosque/90 text-white py-6 rounded-lg font-medium transition-all shadow-lg shadow-mosque/20 flex items-center justify-center gap-2 group">
                    <Calendar className="size-5 group-hover:scale-110 transition-transform" />
                    Schedule Visit
                  </Button>
                  <Button variant="outline" className="w-full border-nordic-dark/10 hover:border-mosque text-nordic-dark/80 hover:text-mosque py-6 rounded-lg font-medium transition-all flex items-center justify-center gap-2">
                    <Mail className="size-5" />
                    Contact Agent
                  </Button>
                </div>
              </div>

              {/* Map Preview placeholder */}
              <div className="bg-white p-2 rounded-xl shadow-sm border border-mosque/5">
                <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-100">
                  <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                    <MapPin className="text-mosque size-8" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-white/90 text-[10px] font-bold px-2 py-1 rounded shadow-sm text-nordic-dark">
                    View on Map
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
