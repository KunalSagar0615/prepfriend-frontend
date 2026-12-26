import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Button, Card, Input } from "../common/UI";
import { useAuth } from "../../context/AuthContext";
import { userService } from "../../services/userService";
import { getErrorMessage } from "../../utils/errorMessages";

const fields = [
  ["name", "Full name", { required: true, maxLength: 100 }],
  ["username", "Username", { required: true, minLength: 3, maxLength: 50, pattern: "[a-zA-Z0-9._@\\-]+" }],
  ["mobileNumber", "Mobile number", { type: "tel", pattern: "\\+?[0-9]{7,15}" }],
  ["country", "Country", { maxLength: 100 }],
  ["highestEducation", "Highest education", { maxLength: 150 }],
  ["currentOccupation", "Current occupation", { maxLength: 150 }],
];
const getDetails = (profile) => Object.fromEntries(fields.map(([key]) => [key, profile?.[key] ?? ""]));
const emptyEmail = { newEmail: "", currentPassword: "", currentEmailOtp: "", newEmailOtp: "" };
const emptyPassword = { currentPassword: "", otp: "", newPassword: "", confirmPassword: "" };
const otpProps = { required: true, inputMode: "numeric", pattern: "[0-9]{6}", maxLength: 6, autoComplete: "one-time-code" };
const currentPassProps = { required: true, type: "password", autoComplete: "current-password" };

export default function ProfileEditor({ profile, onUpdated }) {
  const { setUser, logout, user } = useAuth();
  const navigate = useNavigate();
  const [details, setDetails] = useState(() => getDetails(profile));
  const [email, setEmail] = useState(emptyEmail);
  const [password, setPassword] = useState(emptyPassword);
  const [emailSent, setEmailSent] = useState(false);
  const [passwordSent, setPasswordSent] = useState(false);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState({});
  useEffect(() => setDetails(getDetails(profile)), [profile]);
  const run = async (section, action) => {
    if (busy) return;
    setBusy(section);
    setError((prev) => ({ ...prev, [section]: "" }));
    try { await action(); }
    catch (err) { setError((prev) => ({ ...prev, [section]: getErrorMessage(err) })); }
    finally { setBusy(""); }
  };
  const signInAgain = () => {
    logout();
    toast.success("Details updated. Please sign in again.");
    navigate("/login", { replace: true });
  };
  const update = (next) => {
    setUser({ ...next, role: next.role ?? user?.role });
    onUpdated?.(next);
  };
  const saveDetails = (e) => {
    e.preventDefault();
    run("details", async () => {
      const changed = Object.fromEntries(Object.entries(details).map(([key, value]) => [key, value.trim()]).filter(([key, value]) => value !== (profile?.[key] ?? "")));
      if (!Object.keys(changed).length) { toast.success("No changes to save."); return; }
      const next = await userService.updateProfile(changed);
      if (changed.username) { signInAgain(); return; }
      update(next);
      toast.success("Profile updated.");
    });
  };
  const emailSubmit = (e) => {
    e.preventDefault();
    run("email", async () => {
      if (!emailSent) {
        await userService.requestEmailOtp({ newEmail: email.newEmail.trim(), currentPassword: email.currentPassword });
        setEmailSent(true);
        toast.success("Codes sent to your current and new email addresses.");
      } else {
        const next = await userService.changeEmail({ ...email, newEmail: email.newEmail.trim() });
        update(next); setEmail(emptyEmail); setEmailSent(false);
        toast.success("Email address updated.");
      }
    });
  };
  const passwordSubmit = (e) => {
    e.preventDefault();
    run("password", async () => {
      if (!passwordSent) {
        await userService.requestPasswordOtp({ currentPassword: password.currentPassword });
        setPasswordSent(true);
        toast.success("Verification code sent to your email.");
      } else {
        if (password.newPassword !== password.confirmPassword) {
          setError((prev) => ({ ...prev, password: "The new passwords do not match." })); return;
        }
        if (new TextEncoder().encode(password.newPassword).length > 72) {
          setError((prev) => ({ ...prev, password: "Password must be at most 72 UTF-8 bytes." })); return;
        }
        await userService.changePassword(password);
        setPassword(emptyPassword); setPasswordSent(false); signInAgain();
      }
    });
  };
  const field = (state, setter, key, label, props = {}) => (
    <Input label={label} value={state[key]} onChange={(e) => setter((prev) => ({ ...prev, [key]: e.target.value }))} disabled={!!busy} {...props} />
  );
  const feedback = (section) => error[section] && <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">{error[section]}</p>;
  if (!profile?.id) return null;
  return (
    <section className="space-y-4">
      <Card>
        <h2 className="text-lg font-bold mb-4">Edit profile</h2>
        <form onSubmit={saveDetails} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map(([key, label, props]) => <Input key={key} label={label} value={details[key]} onChange={(e) => setDetails((prev) => ({ ...prev, [key]: e.target.value }))} disabled={!!busy} {...props} />)}
          </div>
          {feedback("details")}
          <Button type="submit" disabled={!!busy}>{busy === "details" ? "Saving…" : "Save changes"}</Button>
        </form>
      </Card>
      <Card>
        <h2 className="text-lg font-bold mb-2">Change email</h2>
        <p className="text-sm text-slate-500 mb-4">Verify both your current and new email addresses. Codes expire after five minutes.</p>
        <form onSubmit={emailSubmit} className="space-y-3">
          {field(email, setEmail, "newEmail", "New email address", { type: "email", required: true, maxLength: 254, readOnly: emailSent })}
          {field(email, setEmail, "currentPassword", "Current password", currentPassProps)}
          {emailSent && <div className="grid gap-3 sm:grid-cols-2">
            {field(email, setEmail, "currentEmailOtp", "Code sent to current email", otpProps)}
            {field(email, setEmail, "newEmailOtp", "Code sent to new email", otpProps)}
          </div>}
          {feedback("email")}
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={!!busy}>{busy === "email" ? "Please wait…" : emailSent ? "Verify and change email" : "Send verification codes"}</Button>
            {emailSent && <Button variant="secondary" type="button" disabled={!!busy} onClick={() => { setEmailSent(false); setEmail((prev) => ({ ...prev, currentEmailOtp: "", newEmailOtp: "" })); }}>Change address / resend codes</Button>}
          </div>
        </form>
      </Card>
      <Card>
        <h2 className="text-lg font-bold mb-2">Change password</h2>
        <p className="text-sm text-slate-500 mb-4">A verification code will be sent to your verified email address.</p>
        <form onSubmit={passwordSubmit} className="space-y-3">
          {field(password, setPassword, "currentPassword", "Current password", currentPassProps)}
          {passwordSent && <>
            {field(password, setPassword, "otp", "Email verification code", otpProps)}
            {field(password, setPassword, "newPassword", "New password", { required: true, type: "password", minLength: 8, maxLength: 72, autoComplete: "new-password" })}
            {field(password, setPassword, "confirmPassword", "Confirm new password", { required: true, type: "password", minLength: 8, maxLength: 72, autoComplete: "new-password" })}
          </>}
          {feedback("password")}
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={!!busy}>{busy === "password" ? "Please wait…" : passwordSent ? "Verify and change password" : "Send verification code"}</Button>
            {passwordSent && <Button variant="secondary" type="button" disabled={!!busy} onClick={() => { setPasswordSent(false); setPassword((prev) => ({ ...emptyPassword, currentPassword: prev.currentPassword })); }}>Request a new code</Button>}
          </div>
        </form>
      </Card>
    </section>
  );
}
