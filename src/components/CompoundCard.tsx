import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface CompoundCardProps {
  compound: {
    id: string;
    name: string;
    location: string;
    starting_price: number;
    images?: string[];
  };
  variant?: "standard" | "luxury";
}

const CompoundCard = ({ compound, variant = "standard" }: CompoundCardProps) => {
  if (variant === "luxury") {
    return (
      <Link 
        to={`/compound/${compound.id}`}
        className="group relative h-[450px] rounded-[2.5rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 block"
      >
        <img 
          src={compound.images?.[0] || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80'} 
          alt={compound.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        
        <div className="absolute top-6 left-6">
           <Badge className="bg-white/10 backdrop-blur-xl text-white font-bold border border-white/20 px-4 py-1.5 rounded-full shadow-xl">
             Luxury Estate
           </Badge>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8 text-white transition-all duration-700 bg-gradient-to-t from-black via-black/40 to-transparent">
          <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
            <h3 className="text-3xl font-extrabold mb-1 tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
              {compound.name}
            </h3>
            <div className="flex items-center gap-2 text-white/70 mb-6">
              <MapPin size={16} className="text-primary" />
              <span className="text-sm font-medium tracking-wide uppercase">{compound.location}</span>
            </div>
            
            <div className="flex items-center justify-between border-t border-white/10 pt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
              <div>
                <p className="text-[10px] text-white/50 uppercase tracking-[0.2em] font-black mb-1">Starting Investment</p>
                <p className="text-2xl font-black text-white">
                  {compound.starting_price?.toLocaleString()} <span className="text-sm font-bold opacity-70">EGP</span>
                </p>
              </div>
              <div className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center shadow-[0_0_30px_rgba(255,165,0,0.4)] hover:scale-110 transition-all duration-300">
                <ArrowRight size={28} />
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/compound/${compound.id}`} className="block group">
      <Card className="overflow-hidden border-none shadow-card hover:shadow-elevated transition-all duration-300 rounded-2xl bg-card">
        <div className="relative aspect-[4/3] overflow-hidden">
          {compound.images && compound.images.length > 0 ? (
            <img
              src={compound.images[0]}
              alt={compound.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <MapPin className="w-10 h-10 text-muted-foreground opacity-20" />
            </div>
          )}
          <div className="absolute top-4 right-4">
            <Badge className="bg-white/90 text-primary font-bold shadow-sm backdrop-blur-sm">
              Featured
            </Badge>
          </div>
        </div>
        
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {compound.name}
            </h3>
          </div>
          
          <div className="flex items-center gap-1 text-muted-foreground mb-4">
            <MapPin size={16} className="text-primary/70" />
            <span className="text-sm line-clamp-1">{compound.location}</span>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-border/50">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Starting Price</p>
              <p className="text-lg font-bold text-primary">
                {compound.starting_price?.toLocaleString()} EGP
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
              <ArrowRight size={20} />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default CompoundCard;
