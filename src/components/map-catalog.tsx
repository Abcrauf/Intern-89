import { useMemo, useState } from "react";
import { Bath, BedDouble, ChefHat, Compass, Layers, MessageCircle, Ruler, Search, Send } from "lucide-react";
import { HOUSE_MAPS, HouseMap } from "@/lib/estimator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function MapCatalog({ onApply }: { onApply: (m: HouseMap) => void }) {
  const [q, setQ] = useState("");
  const [marla, setMarla] = useState("all");
  const [beds, setBeds] = useState("all");
  const [style, setStyle] = useState("all");

  const filtered = useMemo(() => {
    return HOUSE_MAPS.filter((m) => {
      if (q && !`${m.title} ${m.dimensions} ${m.style}`.toLowerCase().includes(q.toLowerCase())) return false;
      if (marla !== "all" && String(m.marla) !== marla) return false;
      if (beds !== "all") {
        if (beds === "5+" ? m.bedrooms < 5 : String(m.bedrooms) !== beds) return false;
      }
      if (style !== "all" && m.style !== style) return false;
      return true;
    });
  }, [q, marla, beds, style]);

  return (
    <div className="space-y-6">
      <Card className="border-border/60 shadow-card">
        <CardContent className="grid gap-3 p-4 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by size, dimensions, or style..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={marla} onValueChange={setMarla}>
            <SelectTrigger><SelectValue placeholder="Marla" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All sizes</SelectItem>
              <SelectItem value="3">3 Marla</SelectItem>
              <SelectItem value="5">5 Marla</SelectItem>
              <SelectItem value="7">7 Marla</SelectItem>
              <SelectItem value="10">10 Marla</SelectItem>
              <SelectItem value="20">1 Kanal</SelectItem>
            </SelectContent>
          </Select>
          <Select value={beds} onValueChange={setBeds}>
            <SelectTrigger><SelectValue placeholder="Bedrooms" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any beds</SelectItem>
              <SelectItem value="2">2 Bed</SelectItem>
              <SelectItem value="3">3 Bed</SelectItem>
              <SelectItem value="4">4 Bed</SelectItem>
              <SelectItem value="5+">5+ Bed</SelectItem>
            </SelectContent>
          </Select>
          <Select value={style} onValueChange={setStyle}>
            <SelectTrigger><SelectValue placeholder="Style" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All styles</SelectItem>
              <SelectItem value="Modern">Modern</SelectItem>
              <SelectItem value="Spanish">Spanish</SelectItem>
              <SelectItem value="Classical">Classical</SelectItem>
              <SelectItem value="Minimalist">Minimalist</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed p-12 text-center text-muted-foreground">
          No maps match your filters. Try widening the search.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((m) => <MapCard key={m.id} m={m} onApply={onApply} />)}
        </div>
      )}
    </div>
  );
}

function MapCard({ m, onApply }: { m: HouseMap; onApply: (m: HouseMap) => void }) {
  const inquire = () => {
    const msg = encodeURIComponent(`Hi! I'm interested in map ${m.id} — ${m.title} (${m.dimensions}, ${m.marla} Marla).`);
    window.open(`https://wa.me/923000000000?text=${msg}`, "_blank");
  };
  return (
    <Card className="group overflow-hidden border-border/60 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-muted to-accent/30">
        <FloorplanSVG dims={m.dimensions} />
        {m.featured && (
          <Badge className="absolute left-3 top-3 bg-gradient-primary text-primary-foreground border-0">Featured</Badge>
        )}
        <div className="absolute right-3 top-3 rounded-md bg-background/90 px-2 py-1 text-xs font-semibold backdrop-blur">
          {m.marla} Marla
        </div>
      </div>
      <CardContent className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-semibold leading-tight">{m.title}</h3>
            <p className="text-xs text-muted-foreground">Map ID: {m.id} · {m.style}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5"><Ruler className="h-3.5 w-3.5" /> {m.dimensions}</span>
          <span className="flex items-center gap-1.5"><Compass className="h-3.5 w-3.5" /> {m.facing}</span>
          <span className="flex items-center gap-1.5"><BedDouble className="h-3.5 w-3.5" /> {m.bedrooms} Bed</span>
          <span className="flex items-center gap-1.5"><Bath className="h-3.5 w-3.5" /> {m.bathrooms} Bath</span>
          <span className="flex items-center gap-1.5"><ChefHat className="h-3.5 w-3.5" /> {m.kitchens} Kitchen</span>
          <span className="flex items-center gap-1.5"><Layers className="h-3.5 w-3.5" /> {m.floors} Floor</span>
        </div>
        <div className="flex gap-2 pt-1">
          <Button size="sm" className="flex-1" onClick={() => onApply(m)}>
            <Send className="mr-1.5 h-3.5 w-3.5" /> Apply to Estimator
          </Button>
          <Button size="sm" variant="outline" onClick={inquire}>
            <MessageCircle className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function FloorplanSVG({ dims }: { dims: string }) {
  // simple deterministic pattern based on dims
  return (
    <svg viewBox="0 0 200 150" className="h-full w-full transition-transform duration-500 group-hover:scale-105">
      <defs>
        <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-muted-foreground/30" />
        </pattern>
      </defs>
      <rect width="200" height="150" fill="url(#grid)" />
      <g fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
        <rect x="20" y="20" width="160" height="110" />
        <line x1="20" y1="75" x2="180" y2="75" />
        <line x1="90" y1="20" x2="90" y2="75" />
        <line x1="130" y1="75" x2="130" y2="130" />
        <rect x="30" y="30" width="50" height="35" className="fill-primary/10" />
        <rect x="100" y="30" width="70" height="35" className="fill-primary/5" />
        <rect x="30" y="85" width="90" height="35" className="fill-primary/5" />
        <rect x="140" y="85" width="30" height="35" className="fill-primary/10" />
      </g>
      <text x="100" y="145" textAnchor="middle" className="fill-muted-foreground text-[8px]">{dims}</text>
    </svg>
  );
}
