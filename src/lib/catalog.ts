export const business = {
  name: "El Señor de los Elotes",
  address: "Av. Enrique Ladrón de Guevara 1202A, Colli Urbano, 45070 Zapopan, Jalisco, México",
  whatsapp: "",
  hours: "",
  socialLinks: [] as { label: string; url: string }[],
};
export type Category = "Elotes" | "Verduras cocidas" | "Antojitos";
export type ImageKey =
  | "especial"
  | "amarillo"
  | "blanco"
  | "crema"
  | "mayonesa"
  | "mantequilla"
  | "vaso"
  | "verduras"
  | "tosti"
  | "papas"
  | "dorielotes"
  | "esquites"
  | "garbanzo"
  | "verduraCremaQueso"
  | "verduraLimonSal"
  | "verduraHuevo";;

export type Product = {
  id: string;
  name: string;
  description: string;
  category: Category;
  image: ImageKey;
  price: number | null;
  ingredients: string[];
};

export const ingredients = ["Crema", "Queso", "Mayonesa", "Mantequilla", "Limón", "Sal"];
export const vegetableOptions = ["Papa", "Chayote", "Brócoli", "Garbanzo", "Huevo cocido"];
// Add only confirmed sauce names.
export const sauces: string[] = [];

export const products: Product[] = [
  { id: "especial", name: "Elote especial", description: "Tu elote, tus reglas. Con los ingredientes que más se te antojen.", category: "Elotes", image: "especial", price: null, ingredients: ["Crema", "Queso"] },
  { id: "amarillo", name: "Elote entero amarillo", description: "Dulce, tierno y preparado a tu gusto.", category: "Elotes", image: "amarillo", price: null, ingredients: [] },
  { id: "blanco", name: "Elote entero blanco", description: "El sabor de la tradición, con tu preparación favorita.", category: "Elotes", image: "blanco", price: null, ingredients: [] },
  { id: "crema", name: "Elote con crema y queso", description: "La combinación clásica que siempre se antoja.", category: "Elotes", image: "crema", price: null, ingredients: ["Crema", "Queso"] },
  { id: "mayonesa", name: "Elote con mayonesa", description: "Un clásico cremosito, preparado al momento.", category: "Elotes", image: "mayonesa", price: null, ingredients: ["Mayonesa"] },
  { id: "mantequilla", name: "Elote con mantequilla", description: "Calientito y con ese toque de mantequilla.", category: "Elotes", image: "mantequilla", price: null, ingredients: ["Mantequilla"] },
  { id: "limon", name: "Elote con limón y sal", description: "Sencillo, fresco y lleno de sabor.", category: "Elotes", image: "blanco", price: null, ingredients: ["Limón", "Sal"] },
  { id: "verduras-limon", name: "Verduras con sal y limón", description: "Verduras cocidas con un toque fresco de limón.", category: "Verduras cocidas", image: "verduraLimonSal", price: null, ingredients: ["Sal", "Limón"] },
  { id: "verduras-crema", name: "Verduras con crema y queso", description: "Una combinación llena de color, sabor y antojo.", category: "Verduras cocidas", image: "verduraCremaQueso", price: null, ingredients: ["Crema", "Queso"] },
  { id: "verduras-huevo", name: "Verduras con huevo cocido", description: "Tus verduras favoritas acompañadas de huevo cocido.", category: "Verduras cocidas", image: "verduraHuevo", price: null, ingredients: ["Huevo cocido"] },
  { id: "tosti", name: "Tostielotes", description: "Crujientes, cremositos y con todo el sabor del elote.", category: "Antojitos", image: "tosti", price: null, ingredients: ["Crema", "Queso"] },
  { id: "papas", name: "Papas con elote", description: "Papas, elote, crema y queso. ¡Una mezcla irresistible!", category: "Antojitos", image: "papas", price: null, ingredients: ["Crema", "Queso"] },
  { id: "vaso", name: "Elote en vaso", description: "Todo el sabor del elote, servido en vaso y preparado a tu gusto.", category: "Elotes", image: "vaso", price: null, ingredients: [] },
  { id: "dorielotes", name: "Dorielotes", description: "Elote con Doritos y la preparación que más se te antoje.", category: "Antojitos", image: "dorielotes", price: null, ingredients: [] },
  { id: "verduras-especial", name: "Verduras especiales", description: "Papa, chayote y brócoli con tus complementos favoritos.", category: "Verduras cocidas", image: "verduras", price: null, ingredients: ["Papa", "Chayote", "Brócoli"] },
  { id: "garbanzo", name: "Garbanzo", description: "Acompaña tu antojo con garbanzo.", category: "Verduras cocidas", image: "garbanzo", price: null, ingredients: ["Garbanzo"] },
];

export const priceLabel = (price: number | null) => price === null ? "Consulta precio" : new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(price);
export type OrderItem = { product: string; ingredients: string[]; salsa: string; quantity: number; comments: string };
export function orderMessage(items: OrderItem[]) {
  return `¡Hola! Quiero realizar un pedido en El Señor de los Elotes.\n\nMi pedido:\n\n${items.map(item => `Producto: ${item.product}\nPreparación: ${[...item.ingredients, ...(item.salsa ? [item.salsa] : [])].join(", ") || "Sin complementos"}\nCantidad: ${item.quantity}\nComentarios: ${item.comments || "Sin comentarios"}`).join("\n\n")}\n\n¿Me pueden confirmar disponibilidad y precio?`;
}
export function whatsappLink(phone: string, items: OrderItem[]) {
  const digits = phone.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(orderMessage(items))}` : null;
}
