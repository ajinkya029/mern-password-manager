import { useEffect, useMemo, useState } from "react";
import {
  ShieldCheck,
  LockKeyhole,
  Plus,
  Search,
  LogOut,
  Eye,
  EyeOff,
  Copy,
  Trash2,
  Pencil,
  KeyRound,
  X,
  Check,
  Sparkles,
} from "lucide-react";
import { api } from "./lib/api";
import { decryptRecord, encryptRecord, generatePassword } from "./lib/crypto";

function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("login"),
    [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const d =
        mode === "login"
          ? await api.login({ email, password })
          : await api.register({ email, password });
      onAuth(d.user);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="auth-wrap">
      <div className="auth-card">
        <div className="brand-mark">
          <ShieldCheck size={28} />
        </div>
        <div className="eyebrow">YOUR PRIVATE DIGITAL VAULT</div>
        <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>
        <p className="muted">
          Secure access to your passwords, wherever you need them.
        </p>
        <form onSubmit={submit}>
          <label>Email address</label>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          <label>Account password</label>
          <input
            type="password"
            required
            minLength="12"
            autoComplete={
              mode === "login" ? "current-password" : "new-password"
            }
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 12 characters"
          />
          {error && <div className="error">{error}</div>}
          <button className="primary full" disabled={busy}>
            {busy
              ? "Please wait…"
              : mode === "login"
                ? "Sign in"
                : "Create account"}
          </button>
        </form>
        <p className="switch">
          {mode === "login" ? "New to Vaultly?" : "Already have an account?"}{" "}
          <button
            className="link"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
          >
            {mode === "login" ? "Create an account" : "Sign in"}
          </button>
        </p>
        <div className="auth-note">
          <LockKeyhole size={15} /> Your vault contents are encrypted in your
          browser.
        </div>
      </div>
    </main>
  );
}
function MasterGate({ onUnlock }) {
  const [master, setMaster] = useState(""),
    [confirm, setConfirm] = useState(""),
    [first, setFirst] = useState(!sessionStorage.getItem("vault-ready")),
    [error, setError] = useState("");
  function submit(e) {
    e.preventDefault();
    if (master.length < 12) {
      setError("Use at least 12 characters for your master password.");
      return;
    }
    if (first && master !== confirm) {
      setError("Master passwords do not match.");
      return;
    }
    sessionStorage.setItem("vault-ready", "1");
    onUnlock(master);
  }
  return (
    <main className="auth-wrap">
      <div className="auth-card">
        <div className="brand-mark">
          <KeyRound size={27} />
        </div>
        <div className="eyebrow">SECOND LAYER OF PROTECTION</div>
        <h1>{first ? "Set your vault password" : "Unlock your vault"}</h1>
        <p className="muted">
          {first
            ? "Create a separate master password. It encrypts your vault locally and cannot be recovered."
            : "Enter your master password to decrypt your saved entries."}
        </p>
        <form onSubmit={submit}>
          <label>Vault master password</label>
          <input
            autoFocus
            type="password"
            value={master}
            onChange={(e) => setMaster(e.target.value)}
            minLength="12"
            required
            placeholder="At least 12 characters"
          />
          {first && (
            <>
              <label>Confirm master password</label>
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                placeholder="Re-enter master password"
              />
            </>
          )}
          <div className="hint">
            Use a long, unique passphrase. The server never receives it.
          </div>
          {error && <div className="error">{error}</div>}
          <button className="primary full">
            {" "}
            {first ? "Create encrypted vault" : "Unlock vault"}{" "}
          </button>
        </form>
      </div>
    </main>
  );
}
function EntryModal({ entry, onClose, onSave }) {
  const [form, setForm] = useState(
    entry || { title: "", username: "", password: "", website: "", notes: "" },
  );
  const [show, setShow] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <div
      className="overlay"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        className="modal"
        onSubmit={(e) => {
          e.preventDefault();
          onSave(form);
        }}
      >
        <div className="modal-head">
          <div>
            <div className="eyebrow">VAULT ENTRY</div>
            <h2>{entry ? "Edit password" : "Add a password"}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X />
          </button>
        </div>
        <label>Entry name</label>
        <input
          autoFocus
          required
          value={form.title}
          onChange={(e) => set("title", e.target.value)}
          placeholder="e.g. GitHub"
        />
        <label>Website / URL</label>
        <input
          value={form.website}
          onChange={(e) => set("website", e.target.value)}
          placeholder="https://example.com"
        />
        <label>Username / Email</label>
        <input
          value={form.username}
          onChange={(e) => set("username", e.target.value)}
          placeholder="you@example.com"
        />
        <label>Password</label>
        <div className="password-field">
          <input
            required
            type={show ? "text" : "password"}
            value={form.password}
            onChange={(e) => set("password", e.target.value)}
            placeholder="Enter password"
          />
          <button
            type="button"
            className="icon-btn"
            onClick={() => setShow(!show)}
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
          <button
            type="button"
            className="icon-btn"
            title="Generate password"
            onClick={() => set("password", generatePassword())}
          >
            <Sparkles size={18} />
          </button>
        </div>
        <label>Notes</label>
        <textarea
          rows="3"
          value={form.notes}
          onChange={(e) => set("notes", e.target.value)}
          placeholder="Optional notes…"
        />
        <div className="modal-actions">
          <button type="button" className="secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="primary">
            <Check size={16} /> Save entry
          </button>
        </div>
      </form>
    </div>
  );
}
function Dashboard({ user, master, onLock, onLogout }) {
  const [items, setItems] = useState([]),
    [query, setQuery] = useState(""),
    [modal, setModal] = useState(null),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true),
    [visible, setVisible] = useState({});
  async function refresh() {
    setLoading(true);
    setError("");
    try {
      const { items } = await api.list();
      const decoded = await Promise.all(
        items.map(async (item) => ({
          ...item,
          record: await decryptRecord(item, master),
        })),
      );
      setItems(decoded);
    } catch (e) {
      setError(
        e.message.includes("decrypt")
          ? "Unable to decrypt vault. Check your master password."
          : e.message,
      );
      if (e.name === "OperationError") onLock();
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    refresh();
  }, []);
  const filtered = useMemo(
    () =>
      items.filter((x) =>
        [x.record.title, x.record.username, x.record.website]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [items, query],
  );
  async function save(record) {
    try {
      const encrypted = await encryptRecord(record, master);
      if (modal.id) await api.update(modal.id, encrypted);
      else await api.create(encrypted);
      setModal(null);
      await refresh();
    } catch (e) {
      setError(e.message);
    }
  }
  async function remove(id) {
    if (!confirm("Delete this vault entry permanently?")) return;
    try {
      await api.remove(id);
      await refresh();
    } catch (e) {
      setError(e.message);
    }
  }
  async function copy(value) {
    await navigator.clipboard.writeText(value);
    setTimeout(() => {}, 1200);
  }
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark small">
            <ShieldCheck size={20} />
          </span>
          <span>vaultly</span>
        </div>
        <div className="top-actions">
          <span className="user-email">{user.email}</span>
          <button className="icon-btn" title="Lock vault" onClick={onLock}>
            <LockKeyhole size={18} />
          </button>
          <button className="icon-btn" title="Sign out" onClick={onLogout}>
            <LogOut size={18} />
          </button>
        </div>
      </header>
      <main className="dashboard">
        <section className="welcome">
          <div>
            <div className="eyebrow">YOUR PERSONAL VAULT</div>
            <h1>
              All your passwords,
              <br />
              <span>one secure place.</span>
            </h1>
            <p className="muted">Encrypted locally. Only you hold the key.</p>
          </div>
          <div className="welcome-icon">
            <ShieldCheck size={48} />
          </div>
        </section>
        <section className="toolbar">
          <div className="search">
            <Search size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your vault…"
            />
          </div>
          <button className="primary" onClick={() => setModal({})}>
            <Plus size={18} /> Add password
          </button>
        </section>
        {error && <div className="error banner">{error}</div>}
        <div className="section-heading">
          <h2>Your entries</h2>
          <span className="count">
            {items.length} {items.length === 1 ? "item" : "items"}
          </span>
        </div>
        {loading ? (
          <div className="empty">Loading your encrypted vault…</div>
        ) : filtered.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">
              <KeyRound size={26} />
            </div>
            <h3>{query ? "No matching entries" : "Your vault is empty"}</h3>
            <p>
              {query
                ? "Try a different search term."
                : "Add your first login to get started."}
            </p>
            {!query && (
              <button className="primary" onClick={() => setModal({})}>
                <Plus size={17} /> Add your first password
              </button>
            )}
          </div>
        ) : (
          <div className="entries">
            {filtered.map((item) => (
              <article className="entry" key={item._id}>
                <div className="entry-icon">
                  {(item.record.title || "?").slice(0, 1).toUpperCase()}
                </div>
                <div className="entry-main">
                  <h3>{item.record.title}</h3>
                  <div className="entry-sub">
                    {item.record.username ||
                      item.record.website ||
                      "No username added"}
                  </div>
                  {item.record.website && (
                    <a
                      href={
                        item.record.website.startsWith("http")
                          ? item.record.website
                          : `https://${item.record.website}`
                      }
                      target="_blank"
                      rel="noreferrer"
                    >
                      {item.record.website}
                    </a>
                  )}
                  <div className="secret-row">
                    <span>
                      {visible[item._id]
                        ? item.record.password
                        : "••••••••••••"}
                    </span>
                    <button
                      className="tiny-icon"
                      onClick={() =>
                        setVisible((v) => ({ ...v, [item._id]: !v }))
                      }
                    >
                      {visible[item._id] ? (
                        <EyeOff size={15} />
                      ) : (
                        <Eye size={15} />
                      )}
                    </button>
                    <button
                      className="tiny-icon"
                      onClick={() => copy(item.record.password)}
                      title="Copy password"
                    >
                      <Copy size={15} />
                    </button>
                  </div>
                </div>
                <div className="entry-actions">
                  <button
                    className="icon-btn"
                    title="Edit"
                    onClick={() => setModal({ ...item.record, id: item._id })}
                  >
                    <Pencil size={17} />
                  </button>
                  <button
                    className="icon-btn danger"
                    title="Delete"
                    onClick={() => remove(item._id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
        <footer className="footer">
          <span>
            <LockKeyhole size={14} /> End-to-end encrypted vault
          </span>
          <span>Keep your master password safe.</span>
        </footer>
      </main>
      {modal && (
        <EntryModal
          entry={modal.id ? modal : null}
          onClose={() => setModal(null)}
          onSave={save}
        />
      )}
    </div>
  );
}
export default function App() {
  const [user, setUser] = useState(null),
    [master, setMaster] = useState(""),
    [unlocked, setUnlocked] = useState(false),
    [checking, setChecking] = useState(true);
  useEffect(() => {
    api
      .me()
      .then((d) => setUser(d.user))
      .catch(() => {})
      .finally(() => setChecking(false));
  }, []);
  async function logout() {
    await api.logout().catch(() => {});
    setUser(null);
    setMaster("");
    setUnlocked(false);
    sessionStorage.removeItem("vault-ready");
  }
  if (checking) return <div className="loading-screen">Vaultly</div>;
  if (!user) return <AuthScreen onAuth={setUser} />;
  if (!unlocked)
    return (
      <MasterGate
        onUnlock={(p) => {
          setMaster(p);
          setUnlocked(true);
        }}
      />
    );
  return (
    <Dashboard
      user={user}
      master={master}
      onLock={() => {
        setMaster("");
        setUnlocked(false);
      }}
      onLogout={logout}
    />
  );
}
