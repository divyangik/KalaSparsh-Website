import { useCallback, useEffect, useState } from "react";
import { supabase } from "../../lib/supabase.js";
import { Head, Modal, inr, slug } from "./ui.jsx";

const EMPTY = {
  id: "",
  name: "",
  cats: [],
  sub: "",
  price: "",
  mrp: "",
  cost_price: "",
  stock: "",
  note: "",
  description: "",
  img: "",
  tint: "#F7B6D2",
  active: true,
};

export default function Products() {
  const [rows, setRows] = useState(null);
  const [cats, setCats] = useState([]);
  const [edit, setEdit] = useState(null);
  const [q, setQ] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const [p, c] = await Promise.all([
      supabase
        .from("products")
        .select("*")
        .order("sort")
        .order("created_at", { ascending: false }),
      supabase.from("categories").select("*").order("sort"),
    ]);
    setRows(p.data || []);
    setCats(c.data || []);
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const top = cats.filter((c) => !c.parent);
  const subs = cats.filter((c) => c.parent);

  const open = (p) =>
    setEdit(
      p
        ? {
            ...EMPTY,
            ...p,
            mrp: p.mrp ?? "",
            stock: p.stock ?? "",
            sub: p.sub || "",
            _saved: true,
          }
        : { ...EMPTY },
    );
  const set = (k, v) => setEdit((e) => ({ ...e, [k]: v }));
  const toggleCat = (k) =>
    set(
      "cats",
      edit.cats.includes(k)
        ? edit.cats.filter((x) => x !== k)
        : [...edit.cats, k],
    );

  const upload = async (file) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
      return setErr("Only JPG, PNG or WebP images are allowed");
    if (file.size > 2 * 1024 * 1024)
      return setErr("Image is too large — please keep it under 2 MB");
    setBusy(true);
    setErr("");
    const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const { error } = await supabase.storage
      .from("product-images")
      .upload(path, file, { cacheControl: "31536000" });
    setBusy(false);
    if (error) return setErr(error.message);
    set(
      "img",
      supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl,
    );
  };

  const save = async (e) => {
    e.preventDefault();
    setErr("");
    if (!edit.name.trim()) return setErr("Name is required");
    if (edit.price === "" || Number(edit.price) < 0)
      return setErr("Enter a valid selling price");
    if (!edit.cats.length) return setErr("Select at least one category");
    const row = {
      id: edit._saved ? edit.id : slug(edit.name) || `p-${Date.now()}`,
      name: edit.name.trim(),
      cats: edit.cats,
      sub: edit.sub || null,
      price: Number(edit.price),
      mrp: edit.mrp === "" ? null : Number(edit.mrp),
      cost_price: Number(edit.cost_price || 0),
      stock: edit.stock === "" ? null : parseInt(edit.stock, 10),
      note: edit.note,
      description: edit.description || null,
      img: edit.img || null,
      tint: edit.tint,
      active: edit.active,
    };
    setBusy(true);
    const { error } = edit._saved
      ? await supabase.from("products").update(row).eq("id", row.id)
      : await supabase.from("products").insert(row);
    setBusy(false);
    if (error)
      return setErr(
        error.code === "23505"
          ? "A product with this name already exists — change the name slightly."
          : error.message,
      );
    setEdit(null);
    load();
  };

  const del = async (p) => {
    if (
      !confirm(
        `Delete "${p.name}"? Old orders keep their own copy of the details.`,
      )
    )
      return;
    const { error } = await supabase.from("products").delete().eq("id", p.id);
    if (error) alert(error.message);
    else load();
  };
  const toggle = async (p) => {
    await supabase
      .from("products")
      .update({ active: !p.active })
      .eq("id", p.id);
    load();
  };
  const quick = async (p, k, v) => {
    await supabase
      .from("products")
      .update({ [k]: v })
      .eq("id", p.id);
    load();
  };

  if (!rows) return <p>Loading…</p>;
  const shown = rows.filter(
    (p) => !q || p.name.toLowerCase().includes(q.toLowerCase()),
  );
  const catName = (k) => cats.find((c) => c.key === k)?.name || k;

  return (
    <>
      <Head
        eyebrow="The shop"
        title={
          <>
            Your <em>products</em>
          </>
        }
        sub={`${rows.length} products · changes show on the website instantly`}
      >
        <input
          className="adm-input"
          placeholder="Search…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button className="adm-btn pri" onClick={() => open()}>
          + Add product
        </button>
      </Head>
      <div className="adm-card flush">
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th></th>
                <th>Product</th>
                <th>Categories</th>
                <th>Price</th>
                <th>Cost</th>
                <th>Stock</th>
                <th>Live</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {shown.map((p) => (
                <tr key={p.id} className={p.active ? "" : "inactive"}>
                  <td>
                    <div className="thumb-s" style={{ background: p.tint }}>
                      {p.img && (
                        <img
                          src={p.img}
                          alt=""
                          onError={(e) => e.currentTarget.remove()}
                        />
                      )}
                    </div>
                  </td>
                  <td>
                    <b>{p.name}</b>
                    <small>{p.note}</small>
                  </td>
                  <td>
                    {p.cats.map(catName).join(", ")}
                    {p.sub ? ` › ${catName(p.sub)}` : ""}
                  </td>
                  <td>
                    <b>{inr(p.price)}</b>
                    {p.mrp > p.price && (
                      <small>
                        <s>{inr(p.mrp)}</s>
                      </small>
                    )}
                  </td>
                  <td>{inr(p.cost_price)}</td>
                  <td>
                    <input
                      className="adm-input xs"
                      defaultValue={p.stock ?? ""}
                      placeholder="∞"
                      onBlur={(e) => {
                        const v =
                          e.target.value === ""
                            ? null
                            : parseInt(e.target.value, 10);
                        if (v !== p.stock) quick(p, "stock", v);
                      }}
                    />
                  </td>
                  <td>
                    <label className="sw">
                      <input
                        type="checkbox"
                        checked={p.active}
                        onChange={() => toggle(p)}
                      />
                      <i />
                    </label>
                  </td>
                  <td className="acts">
                    <button className="adm-btn" onClick={() => open(p)}>
                      Edit
                    </button>
                    <button className="adm-btn danger" onClick={() => del(p)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {!shown.length && (
                <tr>
                  <td colSpan={8}>No products</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {edit && (
        <Modal
          title={edit._saved ? "Edit product" : "Add product"}
          onClose={() => setEdit(null)}
          wide
        >
          <form className="adm-form" onSubmit={save}>
            <label className="span2">
              Product name
              <input
                className="adm-input"
                value={edit.name}
                onChange={(e) => set("name", e.target.value)}
                autoFocus
              />
            </label>
            <label>
              Selling price (₹)
              <input
                className="adm-input"
                type="number"
                min="0"
                step="1"
                value={edit.price}
                onChange={(e) => set("price", e.target.value)}
              />
            </label>
            <label>
              MRP / old price (₹) <small>optional, shows discount</small>
              <input
                className="adm-input"
                type="number"
                min="0"
                value={edit.mrp}
                onChange={(e) => set("mrp", e.target.value)}
              />
            </label>
            <label>
              Your cost price (₹) <small>for profit report</small>
              <input
                className="adm-input"
                type="number"
                min="0"
                value={edit.cost_price}
                onChange={(e) => set("cost_price", e.target.value)}
              />
            </label>
            <label>
              Stock <small>empty = unlimited / made to order</small>
              <input
                className="adm-input"
                type="number"
                min="0"
                value={edit.stock}
                onChange={(e) => set("stock", e.target.value)}
              />
            </label>

            <div className="span2">
              <span className="lbl">Categories</span>
              <div className="chk-row">
                {top.map((c) => (
                  <label key={c.key} className="chk">
                    <input
                      type="checkbox"
                      checked={edit.cats.includes(c.key)}
                      onChange={() => toggleCat(c.key)}
                    />
                    {c.name}
                  </label>
                ))}
              </div>
              {!top.length && (
                <small>Add categories first (Categories page).</small>
              )}
            </div>
            {edit.cats.includes("accessories") && subs.length > 0 && (
              <label className="span2">
                Accessory type
                <select
                  className="adm-input"
                  value={edit.sub}
                  onChange={(e) => set("sub", e.target.value)}
                >
                  <option value="">—</option>
                  {subs.map((c) => (
                    <option key={c.key} value={c.key}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label className="span2">
              Short note <small>e.g. "Pair · pearl-tipped petals"</small>
              <input
                className="adm-input"
                value={edit.note}
                onChange={(e) => set("note", e.target.value)}
              />
            </label>
            <label className="span2">
              Description
              <textarea
                className="adm-input"
                rows={3}
                value={edit.description || ""}
                onChange={(e) => set("description", e.target.value)}
              />
            </label>

            <div className="span2">
              <span className="lbl">Photo</span>
              <div className="img-row">
                <div className="thumb-l" style={{ background: edit.tint }}>
                  {edit.img && <img src={edit.img} alt="" />}
                </div>
                <div>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => upload(e.target.files[0])}
                  />
                  <input
                    className="adm-input"
                    placeholder="…or paste image URL / /images/file.jpg"
                    value={edit.img || ""}
                    onChange={(e) => set("img", e.target.value)}
                  />
                </div>
                <label>
                  Tint
                  <input
                    type="color"
                    value={edit.tint}
                    onChange={(e) => set("tint", e.target.value)}
                  />
                </label>
              </div>
            </div>
            <label className="chk">
              <input
                type="checkbox"
                checked={edit.active}
                onChange={(e) => set("active", e.target.checked)}
              />{" "}
              Visible on website
            </label>
            {err && <p className="form-err span2">{err}</p>}
            <div className="span2 adm-form-foot">
              <button
                className="adm-btn"
                type="button"
                onClick={() => setEdit(null)}
              >
                Cancel
              </button>
              <button className="adm-btn pri" disabled={busy}>
                {busy ? "Please wait…" : "Save product"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
