import { useCallback, useEffect, useState } from "react";
import { supabase } from "../../lib/supabase.js";
import { Head, slug } from "./ui.jsx";

export default function Categories() {
  const [rows, setRows] = useState(null);
  const [counts, setCounts] = useState({});
  const [name, setName] = useState("");
  const [parent, setParent] = useState("");
  const [err, setErr] = useState("");

  const load = useCallback(async () => {
    const [c, p] = await Promise.all([
      supabase.from("categories").select("*").order("sort").order("name"),
      supabase.from("products").select("cats,sub"),
    ]);
    setRows(c.data || []);
    const m = {};
    (p.data || []).forEach((x) => {
      x.cats.forEach((k) => (m[k] = (m[k] || 0) + 1));
      if (x.sub) m[x.sub] = (m[x.sub] || 0) + 1;
    });
    setCounts(m);
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const add = async (e) => {
    e.preventDefault();
    setErr("");
    const key = slug(name);
    if (!key) return;
    const { error } = await supabase.from("categories").insert({
      key,
      name: name.trim(),
      parent: parent || null,
      sort: (rows?.length || 0) + 1,
    });
    if (error)
      return setErr(
        error.code === "23505" ? "This category already exists" : error.message,
      );
    setName("");
    load();
  };
  const rename = async (c, v) => {
    if (v.trim() && v !== c.name) {
      await supabase
        .from("categories")
        .update({ name: v.trim() })
        .eq("key", c.key);
      load();
    }
  };
  const del = async (c) => {
    if (
      counts[c.key] &&
      !confirm(
        `${counts[c.key]} products use "${c.name}". Delete anyway? (products stay, just lose this tag)`,
      )
    )
      return;
    const { error } = await supabase
      .from("categories")
      .delete()
      .eq("key", c.key);
    if (error) alert(error.message);
    else load();
  };

  if (!rows) return <p>Loading…</p>;
  const top = rows.filter((c) => !c.parent);
  return (
    <>
      <Head
        eyebrow="Organise"
        title={
          <>
            <em>Categories</em>
          </>
        }
        sub="Categories appear as filter chips in the shop. Assign them to products in the Products page."
      />
      <form className="adm-card inline-form" onSubmit={add}>
        <input
          className="adm-input"
          placeholder="New category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <select
          className="adm-input"
          value={parent}
          onChange={(e) => setParent(e.target.value)}
        >
          <option value="">Main category</option>
          <option value="accessories">Sub-type of Accessories</option>
        </select>
        <button className="adm-btn pri">Add</button>
        {err && <span className="form-err">{err}</span>}
      </form>
      <div className="adm-card flush">
        <table className="tbl">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Products</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {top
              .flatMap((c) => [c, ...rows.filter((s) => s.parent === c.key)])
              .map((c) => (
                <tr key={c.key}>
                  <td>
                    {c.parent && "↳ "}
                    <input
                      className="adm-input ghost"
                      defaultValue={c.name}
                      onBlur={(e) => rename(c, e.target.value)}
                    />
                  </td>
                  <td>{c.parent ? "Sub-type" : "Main"}</td>
                  <td>{counts[c.key] || 0}</td>
                  <td className="acts">
                    <button className="adm-btn danger" onClick={() => del(c)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
