import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { supabase, BACKEND_ON } from "../lib/supabase.js";
import {
  PRODUCTS as STATIC_PRODUCTS,
  CATS as STATIC_CATS,
  ACC_TYPES as STATIC_ACC,
} from "../data/products.js";

const Ctx = createContext(null);
export const useProducts = () => useContext(Ctx);

const norm = (p) => ({
  ...p,
  price: Number(p.price),
  mrp: p.mrp != null ? Number(p.mrp) : null,
  cats: p.cats || [],
  stock: p.stock == null ? null : Number(p.stock),
  note: p.note || "",
  tint: p.tint || "#F7B6D2",
});

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState(
    BACKEND_ON ? [] : STATIC_PRODUCTS.map(norm),
  );
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(BACKEND_ON);

  const reload = useCallback(async () => {
    if (!BACKEND_ON) return;
    const [p, c] = await Promise.all([
      supabase
        .from("products_public")
        .select("*")
        .order("sort")
        .order("created_at"),
      supabase.from("categories").select("*").order("sort"),
    ]);
    if (!p.error) setProducts((p.data || []).map(norm));
    if (!c.error) setCategories(c.data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const value = useMemo(() => {
    const cats = {};
    const accTypes = {};
    if (BACKEND_ON) {
      categories
        .filter((c) => !c.parent)
        .forEach((c) => {
          cats[c.key] = c.name;
        });
      categories
        .filter((c) => c.parent === "accessories")
        .forEach((c) => {
          accTypes[c.key] = c.name;
        });
    } else {
      Object.assign(cats, STATIC_CATS);
      Object.assign(accTypes, STATIC_ACC);
    }
    const map = new Map(products.map((p) => [p.id, p]));
    return {
      products,
      cats,
      accTypes,
      loading,
      reload,
      byId: (id) => map.get(id),
    };
  }, [products, categories, loading, reload]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
