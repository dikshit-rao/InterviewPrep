import { useState } from "react";
import { api } from "../api.js";
import { passwordChecks, passwordValid } from "../password.js";

export default function Settings({ email }) {
  const [oldPw, setOldPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const checks = passwordChecks(newPw);

  const submit = async () => {
    setMsg(""); setErr("");
    if (!oldPw || !newPw) { setErr("Fill in both password fields."); return; }
    if (!passwordValid(newPw)) { setErr("Your new password doesn't meet the requirements."); return; }
    if (newPw !== confirm) { setErr("New password and confirmation don't match."); return; }
    setBusy(true);
    try {
      const res = await api.changePassword(oldPw, newPw);
      setMsg(res.message || "Password updated.");
      setOldPw(""); setNewPw(""); setConfirm("");
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="page-head">
        <h1>Settings</h1>
        <p>Manage your account.</p>
      </div>

      <div className="stack">
        <div className="card">
          <h3>Account</h3>
          <p className="muted" style={{ marginBottom: 0 }}>Signed in as <strong>{email}</strong></p>
        </div>

        <div className="card">
          <h3>Change password</h3>
          <div className="stack" style={{ marginTop: 14 }}>
            <div>
              <label className="field">Current password</label>
              <input type="password" value={oldPw} onChange={(e) => setOldPw(e.target.value)} />
            </div>
            <div>
              <label className="field">New password</label>
              <input type="password" value={newPw} onChange={(e) => setNewPw(e.target.value)} />
            </div>

            {newPw.length > 0 && (
              <div className="pw-checks">
                {checks.map((c) => (
                  <div key={c.label} className={"pw-check " + (c.ok ? "ok" : "no")}>
                    <span>{c.ok ? "✓" : "○"}</span> {c.label}
                  </div>
                ))}
              </div>
            )}

            <div>
              <label className="field">Confirm new password</label>
              <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </div>

            {err && <div className="alert">{err}</div>}
            {msg && <p style={{ color: "var(--success)", fontSize: 14, margin: 0 }}>{msg}</p>}

            <div>
              <button className="btn" onClick={submit} disabled={busy}>
                {busy ? "Updating…" : "Update password"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
