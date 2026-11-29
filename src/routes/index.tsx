import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, MapPin, Wheat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FlavorStrip, OrderButton } from "@/components/elotes/site";
import { MenuSection } from "@/components/elotes/menu";
import { pageHead } from "@/lib/page-head";
import hero from "@/assets/elotes-hero.jpg";
import esquites from "@/assets/esquites.jpg";
export const Route = createFileRoute("/")({
  head: () => pageHead("El Señor de los Elotes | Elotes en Colli Urbano, Zapopan", "¡El auténtico sabor del elote! Elotes preparados, verduras cocidas y Tostielotes en Colli Urbano, Zapopan. Personaliza tu pedido y visítanos."),
  component: Index,
});
function Index() {
 return <><section className="hero"><img className="hero-photo" src={hero} alt="Elotes preparados con crema, queso y chile, acompañados de limón" width={1536} height={1024} fetchPriority="high" /><div className="wrap"><div className="hero-copy"><span className="eyebrow location-pill"><MapPin size={14} /> COLLI URBANO, ZAPOPAN</span><h1>¡El auténtico<br />sabor <span>del elote!</span></h1><p>Elotes, verduras cocidas y mucho sabor.<br />¡Preparamos tu antojo como más te gusta!</p><div className="hero-actions"><Button asChild variant="chili" size="lg"><Link to="/menu">Ver nuestro menú <ArrowRight /></Link></Button><OrderButton /></div><div className="hero-note"><Heart size={15} /> Preparados al momento, con mucho corazón.</div></div></div><div className="food-stamp"><Wheat size={24} /><span>¡Puro</span><span>antojo!</span></div></section><FlavorStrip /><MenuSection /><section className="section bg-secondary"><div className="wrap story-layout"><img className="story-photo" src={esquites} width={1024} height={1024} alt="Elote en vaso con crema, queso y chile" loading="lazy" /><div className="story-text"><span className="eyebrow text-destructive">TRADICIÓN QUE SE ANTOJA</span><h2>El Señor de los Elotes.<br />Mucho sabor, de corazón.</h2><p>Un elote calientito, tus ingredientes favoritos y ese toque especial de salsa. Aquí cada antojo tiene su combinación perfecta.</p><Button asChild variant="brand" className="mt-4"><Link to="/nosotros">Conoce nuestra historia <ArrowRight /></Link></Button></div></div></section><section className="section"><div className="wrap text-center"><span className="eyebrow text-destructive"><MapPin size={15} /> AQUÍ NOS ENCUENTRAS</span><h2 className="text-4xl mt-3 mb-4">¡Tu próximo antojo está en Colli Urbano!</h2><p className="text-muted-foreground mb-6">Av. Enrique Ladrón de Guevara 1202A · Zapopan, Jalisco</p><Button asChild variant="outline"><Link to="/ubicacion"><MapPin /> ¡Ven a visitarnos! <ArrowRight /></Link></Button></div></section></>;
}
