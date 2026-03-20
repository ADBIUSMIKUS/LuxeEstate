import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AboutPropertyProps {
  description: string;
}

export function AboutProperty({ description }: AboutPropertyProps) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
      <h2 className="text-lg font-semibold mb-4 text-nordic-dark">About this home</h2>
      <div className="prose prose-slate max-w-none text-nordic-muted leading-relaxed">
        <p className="whitespace-pre-line">
          {description}
        </p>
      </div>
      <Button variant="link" className="mt-4 text-mosque font-semibold text-sm p-0 h-auto flex items-center gap-1 hover:gap-2 transition-all">
        Read more
        <ChevronRight className="size-4" />
      </Button>
    </div>
  );
}
