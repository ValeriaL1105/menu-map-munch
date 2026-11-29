import { describe, expect, it } from "vitest";
import { business, orderMessage, priceLabel, products, vegetableOptions, whatsappLink, type OrderItem } from "@/lib/catalog";
const item: OrderItem = { product: "Elote especial", ingredients: ["Crema", "Queso"], salsa: "Consultar salsas disponibles", quantity: 2, comments: "Sin mayonesa" };
describe("Business rules", () => {
  it("includes the products shown in the original menu", () => {
    expect(products.find(p => p.id === "vaso")?.name).toBe("Elote en vaso");
    expect(products.find(p => p.id === "dorielotes")?.name).toBe("Dorielotes");
    expect(products.find(p => p.id === "garbanzo")?.ingredients).toEqual(["Garbanzo"]);
  });
  it("offers the vegetables and additions shown in the original menu", () => {
    expect(vegetableOptions).toEqual(["Papa", "Chayote", "Brócoli", "Garbanzo", "Huevo cocido"]);
  });
  it("shows Consulta precio for an unknown price", () => { expect(priceLabel(null)).toBe("Consulta precio"); });
  it("does not assign invented catalog prices", () => { expect(products.every(p => p.price === null)).toBe(true); });
  it("does not invent a WhatsApp number", () => { expect(business.whatsapp).toBe(""); expect(whatsappLink("", [item])).toBeNull(); });
  it("preserves the supplied business address", () => { expect(business.address).toBe("Av. Enrique Ladrón de Guevara 1202A, Colli Urbano, 45070 Zapopan, Jalisco, México"); });
  it("does not invent hours or social accounts", () => { expect(business.hours).toBe(""); expect(business.socialLinks).toEqual([]); });
  it("generates the requested order format with preparation, quantity and comments", () => {
    expect(orderMessage([item])).toBe("¡Hola! Quiero realizar un pedido en El Señor de los Elotes.\n\nMi pedido:\n\nProducto: Elote especial\nPreparación: Crema, Queso, Consultar salsas disponibles\nCantidad: 2\nComentarios: Sin mayonesa\n\n¿Me pueden confirmar disponibilidad y precio?");
  });
  it("encodes the whole order into a configured WhatsApp link", () => {
    const link = whatsappLink("+52 33 1234 5678", [item]);
    expect(link?.split("?")[0]).toBe("https://wa.me/523312345678");
    expect(new URL(link ?? "https://example.invalid").searchParams.get("text")).toBe(orderMessage([item]));
  });
});
