import { Building2, Search, Bell } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import Link from "next/link";

export function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-[#EEF6F6]/95 backdrop-blur-md border-b border-mosque/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-mosque flex items-center justify-center">
              <Building2 className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[#19322F]">LuxeEstate</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-10">
            <Link className="text-mosque font-semibold text-sm relative py-2" href="#">
              Buy
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-mosque"></span>
            </Link>
            <Link className="text-[#19322F]/70 hover:text-mosque font-semibold text-sm transition-colors py-2" href="#">Rent</Link>
            <Link className="text-[#19322F]/70 hover:text-mosque font-semibold text-sm transition-colors py-2" href="#">Sell</Link>
            <Link className="text-[#19322F]/70 hover:text-mosque font-semibold text-sm transition-colors py-2" href="#">Saved Homes</Link>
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
  );
}
