import { useEffect, useState } from "react";
import { api } from "./api";

const statuses = ["pending", "confirmed", "shipped", "delivered"];
const blankLine = { productId: "", quantity: 1, price: 0 };

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [userId, setUserId] = useState("");
  const [lines, setLines] = useState([{ ...blankLine }]);
  const [error, setError] = useState("");

  const load = () => {
    api.get("/orders").then(setOrders).catch((e) => setError(e.message));
  };

  useEffect(() => {
    load();
    api.get("/users").then(setUsers).catch(() => {});
    api.get("/products").then(setProducts).catch(() => {});
  }, []);

  const setLine = (i, field, value) => {
    const next = lines.slice();
    next[i] = { ...next[i], [field]: value };
    if (field === "productId") {
      const picked = products.find((p) => p._id === value);
      next[i].price = picked ? picked.price : 0;
    }
    setLines(next);
  };

  const addLine = () => setLines([...lines, { ...blankLine }]);
  const dropLine = (i) => setLines(lines.filter((_, idx) => idx !== i));

  const total = lines.reduce(
    (sum, l) => sum + Number(l.price) * Number(l.quantity),
    0
  );

  const submit = (e) => {
    e.preventDefault();
    setError("");
    const body = {
      userId,
      products: lines.map((l) => ({
        productId: l.productId,
        quantity: Number(l.quantity),
        price: Number(l.price),
      })),
      totalAmount: total,
    };
    api.post("/orders", body).then(() => {
      setUserId("");
      setLines([{ ...blankLine }]);
      load();
    }).catch((err) => setError(err.message));
  };

  const changeStatus = (id, status) => {
    api.put("/orders/" + id, { status }).then(load).catch((e) => setError(e.message));
  };

  const remove = (id) => {
    api.del("/orders/" + id).then(load).catch((e) => setError(e.message));
  };

  // userId can come back as a plain id or a populated { name } object
  const customerName = (u) => {
    if (!u) return "unknown";
    if (typeof u === "string") return u;
    return u.name || u._id;
  };

  return (
    <section>
      <form className="card" onSubmit={submit}>
        <h2>New order</h2>

        <select value={userId} onChange={(e) => setUserId(e.target.value)}>
          <option value="">-- pick a customer --</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>{u.name}</option>
          ))}
        </select>

        {lines.map((l, i) => (
          <div className="line" key={i}>
            <select value={l.productId} onChange={(e) => setLine(i, "productId", e.target.value)}>
              <option value="">-- product --</option>
              {products.map((p) => (
                <option key={p._id} value={p._id}>{p.name}</option>
              ))}
            </select>
            <input
              type="number"
              min="1"
              value={l.quantity}
              onChange={(e) => setLine(i, "quantity", e.target.value)}
            />
            <span className="price">₹{l.price}</span>
            {lines.length > 1 && (
              <button type="button" className="danger" onClick={() => dropLine(i)}>x</button>
            )}
          </div>
        ))}

        <button type="button" className="link" onClick={addLine}>+ add product</button>
        <p>Total: <strong>₹{total}</strong></p>
        <button type="submit">Place order</button>
        {error && <p className="err">{error}</p>}
      </form>

      <ul className="list">
        {orders.map((o) => (
          <li key={o._id}>
            <div>
              <strong>{customerName(o.userId)}</strong>
              <span>₹{o.totalAmount}</span>
              <span>{Array.isArray(o.products) ? o.products.length : 0} item(s)</span>
            </div>
            <div className="row">
              <select value={o.status} onChange={(e) => changeStatus(o._id, e.target.value)}>
                {statuses.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button className="danger" onClick={() => remove(o._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
