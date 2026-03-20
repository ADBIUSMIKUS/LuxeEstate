import { Star, MessageSquare, Phone, Calendar, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface AgentContactProps {
  agent: {
    name: string;
    role: string;
    image: string;
  };
}

export function AgentContact({ agent }: AgentContactProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Avatar className="size-14 border-2 border-white shadow-sm">
          <AvatarImage src={agent.image} />
          <AvatarFallback>{agent.name[0]}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-semibold text-nordic-dark">{agent.name}</h3>
          <div className="flex items-center gap-1 text-xs text-mosque font-medium">
            <Star className="size-3 fill-mosque" />
            <span>{agent.role}</span>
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
  );
}
