import { Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MortgageCalculatorProps {
  estimatedPayment: string;
}

export function MortgageCalculator({ estimatedPayment }: MortgageCalculatorProps) {
  return (
    <div className="bg-mosque/5 p-6 rounded-xl border border-mosque/10 flex flex-col sm:flex-row items-center justify-between gap-6">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-white rounded-full text-mosque shadow-sm">
          <Calculator className="size-6" />
        </div>
        <div>
          <h3 className="font-semibold text-nordic-dark">Estimated Payment</h3>
          <p className="text-sm text-nordic-muted">Starting from <strong className="text-mosque">{estimatedPayment}</strong> with 20% down</p>
        </div>
      </div>
      <Button variant="outline" className="whitespace-nowrap bg-white border-nordic-dark/10 rounded-lg text-sm font-semibold hover:border-mosque transition-colors text-nordic-dark h-10">
        Calculate Mortgage
      </Button>
    </div>
  );
}
