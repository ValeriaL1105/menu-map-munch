import { createContext, useContext, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clipboard, Heart, Leaf, MapPin, Menu as MenuIcon, MessageCircle, Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { business, ingredients, vegetableOptions, orderMessage, products, sauces, whatsappLink, type OrderItem, type Product } from "@/lib/catalog";
import originalLogo from "@/assets/el-senor-logo-original.png.asset.json";

type OrderContextValue = { customize: (product?: Product) => void; showOrder: () => void };
const OrderContext = createContext<OrderContextValue>({ customize: () => {}, showOrder: () => {} });
export const useOrder = () => useContext(OrderContext);
export function SiteShell({ children }: { children: ReactNode }) {
  const [mobile, setMobile] = useState(false);
  const [mode, setMode] = useState<"customize" | "cart" | null>(null);
  const [productId, setProductId] = useState("especial");
  const [chosen, setChosen] = useState<string[]>(["Crema", "Queso"]);
  const [salsa, setSalsa] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [comments, setComments] = useState("");
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const product = products.find(p => p.id === productId);
  function customize(p = products[0]) {
    if (!p) return;
    setProductId(p.id); setChosen(p.ingredients); setSalsa(""); setQuantity(1); setComments(""); setMode("customize");
  }
  function showOrder() { setCopied(false); setCopyError(false); if (cart.length) setMode("cart"); else customize(); }
  function addItem() {
    if (!product) return;
    setCart([...cart, { product: product.name, ingredients: chosen, salsa, quantity, comments }]); setMode("cart"); setCopied(false);
  }
  const url = whatsappLink(business.whatsapp, cart);
  return <OrderContext.Provider value={{ customize, showOrder }}>
    <header className="site-header"><div className="wrap header-inner">
      <Link to="/" className="brand" aria-label="El Señor de los Elotes, inicio" onClick={() => setMobile(false)}><img className="original-logo" src={originalLogo.url} width={173} height={116} alt="Logotipo original de El Señor de los Elotes" /></Link>
      <nav aria-label="Navegación principal" className={`nav-links ${mobile ? "open" : ""}`}>
        <Link to="/" activeProps={{ className: "active" }} activeOptions={{ exact: true }} onClick={() => setMobile(false)}>Inicio</Link>
        <Link to="/menu" activeProps={{ className: "active" }} onClick={() => setMobile(false)}>Nuestro menú</Link>
        <Link to="/nosotros" activeProps={{ className: "active" }} onClick={() => setMobile(false)}>Nosotros</Link>
        <Link to="/ubicacion" activeProps={{ className: "active" }} onClick={() => setMobile(false)}>Ubicación</Link>
      </nav>
      <Button variant="brand" className="header-order" onClick={showOrder}><MessageCircle /> Pedir por WhatsApp {cart.length > 0 && <span>({cart.reduce((sum,item) => sum + item.quantity, 0)})</span>}</Button>
      <Button className="mobile-menu-toggle" size="icon" variant="ghost" aria-label={mobile ? "Cerrar menú" : "Abrir menú"} aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <MenuIcon />}</Button>
    </div></header>
    <main>{children}</main>
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <h3>El Señor de los Elotes</h3>
          <p>El sabor de la tradición, preparado a tu gusto.</p>
          <p>Colli Urbano · Zapopan, Jalisco</p>
        </div>
        <div className="footer-links">
          <Link to="/menu">Menú</Link>
          <Link to="/nosotros">Nosotros</Link>
          <Link to="/ubicacion">Visítanos</Link>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4 text-xs">
          <img
            src="/logo-cucei.png"
            alt="Logo de CUCEI"
            className="h-14 w-auto object-contain bg-white/90 rounded-md p-1.5"
          />
          <div className="space-y-1 text-center sm:text-left">
            <p><strong>Alumno:</strong> Valeria Lizzeth Pérez Molgado</p>
            <p><strong>Materia:</strong> Desarrollo de Aplicaciones Web en la Nube y Móviles</p>
            <p><strong>Profesor:</strong> Mtro. Zeus</p>
            <p><strong>Calendario:</strong> 2026-B</p>
          </div>
        </div>
      </div>
    </footer>
    <Button variant="brand" className="whatsapp-float" onClick={showOrder} aria-label="Preparar pedido por WhatsApp" title="Preparar pedido por WhatsApp"><MessageCircle /></Button>
    <Dialog open={mode !== null} onOpenChange={open => { if (!open) setMode(null); }}><DialogContent className="order-dialog">
      <DialogTitle>{mode === "customize" ? "¡Arma tu antojo!" : "Tu pedido"}</DialogTitle>
      <DialogDescription>{mode === "customize" ? "A tu gusto, con tus ingredientes favoritos." : "Confirma tus combinaciones antes de enviarlas."}</DialogDescription>
      {mode === "customize" ? <div>
        <label className="field-label" htmlFor="product">¿Qué se te antoja?</label>
        <select id="product" className="field" value={productId} onChange={e => { setProductId(e.target.value); setChosen(products.find(p => p.id === e.target.value)?.ingredients ?? []); }}>{products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
        <span className="field-label">Tus ingredientes</span><div className="ingredient-grid">{ingredients.map(i => <label key={i}><input type="checkbox" checked={chosen.includes(i)} onChange={e => setChosen(e.target.checked ? [...chosen, i] : chosen.filter(c => c !== i))} />{i}</label>)}</div>
        {product?.category === "Verduras cocidas" && <><span className="field-label">Tus verduritas y complementos</span><div className="ingredient-grid">{vegetableOptions.map(i => <label key={i}><input type="checkbox" checked={chosen.includes(i)} onChange={e => setChosen(e.target.checked ? [...chosen, i] : chosen.filter(c => c !== i))} />{i}</label>)}</div></>}
        <label className="field-label" htmlFor="salsa">El toque de salsa</label><select className="field" id="salsa" value={salsa} onChange={e => setSalsa(e.target.value)}><option value="">Sin salsa</option>{sauces.map(s => <option key={s} value={s}>{s}</option>)}<option value="Consultar salsas disponibles">Consultar salsas disponibles</option></select>
        <label className="field-label">Cantidad</label><div className="quantity"><Button size="icon" variant="outline" aria-label="Reducir cantidad" disabled={quantity <= 1} onClick={() => setQuantity(Math.max(1,quantity-1))}><Minus /></Button><output aria-label="Cantidad de productos">{quantity}</output><Button size="icon" variant="outline" aria-label="Aumentar cantidad" onClick={() => setQuantity(quantity+1)}><Plus /></Button></div>
        <label className="field-label" htmlFor="comments">¿Algo más para tu antojo?</label><textarea className="field" id="comments" rows={2} placeholder="Ingredientes adicionales, preparación o comentarios…" value={comments} onChange={e => setComments(e.target.value)} />
        <div className="order-summary"><h3>Tu combinación</h3><p className="text-sm">{quantity} × {product?.name}</p><p className="text-sm text-muted-foreground mt-1">{chosen.join(", ") || "Sin complementos"}{salsa && ` · ${salsa}`}</p><p className="text-xs text-muted-foreground mt-2">Consulta precio · Sujeto a disponibilidad</p></div>
        <Button variant="brand" className="w-full" size="lg" onClick={addItem}><ShoppingBag /> Agregar a mi pedido <ArrowRight /></Button>
      </div> : <div>
        {cart.map((item,index) => <div className="cart-item" key={index}><div><strong>{item.product}</strong><p>{item.ingredients.join(", ") || "Sin complementos"}{item.salsa && ` · ${item.salsa}`}</p>{item.comments && <p>{item.comments}</p>}<div className="quantity"><Button size="icon" variant="outline" aria-label={`Reducir ${item.product}`} disabled={item.quantity <= 1} onClick={() => setCart(cart.map((c,i) => i === index ? { ...c, quantity: Math.max(1,c.quantity-1) } : c))}><Minus /></Button><span>{item.quantity}</span><Button size="icon" variant="outline" aria-label={`Aumentar ${item.product}`} onClick={() => setCart(cart.map((c,i) => i === index ? { ...c, quantity:c.quantity+1 } : c))}><Plus /></Button></div></div><Button size="icon" variant="ghost" aria-label={`Eliminar ${item.product}`} onClick={() => setCart(cart.filter((_,i) => i !== index))}><Trash2 /></Button></div>)}
        {cart.length === 0 && <p className="py-6 text-muted-foreground">Tu pedido está vacío. ¡Agrega algo delicioso!</p>}
        <div className="cart-actions"><Button variant="outline" onClick={() => customize()}><Plus /> Agregar otro producto</Button>{url && cart.length > 0 ? <Button asChild variant="brand"><a href={url} target="_blank" rel="noopener noreferrer"><MessageCircle /> Enviar por WhatsApp</a></Button> : cart.length > 0 && <Button variant="brand" onClick={async () => { try { await navigator.clipboard.writeText(orderMessage(cart)); setCopied(true); setCopyError(false); } catch { setCopyError(true); } }}>{copied ? <Check /> : <Clipboard />}{copied ? "Pedido copiado" : "Copiar mi pedido"}</Button>}</div>
        {!business.whatsapp && <p className="mt-4 text-sm text-muted-foreground" role="status">El número de WhatsApp está pendiente de confirmación. Por ahora puedes copiar tu pedido.</p>}
        {copyError && <div><p role="alert" className="mt-3 text-sm">No fue posible copiar automáticamente. Selecciona y copia tu pedido:</p><textarea className="field mt-2" readOnly rows={7} value={orderMessage(cart)} /></div>}
        <p className="mt-3 text-xs text-muted-foreground">El establecimiento confirma precio y disponibilidad antes de preparar tu pedido.</p>
      </div>}
    </DialogContent></Dialog>
  </OrderContext.Provider>;
}
export function FlavorStrip() { return <div className="flavor-strip"><span><Leaf size={17} /> PREPARADOS AL MOMENTO</span><span><Heart size={17} /> MUCHO SABOR, MUCHA TRADICIÓN</span><span><Sparkles size={17} /> A TU GUSTO, SIEMPRE</span></div>; }
export function OrderButton() { const { showOrder } = useOrder(); return <Button variant="brand" size="lg" onClick={showOrder}><MessageCircle /> Pedir por WhatsApp</Button>; }
export function Address() { return <p className="flex items-start gap-3"><MapPin className="shrink-0 mt-1 text-primary" />{business.address}</p>; }
