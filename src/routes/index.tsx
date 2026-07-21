import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Hammer,
  Home,
  Layers3,
  MapPin,
  MessageCircle,
  PencilRuler,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Toaster, toast } from "sonner";
import { ThemeToggle } from "@/components/theme-toggle";
import { CostEstimator } from "@/components/cost-estimator";
import { MapCatalog } from "@/components/map-catalog";
import type { HouseMap } from "@/lib/estimator";
import { PLOT_SIZES } from "@/lib/estimator";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MapCraft — Digital House Maps & Instant Cost Estimator | Pakistan" },
      { name: "description", content: "Design your dream home with 500+ premium 2D/3D house maps and get instant, city-wise construction cost estimates with a detailed Bill of Quantities." },
      { property: "og:title", content: "MapCraft — Digital House Maps & Instant Cost Estimator | Pakistan" },
      { property: "og:description", content: "Design your dream home with 500+ premium 2D/3D house maps and get instant, city-wise construction cost estimates with a detailed Bill of Quantities." },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  const [estimatorInitial, setEstimatorInitial] = useState<{ plotId?: string; floors?: number } | undefined>();
  const estimatorRef = useRef<HTMLDivElement>(null);

  const handleApplyMap = (m: HouseMap) => {
    const plot = PLOT_SIZES.find((p) => p.sqft === m.marla * 225) ?? PLOT_SIZES.find((p) => Math.abs(p.sqft - m.marla * 225) < 200);
    setEstimatorInitial({ plotId: plot?.id ?? "custom", floors: m.floors });
    toast.success(`Map ${m.id} applied to estimator`);
    estimatorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-center" richColors />
      <Header />
      <Hero />
      <Stats />
      <section id="estimator" ref={estimatorRef} className="scroll-mt-24 border-t border-border/50 bg-muted/30 py-20">
        <Container>
          <SectionHead
            eyebrow="Live Cost Estimator"
            title="Every rupee, calculated instantly."
            sub="Configure your plot, floors and finish. Watch materials, labor and BOQ update in real-time."
          />
          <div className="mt-10">
            <CostEstimator key={JSON.stringify(estimatorInitial)} initial={estimatorInitial} />
          </div>
        </Container>
      </section>

      <section id="maps" className="scroll-mt-24 py-20">
        <Container>
          <SectionHead
            eyebrow="500+ Premium Maps"
            title="Find the layout that feels like home."
            sub="Browse curated 2D layouts across every plot size. One click applies the specs to your estimator."
          />
          <div className="mt-10">
            <MapCatalog onApply={handleApplyMap} />
          </div>
        </Container>
      </section>

      <CustomServices />
      <FAQ />
      <ContactSection />
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Badge variant="outline" className="border-primary/30 text-primary">{eyebrow}</Badge>
      <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl">{title}</h2>
      <p className="mt-4 text-muted-foreground">{sub}</p>
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all ${
        scrolled ? "border-b border-border/60 bg-background/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground shadow-elegant">
            <Home className="h-5 w-5" />
          </div>
          <div className="font-display text-lg font-bold leading-tight">
            MapCraft <span className="text-primary">&amp; Cost</span>
          </div>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          <a href="#home" onClick={scrollTo("home")} className="hover:text-primary transition-colors">Home</a>
          <a href="#maps" onClick={scrollTo("maps")} className="hover:text-primary transition-colors">Explore Maps</a>
          <a href="#estimator" onClick={scrollTo("estimator")} className="hover:text-primary transition-colors">Cost Estimator</a>
          <a href="#custom" onClick={scrollTo("custom")} className="hover:text-primary transition-colors">Custom Services</a>
          <a href="#contact" onClick={scrollTo("contact")} className="hover:text-primary transition-colors">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button size="sm" className="glow-btn hidden sm:inline-flex" onClick={scrollTo("contact") as any}>
            Get Free Quote <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-hero">
      <Container className="relative grid gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div className="flex flex-col justify-center animate-fade-in">
          <Badge variant="outline" className="w-fit border-primary/30 bg-background/50 text-primary backdrop-blur">
            <Sparkles className="mr-1.5 h-3 w-3" /> Pakistan's #1 Digital Maps Platform
          </Badge>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] sm:text-6xl">
            Design your dream home &{" "}
            <span className="text-gradient">calculate every rupee</span> instantly.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Premium 2D/3D house plans, city-aware material rates, and a live construction cost estimator that produces contractor-grade BOQs in seconds.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" className="glow-btn" asChild>
              <a href="#estimator">Start Cost Calculator <ArrowRight className="ml-2 h-4 w-4" /></a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#maps">Browse 500+ Maps</a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-primary" /> Bank-grade accuracy</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-primary" /> No signup required</span>
            <span className="flex items-center gap-1.5"><Star className="h-4 w-4 text-primary" /> 4.9/5 by 2,300+ users</span>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute -inset-8 rounded-3xl bg-gradient-primary opacity-20 blur-3xl" />
          <Card className="relative w-full max-w-md rotate-1 border-border/60 shadow-elegant">
            <CardContent className="p-6">
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                <span>Live preview</span>
                <span className="flex items-center gap-1 text-primary"><span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> Updating</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">10 Marla · Double Storey · Lahore</p>
              <p className="mt-1 font-display text-4xl font-bold text-gradient">PKR 1.35 Cr</p>
              <div className="mt-4 space-y-2">
                {[
                  { label: "Grey Structure", pct: 62 },
                  { label: "Finishing", pct: 38 },
                ].map((r) => (
                  <div key={r.label}>
                    <div className="flex justify-between text-xs">
                      <span>{r.label}</span><span className="text-muted-foreground">{r.pct}%</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-gradient-primary" style={{ width: `${r.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs">
                {[
                  { l: "Cement", v: "1,912 bags" },
                  { l: "Steel", v: "9.4 tons" },
                  { l: "Bricks", v: "146k" },
                ].map((s) => (
                  <div key={s.l} className="rounded-lg bg-muted/60 p-2">
                    <div className="font-semibold">{s.v}</div>
                    <div className="text-muted-foreground">{s.l}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </Container>
    </section>
  );
}

function Stats() {
  const items = [
    { v: "10,000+", l: "Happy Homeowners" },
    { v: "500+", l: "Ready-Made Maps" },
    { v: "100%", l: "Accurate Estimations" },
    { v: "24/7", l: "Expert Support" },
  ];
  return (
    <section className="border-y border-border/50 bg-card/50 py-10">
      <Container>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {items.map((s) => (
            <div key={s.l} className="text-center">
              <div className="font-display text-3xl font-bold text-gradient sm:text-4xl">{s.v}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function CustomServices() {
  const services = [
    { icon: PencilRuler, title: "Custom 2D Layouts", price: "from PKR 12,000", desc: "Tailored floor plans built around your plot dimensions and family needs." },
    { icon: Building2, title: "3D Front Elevations", price: "from PKR 25,000", desc: "Photoreal exterior renders with day/night lighting and material swatches." },
    { icon: Layers3, title: "Interior Design", price: "from PKR 45,000", desc: "Room-by-room interiors with furniture layouts, moodboards, and BOQs." },
    { icon: Hammer, title: "Structural Drawings", price: "from PKR 35,000", desc: "Engineer-stamped structural drawings ready for approval and execution." },
  ];
  return (
    <section id="custom" className="scroll-mt-24 border-t border-border/50 bg-muted/30 py-20">
      <Container>
        <SectionHead
          eyebrow="Custom Design Services"
          title="Bespoke designs, delivered by senior architects."
          sub="Prefer a one-of-a-kind home? Our in-house team designs custom maps, elevations, and interiors to spec."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Card key={s.title} className="group border-border/60 shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-elegant">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm font-semibold text-primary">{s.price}</p>
                <p className="mt-3 text-sm text-muted-foreground">{s.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <CustomOrderForm />
      </Container>
    </section>
  );
}

function CustomOrderForm() {
  const [file, setFile] = useState<File | null>(null);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (!String(data.get("name")).trim() || !String(data.get("phone")).trim()) {
      toast.error("Please provide your name and phone.");
      return;
    }
    toast.success("Order received! Our team will call within 24 hours.");
    (e.target as HTMLFormElement).reset();
    setFile(null);
  };
  return (
    <Card className="mx-auto mt-12 max-w-4xl border-border/60 shadow-elegant">
      <CardContent className="p-6 sm:p-8">
        <h3 className="font-display text-2xl font-bold">Order a custom design</h3>
        <p className="mt-1 text-sm text-muted-foreground">Upload plot pictures or dimensions and we'll take it from there.</p>
        <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="co-name">Full name</Label>
            <Input id="co-name" name="name" maxLength={100} required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="co-phone">Phone</Label>
            <Input id="co-phone" name="phone" maxLength={20} required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="co-dims">Plot dimensions</Label>
            <Input id="co-dims" name="dims" placeholder="e.g. 30x60" maxLength={50} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="co-city">City</Label>
            <Input id="co-city" name="city" maxLength={50} />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="co-notes">Requirements</Label>
            <Textarea id="co-notes" name="notes" rows={4} maxLength={1000} placeholder="Bedrooms, style, budget, must-haves..." />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="co-file">Upload plot photo / drawing (optional)</Label>
            <Input id="co-file" type="file" accept="image/*,.pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
            {file && <p className="text-xs text-muted-foreground">Selected: {file.name}</p>}
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" size="lg" className="w-full glow-btn">Order Custom Design</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function FAQ() {
  const items = [
    { q: "How accurate are your cost estimates?", a: "We benchmark against current market rates in each city and update multipliers weekly. Estimates are typically within 5-8% of on-site quotations." },
    { q: "Do you handle map approvals with LDA, CDA, or DHA?", a: "Yes — our custom services include approval-ready drawings and coordination with local authorities across major cities." },
    { q: "Can I customize a ready-made map?", a: "Absolutely. Pick any map, click 'Inquire' and share your changes — our architects revise it typically within 3-5 working days." },
    { q: "What's included in the PDF estimate?", a: "A phase-wise cost sheet, complete Bill of Quantities, material rate breakdown, and a suggested payment schedule for contractors." },
    { q: "Do you deliver outside Punjab?", a: "Yes, we serve all major cities in Pakistan and adjust rates by regional multipliers for accurate estimation." },
  ];
  return (
    <section className="py-20">
      <Container className="max-w-3xl">
        <SectionHead eyebrow="Answers" title="Frequently asked questions" sub="Everything you need before starting construction." />
        <Accordion type="single" collapsible className="mt-10 w-full">
          {items.map((it, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-b border-border/60">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">{it.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{it.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}

function ContactSection() {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name")).trim();
    const phone = String(data.get("phone")).trim();
    if (!name || phone.length < 7) {
      toast.error("Please provide your name and a valid phone.");
      return;
    }
    toast.success("Thanks! We'll be in touch shortly.");
    (e.target as HTMLFormElement).reset();
  };
  return (
    <section id="contact" className="scroll-mt-24 border-t border-border/50 bg-muted/30 py-20">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div>
          <Badge variant="outline" className="border-primary/30 text-primary">Contact</Badge>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl">
            Let's turn your plot into your <span className="text-gradient">forever home.</span>
          </h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            Speak to a design consultant free of charge. Share your plot details and we'll match you with the right map and cost plan.
          </p>
          <div className="mt-8 space-y-4 text-sm">
            <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-primary" /> +923159992709</div>
            <div className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-primary" /> WhatsApp 24/7</div>
            <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-primary" /> Punjab · Karachi · KPK ·&nbsp;&nbsp;Islamabad ·&nbsp;AJK ·&nbsp;Gilgit</div>
            <div className="flex items-center gap-3"><Compass className="h-4 w-4 text-primary" /> daily92info@gmail.com</div>
          </div>
        </div>
        <Card className="border-border/60 shadow-elegant">
          <CardContent className="p-6 sm:p-8">
            <form onSubmit={submit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="c-name">Name</Label>
                <Input id="c-name" name="name" maxLength={100} required />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="c-phone">Phone</Label>
                  <Input id="c-phone" name="phone" maxLength={20} required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="c-plot">Plot location</Label>
                  <Input id="c-plot" name="plot" maxLength={100} />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="c-msg">Message</Label>
                <Textarea id="c-msg" name="msg" rows={5} maxLength={1000} />
              </div>
              <Button type="submit" size="lg" className="w-full glow-btn">Send message</Button>
            </form>
          </CardContent>
        </Card>
      </Container>
    </section>
  );
}

function Footer() {
  const [email, setEmail] = useState("");
  const sub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return toast.error("Enter a valid email");
    toast.success("Subscribed!");
    setEmail("");
  };
  return (
    <footer className="border-t border-border/60 bg-card/40 py-12">
      <Container className="grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground">
              <Home className="h-5 w-5" />
            </div>
            <div className="font-display text-lg font-bold">MapCraft &amp; Cost</div>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Digital house maps and instant construction cost estimation for modern Pakistani homeowners.
          </p>
          <form onSubmit={sub} className="mt-6 flex max-w-sm gap-2">
            <Input placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
        <div>
          <h4 className="font-semibold">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a href="#maps" className="hover:text-primary">House Maps</a></li>
            <li><a href="#estimator" className="hover:text-primary">Cost Estimator</a></li>
            <li><a href="#custom" className="hover:text-primary">Custom Design</a></li>
            <li><a href="#contact" className="hover:text-primary">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Company</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-primary">About</a></li>
            <li><a href="#" className="hover:text-primary">Blog</a></li>
            <li><a href="#" className="hover:text-primary">Privacy</a></li>
            <li><a href="#" className="hover:text-primary">Terms</a></li>
          </ul>
        </div>
      </Container>
      <Container className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
        <span>© {new Date().getFullYear()} MapCraft &amp; Cost. All rights reserved.</span>
        <span>Built for Pakistani homeowners with ❤</span>
      </Container>
    </footer>
  );
}

function WhatsAppFAB() {
  return (
    <a
      href="https://wa.me/923000000000"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-elegant transition-transform hover:scale-110 glow-btn"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
