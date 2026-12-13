"use client";
import { useCallback, useEffect, useState } from "react";

// অ্যাডমিন প্যানেল: পাসওয়ার্ড দিয়ে ঢুকে Quotation Requests দেখা যায়।
// পাসওয়ার্ড Cloudflare-এ ADMIN_PASSWORD secret হিসেবে রাখা থাকে।
const KEY = "cnx-admin-pass";
const TABS = [{ id: "quotes", label: "Quotation Requests" }];
const STATUS_LABEL = { new: "New", contacted: "Contacted", done: "Done" };

function fmtDate(s) {
  // D1 stores UTC as "YYYY-MM-DD HH:MM:SS"; show it in Dhaka time.
  const d = new Date(s.replace(" ", "T") + "Z");
  return isNaN(d) ? s : d.toLocaleString("en-GB", { timeZone: "Asia/Dhaka", dateStyle: "medium", timeStyle: "short" });
}

export default function AdminPanel() {
  const [pass, setPass] = useState("");
  const [authed, setAuthed] = useState(false);
  const [tab, setTab] = useState("quotes");
  const [quotes, setQuotes] = useState([]);
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const api = useCallback(
    (path, opts = {}, p = pass) => fetch(path, { ...opts, headers: { ...(opts.headers || {}), authorization: `Bearer ${p}` } }),
    [pass]
  );

  const load = useCallback(
    async (p = pass) => {
      setLoading(true);
      setMsg("");
      try {
        const res = await api("/api/admin/quotes", {}, p);
        const out = await res.json().catch(() => null);
        if (res.status === 401) {
          sessionStorage.removeItem(KEY);
          setAuthed(false);
          setMsg("Wrong password.");
          return;
        }
        if (!res.ok || !out?.ok) throw new Error(out?.error || `Error ${res.status}`);
        sessionStorage.setItem(KEY, p);
        setPass(p);
        setAuthed(true);
        setQuotes(out.quotes);
      } catch (e) {
        setMsg(e.message === "Failed to fetch" ? "Could not reach the server." : e.message);
      } finally {
        setLoading(false);
      }
    },
    [api, pass]
  );

  useEffect(() => {
    const saved = sessionStorage.getItem(KEY);
    if (saved) load(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const update = async (id, body) => {
    const res = await api("/api/admin/quotes", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, ...body }) });
    if (res.ok) load();
    else setMsg("Could not save the change.");
  };

  const downloadCsv = async () => {
    const res = await api("/api/admin/quotes?format=csv");
    if (!res.ok) return setMsg("Could not download the file.");
    const url = URL.createObjectURL(await res.blob());
    const a = document.createElement("a");
    a.href = url;
    a.download = `quotation-requests-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const logout = () => {
    sessionStorage.removeItem(KEY);
    setAuthed(false);
    setPass("");
    setQuotes([]);
  };

  if (!authed) {
    return (
      <section className="section">
        <div className="container admin-login">
          <h1>Admin login</h1>
          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              load(pass);
            }}
          >
            <label>
              Password
              <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} autoFocus required autoComplete="current-password" />
            </label>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? "Checking..." : "Log in"}
            </button>
            {msg && <p className="form-msg form-msg--err">{msg}</p>}
          </form>
        </div>
      </section>
    );
  }

  const counts = quotes.reduce((c, q) => ((c[q.status] = (c[q.status] || 0) + 1), c), {});
  const shown = filter === "all" ? quotes : quotes.filter((q) => q.status === filter);

  return (
    <section className="section section--tight">
      <div className="container admin">
        <aside className="admin-side">
          <strong>Admin panel</strong>
          {TABS.map((t) => (
            <button key={t.id} className={`admin-tab ${tab === t.id ? "is-on" : ""}`} onClick={() => setTab(t.id)}>
              {t.label}
              {counts.new > 0 && <span className="admin-badge">{counts.new}</span>}
            </button>
          ))}
          <button className="admin-tab admin-logout" onClick={logout}>
            Log out
          </button>
        </aside>

        <div className="admin-main">
          <div className="admin-head">
            <h1>Quotation Requests</h1>
            <div className="admin-actions">
              <button className="btn btn-outline" onClick={() => load()} disabled={loading}>
                {loading ? "Loading..." : "Refresh"}
              </button>
              <button className="btn btn-primary" onClick={downloadCsv} disabled={!quotes.length}>
                Download file (CSV)
              </button>
            </div>
          </div>

          <div className="admin-filters">
            {["all", "new", "contacted", "done"].map((f) => (
              <button key={f} className={filter === f ? "is-on" : ""} onClick={() => setFilter(f)}>
                {f === "all" ? `All (${quotes.length})` : `${STATUS_LABEL[f]} (${counts[f] || 0})`}
              </button>
            ))}
          </div>
          {msg && <p className="form-msg form-msg--err">{msg}</p>}

          {shown.length === 0 ? (
            <p className="admin-empty">No quotation requests yet.</p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Date</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Service</th>
                    <th>Budget</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((q) => (
                    <FragmentRow key={q.id} q={q} open={open === q.id} onToggle={() => setOpen(open === q.id ? null : q.id)} onUpdate={update} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function FragmentRow({ q, open, onToggle, onUpdate }) {
  return (
    <>
      <tr className={`st-${q.status}`}>
        <td>{q.id}</td>
        <td>{fmtDate(q.created_at)}</td>
        <td>
          <strong>{q.name}</strong>
          {q.company && <small>{q.company}</small>}
        </td>
        <td>
          <a href={`tel:${q.phone}`}>{q.phone}</a>
          {q.email && (
            <small>
              <a href={`mailto:${q.email}`}>{q.email}</a>
            </small>
          )}
        </td>
        <td>{q.service}</td>
        <td>{q.budget}</td>
        <td>
          <select value={q.status} onChange={(e) => onUpdate(q.id, { status: e.target.value })}>
            {Object.entries(STATUS_LABEL).map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        </td>
        <td>
          <button className="admin-link" onClick={onToggle}>
            {open ? "Hide" : "View"}
          </button>
        </td>
      </tr>
      {open && (
        <tr className="admin-detail">
          <td colSpan={8}>
            <p>{q.message}</p>
            <small>Sent from: {q.source || "-"}</small>
            <button
              className="admin-link admin-del"
              onClick={() => {
                if (confirm(`Delete request #${q.id} from ${q.name}?`)) onUpdate(q.id, { delete: true });
              }}
            >
              Delete
            </button>
          </td>
        </tr>
      )}
    </>
  );
}
