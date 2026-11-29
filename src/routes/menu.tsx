import { createFileRoute } from "@tanstack/react-router";
import { MenuSection } from "@/components/elotes/menu";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/menu")({ head: () => pageHead("Nuestro menú | El Señor de los Elotes", "Descubre elotes preparados, verduras cocidas, Tostielotes y complementos en Zapopan. Elige ingredientes y personaliza tu antojo."), component: MenuPage });
function MenuPage() { return <><div className="page-title"><span className="eyebrow">EL SEÑOR DE LOS ELOTES</span><h1>Nuestro menú</h1><p>Muchos sabores. Un antojo muy tuyo.</p></div><MenuSection full /></>; }
