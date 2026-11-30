import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useProducts } from "./ProductsContext.jsx";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const { byId } = useProducts();
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ks-cart")) || {};
    } catch {
      return {};
    }
  });
  const [open, setOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastShow, setToastShow] = useState(false);
  const timer = useRef();

  useEffect(() => {
    try {
      localStorage.setItem("ks-cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    setToastShow(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastShow(false), 2200);
  }, []);

  const add = useCallback(
    (id, qty = 1) => {
      setCart((c) => ({ ...c, [id]: (c[id] || 0) + qty }));
      toast(`✿ ${byId(id)?.name || "Item"} added`);
    },
    [toast, byId],
  );
  const inc = (id) =>
    setCart((c) => {
      const st = byId(id)?.stock;
      if (st != null && (c[id] || 0) >= st) return c;
      return { ...c, [id]: (c[id] || 0) + 1 };
    });
  const dec = (id) =>
    setCart((c) => {
      const n = { ...c, [id]: Math.max(0, (c[id] || 0) - 1) };
      if (!n[id]) delete n[id];
      return n;
    });
  const remove = (id) =>
    setCart((c) => {
      const n = { ...c };
      delete n[id];
      return n;
    });

  const items = useMemo(
    () =>
      Object.entries(cart)
        .filter(([id, q]) => q > 0 && byId(id))
        .map(([id, q]) => ({ product: byId(id), qty: q })),
    [cart, byId],
  );
  const count = items.reduce((a, i) => a + i.qty, 0);
  const total = items.reduce((a, i) => a + i.product.price * i.qty, 0);

  const clear = () => setCart({});

  const value = {
    items,
    count,
    total,
    add,
    inc,
    dec,
    remove,
    open,
    setOpen,
    toast,
    toastMsg,
    toastShow,
    clear,
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
