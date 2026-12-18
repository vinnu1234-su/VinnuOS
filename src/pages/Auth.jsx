import { useState } from "react";
import { seedDemoAccounts } from "../data/demoAccounts";

export default function Auth({ mode = "login", onModeChange, onSuccess, onOnboarding }) {
  const [role, setRole] = useState("user");
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState(null);

  function submit(event) {
    event.preventDefault();
    setFeedback(null);
    setSubmitted(false);
    const form = new FormData(event.currentTarget);
    const account = Object.fromEntries(form.entries());
    if (mode === "login") {
      const demoAccount = seedDemoAccounts().find(
        (item) =>
          item.email.toLowerCase() === String(account.email).trim().toLowerCase() &&
          item.password === account.password,
      );
      if (demoAccount) {
        localStorage.setItem("vinnuos-active-account", JSON.stringify(demoAccount));
        sessionStorage.setItem("vinnuos-demo-login", "true");
        window.dispatchEvent(new Event("vinnuos-auth-change"));
        setSubmitted(true);
        setFeedback({ type: "success", text: `Login successful. Welcome, ${demoAccount.name}.` });
        if (demoAccount.role === "platform_admin") {
          window.setTimeout(() => (window.location.hash = "admin"), 350);
        } else if (demoAccount.role === "retailer" && demoAccount.status !== "verified") {
          window.setTimeout(() => (window.location.hash = "retailer/pending"), 350);
        } else if (demoAccount.role === "retailer") {
          window.setTimeout(() => (window.location.hash = "retailer/dashboard"), 350);
        } else {
          window.setTimeout(() => (window.location.hash = "home"), 350);
        }
        return;
      }
      setFeedback({ type: "error", text: "Invalid email or password. Please check your details and try again." });
      return;
    }
    account.role = role;
    localStorage.setItem("vinnuos-demo-account", JSON.stringify(account));
    localStorage.setItem("vinnuos-active-account", JSON.stringify(account));
    sessionStorage.setItem("vinnuos-demo-login", "true");
    window.dispatchEvent(new Event("vinnuos-auth-change"));
    setSubmitted(true);
    if (role === "retailer" && mode === "signup") {
      onOnboarding();
    } else {
      onSuccess();
    }
  }

  return (
    <main className="auth-page">
      <section
        className="auth-visual"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(23,25,31,.08), rgba(23,25,31,.72)), url("${import.meta.env.BASE_URL}images/normalized/stores/furniture.png")`,
        }}
      >
        <button className="auth-brand" type="button" onClick={() => (window.location.hash = "home")}>
          <span>V</span> VinnuOS
        </button>
        <div>
          <p>Local commerce, beautifully connected</p>
          <h1>Discover nearby. Shop with confidence.</h1>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-card">
          <p className="auth-kicker">{mode === "login" ? "Welcome back" : "Create your account"}</p>
          <h1>{mode === "login" ? "Log in to VinnuOS" : "Join VinnuOS"}</h1>
          <p className="auth-subtitle">
            {mode === "login"
              ? "Access your wishlist, nearby stores and saved products."
              : "Choose how you want to use VinnuOS."}
          </p>

          {mode === "login" && (
            <details className="demo-login-details">
              <summary>View demo accounts</summary>
              <div>
                {seedDemoAccounts().map((account) => (
                  <button
                    type="button"
                    key={account.id}
                    onClick={() => {
                      const form = document.querySelector(".auth-form");
                      const email = form?.querySelector('input[name="email"]');
                      const password = form?.querySelector('input[name="password"]');
                      if (email) email.value = account.email;
                      if (password) password.value = account.password;
                    }}
                  >
                    <span>{account.name}</span>
                    <small>{account.role.replace("_", " ")} · {account.status}</small>
                  </button>
                ))}
              </div>
            </details>
          )}

          {mode === "login" ? (
            <button className="google-button" type="button" disabled>
              <span>G</span> Continue with Google <small>Demo only</small>
            </button>
          ) : (
            <div className="role-picker">
              <button className={role === "user" ? "active" : ""} type="button" onClick={() => setRole("user")}>
                <strong>User</strong><small>Discover and shop locally</small>
              </button>
              <button className={role === "retailer" ? "active" : ""} type="button" onClick={() => setRole("retailer")}>
                <strong>Retailer</strong><small>Register and manage a store</small>
              </button>
            </div>
          )}

          <div className="auth-divider"><span>or</span></div>

          <form className="auth-form" onSubmit={submit}>
            {mode === "signup" && (
              <label><span>Full name</span><input name="name" required placeholder="Enter your full name" /></label>
            )}
            <label><span>Email address</span><input name="email" type="email" required placeholder="you@example.com" /></label>
            <label><span>Password</span><input name="password" type="password" required minLength="6" placeholder="At least 6 characters" /></label>
            {mode === "signup" && role === "user" && (
              <label><span>Phone number <small>Optional</small></span><input name="phone" type="tel" placeholder="+91" /></label>
            )}
            {feedback && (
              <p className={feedback.type === "success" ? "auth-success" : "auth-error"} role="status">
                {feedback.text}
              </p>
            )}
            {submitted && mode === "signup" && <p className="auth-success">Account details saved to this browser.</p>}
            <button className="auth-submit" type="submit">
              {mode === "login" ? "Log in" : role === "retailer" ? "Continue to store onboarding" : "Create account"}
            </button>
          </form>

          <p className="auth-switch">
            {mode === "login" ? "Don't have an account?" : "Already have an account?"}
            <button type="button" onClick={() => onModeChange(mode === "login" ? "signup" : "login")}>
              {mode === "login" ? "Sign up" : "Log in"}
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}
