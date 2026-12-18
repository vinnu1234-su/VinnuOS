import { useState } from "react";

const steps = ["Store details", "Location", "Documents", "Payment", "Verification"];

export default function RetailerOnboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [paymentStatus, setPaymentStatus] = useState("idle");
  const [photoNames, setPhotoNames] = useState([]);
  const [photoPreviews, setPhotoPreviews] = useState([]);
  const [showWordHunt, setShowWordHunt] = useState(false);
  const [foundWords, setFoundWords] = useState([]);
  const [selectedCells, setSelectedCells] = useState([]);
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

  function addPhotoFiles(files) {
    const imageFiles = Array.from(files || []).filter((file) => file.type.startsWith("image/"));
    if (!imageFiles.length) return;
    const names = imageFiles.map((file) => file.name);
    const previews = imageFiles.map((file) => URL.createObjectURL(file));
    setPhotoNames((current) => [...current, ...names]);
    setPhotoPreviews((current) => [...current, ...previews]);
    update("Shop photos", [...photoNames, ...names].join(", "));
  }

  function handlePaste(event) {
    const imageFiles = Array.from(event.clipboardData?.files || []).filter((file) =>
      file.type.startsWith("image/"),
    );
    if (imageFiles.length) {
      event.preventDefault();
      addPhotoFiles(imageFiles);
    }
  }

  function simulatePayment(status) {
    setPaymentStatus(status);
    if (status === "success") {
      update("Payment status", "Razorpay success");
      setStep(4);
    } else {
      update("Payment status", "Razorpay failed");
    }

    const wordGrid = [
      ["V","I","N","N","U","O","S","X","Q"],
      ["R","E","T","A","I","L","E","R","A"],
      ["A","K","C","O","H","S","V","P","U"],
      ["T","V","E","R","I","F","Y","I","T"],
      ["X","M","A","R","K","E","T","A","H"],
      ["P","A","Y","M","E","N","T","E","O"],
      ["S","H","O","P","Q","Z","N","O","R"],
      ["I","N","V","E","N","T","O","R","Y"],
      ["U","S","T","O","R","E","X","C","Y"],
    ];
    const huntWords = ["VINNUOS", "RETAILER", "VERIFY", "MARKET", "PAYMENT", "SHOP", "INVENTORY"];

    function toggleCell(row, column) {
      const key = `${row}-${column}`;
      setSelectedCells((current) =>
        current.includes(key) ? current.filter((item) => item !== key) : [...current, key],
      );
    }

    function checkSelection() {
      const selectedText = selectedCells
        .sort()
        .map((key) => {
          const [row, column] = key.split("-").map(Number);
          return wordGrid[row]?.[column];
        })
        .join("");
      const match = huntWords.find((word) =>
        selectedText === word || selectedText === [...word].reverse().join(""),
      );
      if (match && !foundWords.includes(match)) setFoundWords((current) => [...current, match]);
    }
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
              <label><span>Google Maps link</span><input required value={data.maps || ""} onChange={(e) => update("maps", e.target.value)} placeholder="Paste the exact Google Maps location link" /></label>
              <div className="gps-fields">
                <label><span>Store latitude</span><input required type="number" step="any" value={data.latitude || ""} onChange={(e) => update("latitude", e.target.value)} /></label>
                <label><span>Store longitude</span><input required type="number" step="any" value={data.longitude || ""} onChange={(e) => update("longitude", e.target.value)} /></label>
              </div>
              <button className="onboarding-next" type="submit">Continue</button>
            </form>
          )}

          {step === 2 && (
            <form className="onboarding-form" onSubmit={next}>
              {["Business registration", "Owner ID proof", "Store address proof"].map((label) => (
                <label className="upload-field" key={label}><span>{label}</span><input type="file" onChange={(e) => update(label, e.target.files?.[0]?.name || "")} /><small>{data[label] || "Choose file"}</small></label>
              ))}

              <div className="shop-photo-section" tabIndex="0" onPaste={handlePaste}>
                <div className="shop-photo-heading">
                  <div><span>Shop photos</span><small>Add storefront and inside-shop photos. You can choose files or paste images here.</small></div>
                  <label className="shop-photo-upload">Choose photos<input type="file" accept="image/*" multiple onChange={(event) => addPhotoFiles(event.target.files)} /></label>
                </div>
                <div className="shop-photo-dropzone" onPaste={handlePaste}>
                  {photoPreviews.length ? (
                    <div className="shop-photo-previews">
                      {photoPreviews.map((preview, index) => (
                        <img key={`${preview}-${index}`} src={preview} alt={`Shop photo ${index + 1}`} />
                      ))}
                    </div>
                  ) : (
                    <p>Click “Choose photos” or paste an image with Ctrl/⌘ + V.</p>
                  )}
                </div>
              </div>
              <button className="onboarding-next" type="submit">Continue to payment</button>
            </form>
          )}

          {step === 3 && (
            <div className="payment-step">
              {paymentStatus === "failed" ? (
                <div className="payment-failed">
                  <div className="payment-status-icon">×</div>
                  <h3>Razorpay payment failed</h3>
                  <p>The payment could not be completed. Please retry to continue retailer registration.</p>
                  <button className="onboarding-next" type="button" onClick={() => setPaymentStatus("idle")}>Retry payment</button>
                </div>
              ) : (
                <>
                  <div className="payment-summary">
                    <div><p>Razorpay demo payment</p><h3>Retailer verification plan</h3></div>
                    <strong>₹999</strong>
                  </div>
                  <p className="payment-note">Demo only — choose the outcome to test the registration flow. No real payment will be processed.</p>
                  <div className="payment-options">
                    <button type="button" className="payment-success-option" onClick={() => simulatePayment("success")}>
                      <span>✓</span><div><strong>Razorpay success</strong><small>Complete registration successfully</small></div>
                    </button>
                    <button type="button" className="payment-failed-option" onClick={() => simulatePayment("failed")}>
                      <span>×</span><div><strong>Razorpay failed</strong><small>Test the retry flow</small></div>
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="verification-progress-state">
              <div className="verification-animation" role="status">
                <div className="verification-radar"><span /><span /><span /></div>
                <div className="verification-check">V</div>
              </div>
              <p className="auth-kicker">Application received</p>
              <h3>Verification in progress</h3>
              <p>Your payment and registration details are submitted. Retailer login will be available after platform verification.</p>
              <div className="verification-timeline">
                <span className="complete">Payment verified</span>
                <span className="complete">Documents received</span>
                <span className="active">Platform review</span>
              </div>
              <button className="onboarding-next" type="button" onClick={() => setShowWordHunt(true)}>Enter the verification waiting room</button>
              {showWordHunt && (
                <div className="word-hunt">
                  <div className="word-hunt-heading"><div><p>Hard word hunt</p><h4>Find all hidden words</h4></div><span>{foundWords.length}/{huntWords.length}</span></div>
                  <div className="word-hunt-grid">
                    {wordGrid.map((row, rowIndex) => (
                      row.map((letter, columnIndex) => (
                        <button
                          type="button"
                          className={selectedCells.includes(`${rowIndex}-${columnIndex}`) ? "selected" : ""}
                          key={`${rowIndex}-${columnIndex}`}
                          onClick={() => toggleCell(rowIndex, columnIndex)}
                        >
                          {letter}
                        </button>
                      ))
                    ))}
                  </div>
                  <div className="word-hunt-words">{huntWords.map((word) => <span className={foundWords.includes(word) ? "found" : ""} key={word}>{word}</span>)}</div>
                  <button className="word-hunt-check" type="button" onClick={checkSelection}>Check selection</button>
                  {foundWords.length === huntWords.length && <p className="word-hunt-complete">Puzzle complete — thank you for waiting.</p>}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
