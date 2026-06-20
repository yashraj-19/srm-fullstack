import { useEffect, useState } from "react";
import { api } from "./api";

const blank = { name: "", email: "", phone: "", address: "" };

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const load = () => {
    api.get("/users").then(setUsers).catch((e) => setError(e.message));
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
    const call = editId
      ? api.put("/users/" + editId, form)
      : api.post("/users", form);

    call.then(() => {
      reset();
      load();
    }).catch((err) => setError(err.message));
  };

  const startEdit = (u) => {
    setEditId(u._id);
    setForm({
      name: u.name || "",
      email: u.email || "",
      phone: u.phone || "",
      address: u.address || "",
    });
  };

  const remove = (id) => {
    api.del("/users/" + id).then(load).catch((e) => setError(e.message));
  };

  return (
    <section>
      <form className="card" onSubmit={submit}>
        <h2>{editId ? "Edit user" : "New user"}</h2>
        <input name="name" placeholder="Name" value={form.name} onChange={change} />
        <input name="email" placeholder="Email" value={form.email} onChange={change} />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={change} />
        <input name="address" placeholder="Address" value={form.address} onChange={change} />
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
        {users.map((u) => (
          <li key={u._id}>
            <div>
              <strong>{u.name}</strong>
              <span>{u.email} · {u.phone}</span>
              <span>{u.address}</span>
            </div>
            <div className="row">
              <button onClick={() => startEdit(u)}>Edit</button>
              <button className="danger" onClick={() => remove(u._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
