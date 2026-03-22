import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-12 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-sm text-[#19322F]/50">
          © 2026 LuxeEstate Inc. All rights reserved.
        </div>
        <div className="flex gap-6">
          <a className="text-[#19322F]/40 hover:text-mosque transition-colors" href="#">
            <span className="sr-only">Facebook</span>
            <Facebook className="size-6" />
          </a>
          <a className="text-[#19322F]/40 hover:text-mosque transition-colors" href="#">
            <span className="sr-only">Twitter</span>
            <Twitter className="size-6" />
          </a>
          <a className="text-[#19322F]/40 hover:text-mosque transition-colors" href="#">
            <span className="sr-only">Instagram</span>
            <Instagram className="size-6" />
          </a>
          <a className="text-[#19322F]/40 hover:text-mosque transition-colors" href="#">
            <span className="sr-only">LinkedIn</span>
            <Linkedin className="size-6" />
          </a>
        </div>
      </div>
    </footer>
  );
}
