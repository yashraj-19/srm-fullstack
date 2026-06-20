import { useEffect, useState } from "react";
import { api } from "./api";

const blank = { name: "", description: "", price: "", quantity: "", category: "" };

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const load = () => {
    api.get("/products").then(setProducts).catch((e) => setError(e.message));
  };

  useEffect(load, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const reset = () => {
    setForm(blank);
    setEditId(null);
  };

  const submit = (e) => {
    e.preventDefault();
    setError("");
    const body = {
      ...form,
      price: Number(form.price),
      quantity: Number(form.quantity),
    };
    const call = editId
      ? api.put("/products/" + editId, body)
      : api.post("/products", body);

    call.then(() => {
      reset();
      load();
    }).catch((err) => setError(err.message));
  };

  const startEdit = (p) => {
    setEditId(p._id);
    setForm({
      name: p.name || "",
      description: p.description || "",
      price: p.price ?? "",
      quantity: p.quantity ?? "",
      category: p.category || "",
    });
  };

  const remove = (id) => {
    api.del("/products/" + id).then(load).catch((e) => setError(e.message));
  };

  return (
    <section>
      <form className="card" onSubmit={submit}>
        <h2>{editId ? "Edit product" : "New product"}</h2>
        <input name="name" placeholder="Name" value={form.name} onChange={change} />
        <input name="description" placeholder="Description" value={form.description} onChange={change} />
        <input name="price" type="number" placeholder="Price" value={form.price} onChange={change} />
        <input name="quantity" type="number" placeholder="Quantity" value={form.quantity} onChange={change} />
        <input name="category" placeholder="Category" value={form.category} onChange={change} />
        <div className="row">
          <button type="submit">{editId ? "Update" : "Add"}</button>
          {editId && (
            <button type="button" className="danger" onClick={reset}>
              Cancel
            </button>
          )}
        </div>
        {error && <p className="err">{error}</p>}
      </form>

      <ul className="list">
        {products.map((p) => (
          <li key={p._id}>
            <div>
              <strong>{p.name}</strong>
              <span>₹{p.price} · qty {p.quantity}</span>
              <span>{p.category}</span>
            </div>
            <div className="row">
              <button onClick={() => startEdit(p)}>Edit</button>
              <button className="danger" onClick={() => remove(p._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
