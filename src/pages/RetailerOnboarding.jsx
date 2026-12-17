import { useState } from "react";

const steps = ["Store details", "Location", "Documents", "Verification"];

export default function RetailerOnboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(() => {
    try { return JSON.parse(localStorage.getItem("vinnuos-retailer-onboarding")) || {}; }
    catch { return {}; }
  });

  function update(field, value) {
    setData((current) => {
      const next = { ...current, [field]: value };
      localStorage.setItem("vinnuos-retailer-onboarding", JSON.stringify(next));
      return next;
    });
  }

  function next(event) {
    event?.preventDefault();
    if (step < steps.length - 1) setStep((current) => current + 1);
  }

  return (
    <main className="onboarding-page">
      <div className="onboarding-shell">
        <aside className="onboarding-aside">
          <button className="auth-brand" type="button" onClick={() => (window.location.hash = "home")}><span>V</span> VinnuOS</button>
          <h1>Let’s bring your store online.</h1>
          <p>Complete these steps to submit your retailer profile for review.</p>
          <div className="step-list">
            {steps.map((label, index) => (
              <button className={index === step ? "active" : index < step ? "complete" : ""} type="button" key={label} onClick={() => index <= step && setStep(index)}>
                <span>{index < step ? "✓" : index + 1}</span>{label}
              </button>
            ))}
          </div>
        </aside>

        <section className="onboarding-content">
          <div className="step-progress"><span style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></div>
          <p className="auth-kicker">Step {step + 1} of {steps.length}</p>
          <h2>{steps[step]}</h2>

          {step === 0 && (
            <form className="onboarding-form" onSubmit={next}>
              <label><span>Store / business name</span><input required value={data.storeName || ""} onChange={(e) => update("storeName", e.target.value)} /></label>
              <label><span>Business category</span><select required value={data.category || ""} onChange={(e) => update("category", e.target.value)}><option value="">Select category</option><option>Groceries</option><option>Furniture</option><option>Electronics</option><option>Fashion</option><option>Pharmacy</option></select></label>
              <label><span>Owner / contact name</span><input required value={data.owner || ""} onChange={(e) => update("owner", e.target.value)} /></label>
              <label><span>Business phone</span><input required type="tel" value={data.phone || ""} onChange={(e) => update("phone", e.target.value)} /></label>
              <button className="onboarding-next" type="submit">Continue</button>
            </form>
          )}

          {step === 1 && (
            <form className="onboarding-form" onSubmit={next}>
              <label><span>Full address</span><textarea required value={data.address || ""} onChange={(e) => update("address", e.target.value)} /></label>
              <div className="form-grid"><label><span>City</span><input required value={data.city || ""} onChange={(e) => update("city", e.target.value)} /></label><label><span>PIN code</span><input required value={data.pin || ""} onChange={(e) => update("pin", e.target.value)} /></label></div>
              <label><span>Google Maps link <small>Optional</small></span><input value={data.maps || ""} onChange={(e) => update("maps", e.target.value)} /></label>
              <button className="onboarding-next" type="submit">Continue</button>
            </form>
          )}

          {step === 2 && (
            <form className="onboarding-form" onSubmit={next}>
              {["Business registration", "Owner ID proof", "Store address proof"].map((label) => (
                <label className="upload-field" key={label}><span>{label}</span><input type="file" onChange={(e) => update(label, e.target.files?.[0]?.name || "")} /><small>{data[label] || "Choose file"}</small></label>
              ))}
              <button className="onboarding-next" type="submit">Submit for verification</button>
            </form>
          )}

          {step === 3 && (
            <div className="verification-state">
              <div className="verification-icon">✓</div>
              <h3>Application submitted</h3>
              <p>Your details are saved locally for this demo. In production, the VinnuOS verification team would review your documents and store information.</p>
              <button className="onboarding-next" type="button" onClick={onComplete}>Return to home</button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
