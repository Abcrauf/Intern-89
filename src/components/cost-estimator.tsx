import { useMemo, useState } from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Download, Sparkles, TrendingUp } from "lucide-react";
import {
  CLASS_RATES,
  ConstructionClass,
  EstimatorInput,
  LOCATIONS,
  PLOT_SIZES,
  estimate,
  formatPKR,
} from "@/lib/estimator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--primary-glow)",
];

export type EstimatorProps = {
  initial?: Partial<EstimatorInput> & { plotId?: string };
};

export function CostEstimator({ initial }: EstimatorProps) {
  const [plotId, setPlotId] = useState(initial?.plotId ?? "5m");
  const [customSqft, setCustomSqft] = useState<number>(0);
  const [floors, setFloors] = useState<number>(initial?.floors ?? 2);
  const [klass, setKlass] = useState<ConstructionClass>(initial?.klass ?? "A");
  const [loc, setLoc] = useState("lhr");
  const [leadOpen, setLeadOpen] = useState(false);

  const sqft = plotId === "custom" ? customSqft : PLOT_SIZES.find((p) => p.id === plotId)?.sqft ?? 1125;
  const location = LOCATIONS.find((l) => l.id === loc) ?? LOCATIONS[0];

  const result = useMemo(
    () =>
      estimate({
        sqft: sqft || 100,
        floors,
        klass,
        locationMultiplier: location.multiplier,
      }),
    [sqft, floors, klass, location],
  );

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      {/* Inputs */}
      <Card className="lg:col-span-2 border-border/60 shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Sparkles className="h-5 w-5 text-primary" />
            Configure your build
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Plot size</Label>
            <Select value={plotId} onValueChange={setPlotId}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {PLOT_SIZES.map((p) => (
                  <SelectItem key={p.id} value={p.id}>{p.label} · {p.sqft} sq.ft</SelectItem>
                ))}
                <SelectItem value="custom">Custom sq.ft</SelectItem>
              </SelectContent>
            </Select>
            {plotId === "custom" && (
              <Input
                type="number"
                min={100}
                placeholder="Enter square feet"
                value={customSqft || ""}
                onChange={(e) => setCustomSqft(Number(e.target.value))}
                className="mt-2"
              />
            )}
          </div>

          <div className="space-y-2">
            <Label>Number of floors</Label>
            <RadioGroup
              value={String(floors)}
              onValueChange={(v) => setFloors(Number(v))}
              className="grid grid-cols-3 gap-2"
            >
              {[
                { v: 1, label: "Single" },
                { v: 2, label: "Double" },
                { v: 3, label: "Triple" },
              ].map((f) => (
                <label
                  key={f.v}
                  htmlFor={`floors-${f.v}`}
                  className={`cursor-pointer rounded-lg border px-4 py-3 text-center text-sm transition-all ${
                    floors === f.v
                      ? "border-primary bg-primary/10 font-semibold text-primary"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <RadioGroupItem id={`floors-${f.v}`} value={String(f.v)} className="sr-only" />
                  {f.label}
                </label>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label>Construction class</Label>
            <Tabs value={klass} onValueChange={(v) => setKlass(v as ConstructionClass)}>
              <TabsList className="grid w-full grid-cols-3">
                {(Object.keys(CLASS_RATES) as ConstructionClass[]).map((k) => (
                  <TabsTrigger key={k} value={k}>{CLASS_RATES[k].label}</TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          <div className="space-y-2">
            <Label>City / Location</Label>
            <Select value={loc} onValueChange={setLoc}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {LOCATIONS.map((l) => (
                  <SelectItem key={l.id} value={l.id}>{l.name} · x{l.multiplier}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Output */}
      <div className="lg:col-span-3 space-y-6">
        <Card className="overflow-hidden border-border/60 shadow-elegant">
          <div className="bg-gradient-primary p-6 text-primary-foreground">
            <p className="text-sm uppercase tracking-widest opacity-80">Estimated total</p>
            <p className="mt-2 font-display text-4xl font-bold sm:text-5xl">
              {formatPKR(result.total)}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm opacity-90">
              <span>Covered area: <b>{result.totalArea.toLocaleString()}</b> sq.ft</span>
              <span>Grey: {formatPKR(result.greyCost)}</span>
              <span>Finishing: {formatPKR(result.finishingCost)}</span>
            </div>
          </div>
          <CardContent className="grid gap-6 p-6 md:grid-cols-2">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={result.breakdown}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={90}
                    paddingAngle={2}
                  >
                    {result.breakdown.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => formatPKR(v)} contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3">
              <h4 className="flex items-center gap-2 font-semibold">
                <TrendingUp className="h-4 w-4 text-primary" /> Material split
              </h4>
              <ul className="space-y-1.5 text-sm">
                {result.breakdown.map((b, i) => (
                  <li key={b.name} className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
                      {b.name}
                    </span>
                    <span className="tabular-nums text-muted-foreground">{formatPKR(b.value)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Detailed Bill of Quantities</CardTitle>
            <Button onClick={() => setLeadOpen(true)} className="glow-btn">
              <Download className="mr-2 h-4 w-4" /> Download PDF Estimate
            </Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="py-2">Item</th>
                    <th className="py-2 text-right">Qty</th>
                    <th className="py-2">Unit</th>
                    <th className="py-2 text-right">Rate</th>
                    <th className="py-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {result.boq.map((b) => (
                    <tr key={b.item} className="border-b last:border-b-0">
                      <td className="py-2.5 font-medium">{b.item}</td>
                      <td className="py-2.5 text-right tabular-nums">{b.qty.toLocaleString()}</td>
                      <td className="py-2.5 text-muted-foreground">{b.unit}</td>
                      <td className="py-2.5 text-right tabular-nums">{b.rate.toLocaleString()}</td>
                      <td className="py-2.5 text-right font-semibold tabular-nums">{formatPKR(b.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      <LeadDialog open={leadOpen} onOpenChange={setLeadOpen} total={result.total} />
    </div>
  );
}

function LeadDialog({ open, onOpenChange, total }: { open: boolean; onOpenChange: (v: boolean) => void; total: number }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || phone.length < 7) {
      toast.error("Please fill in all fields correctly.");
      return;
    }
    const leads = JSON.parse(localStorage.getItem("mc_leads") || "[]");
    leads.push({ name, email, phone, total, ts: Date.now() });
    localStorage.setItem("mc_leads", JSON.stringify(leads));
    toast.success("Estimate ready! Check your email shortly.");
    onOpenChange(false);
    setName(""); setEmail(""); setPhone("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Get your detailed PDF estimate</DialogTitle>
          <DialogDescription>
            We'll send a full BOQ + phase-wise cost breakdown to your inbox — free.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="ld-name">Full Name</Label>
            <Input id="ld-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={100} required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ld-email">Email</Label>
            <Input id="ld-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={255} required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ld-phone">Phone (WhatsApp)</Label>
            <Input id="ld-phone" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={20} required />
          </div>
          <DialogFooter>
            <Button type="submit" className="w-full glow-btn">
              <Download className="mr-2 h-4 w-4" /> Send my estimate
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
