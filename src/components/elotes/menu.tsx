import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Carrot, Flame, Plus, SlidersHorizontal, Wheat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products, priceLabel, sauces, vegetableOptions, type Product, type ImageKey } from "@/lib/catalog";
import { useOrder } from "./site";

import especial from "@/assets/elote-especial.PNG";
import amarillo from "@/assets/elote_amarillo.jpg";
import blanco from "@/assets/elote-blanco.jpg";
import crema from "@/assets/elotes-hero.jpg";
import mayonesa from "@/assets/elote-con-mayonesa.jpg";
import mantequilla from "@/assets/elote-con-mantequilla.jpg";
import vaso from "@/assets/elote-en-vaso.jpg";
import verduras from "@/assets/verduras.jpg";
import tosti from "@/assets/tostielotes.jpg";
import papas from "@/assets/papas-elote.jpg";
import dorielotes from "@/assets/dorielotes.jpg";
import esquites from "@/assets/esquites.jpg";
import garbanzo from "@/assets/garbanzo.jpg";
import verduraCremaQueso from "@/assets/verdura-crema-queso.jpg";
import verduraLimonSal from "@/assets/verdura-limon-sal.jpg";
import verduraHuevo from "@/assets/verdura-y-huevo.jpg";

const photos: Record<ImageKey, string> = {
  especial,
  amarillo,
  blanco,
  crema,
  mayonesa,
  mantequilla,
  vaso,
  verduras,
  tosti,
  papas,
  dorielotes,
  esquites,
  garbanzo,
  verduraCremaQueso,
  verduraLimonSal,
  verduraHuevo,
};

export function ProductCard({ product, photo = true }: { product: Product; photo?: boolean }) {
  const { customize } = useOrder();
  return (
    <article className="product-card">
      {photo && (
        <div className="product-photo">
          <img
            src={photos[product.image]}
            className={product.image}
            alt={product.name}
            loading="lazy"
            width={1024}
            height={1024}
          />
          {product.id === "especial" && <span className="product-tag">EL FAVORITO</span>}
        </div>
      )}
      <div className="product-body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-bottom">
          <span>{priceLabel(product.price)}</span>
          <Button variant="outline" onClick={() => customize(product)}>
            <Plus /> Lo quiero
          </Button>
        </div>
      </div>
    </article>
  );
}

export function MenuSection({ full = false }: { full?: boolean }) {
  const [category, setCategory] = useState("Los favoritos");
  const { customize } = useOrder();
  const categories = [
    { name: "Los favoritos", icon: Flame },
    { name: "Elotes", icon: Wheat },
    { name: "Verduras cocidas", icon: Carrot },
    { name: "Antojitos", icon: Plus },
    ...(full ? [{ name: "Salsas y complementos", icon: Flame }] : []),
  ];
  const favorites = products.filter(p => ["especial", "verduras-crema", "tosti"].includes(p.id));
  const visible = category === "Los favoritos" ? favorites : products.filter(p => p.category === category);

  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">HECHOS PARA TU ANTOJO</span>
          <h2>¿Qué se te antoja hoy?</h2>
          <p>Elige tu favorito. Nosotros le ponemos el sabor.</p>
        </div>
        <div className="category-tabs" aria-label="Categorías del menú">
          {categories.map(({ name, icon: Icon }) => (
            <Button
              key={name}
              variant={category === name ? "brand" : "outline"}
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
            >
              <Icon />
              {name}
            </Button>
          ))}
        </div>
        {category === "Salsas y complementos" ? (
          <div className="text-center py-8">
            <h3 className="text-3xl">¡Dale tu toque favorito!</h3>
            <p className="text-muted-foreground mt-4">Crema · Queso · Mayonesa · Mantequilla · Limón · Sal</p>
            <p className="text-muted-foreground mt-3">Para tus verduritas: {vegetableOptions.join(" · ")}</p>
            <p className="text-muted-foreground mt-3">
              {sauces.length
                ? sauces.join(" · ")
                : "Todo acompañado de nuestra variedad de chiles. Pregunta por las opciones disponibles."}
            </p>
            <Button variant="brand" className="mt-6" onClick={() => customize()}>
              <SlidersHorizontal /> Personalizar mi elote
            </Button>
          </div>
        ) : (
          <div className="product-grid">
            {visible.map(p => (
              <ProductCard key={p.id} product={p} photo={true} />
            ))}
          </div>
        )}
        <div className="callout">
          <div>
            <h3>Tu antojo tiene su propia combinación.</h3>
            <p>Elige tus ingredientes y dale ese toque que tanto te gusta.</p>
          </div>
          <Button variant="brand" onClick={() => customize()}>
            <SlidersHorizontal /> Armar mi elote <ArrowRight />
          </Button>
        </div>
        {!full && (
          <div className="text-center mt-7">
            <Button asChild variant="link">
              <Link to="/menu">
                Ver el menú completo <ArrowRight />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
