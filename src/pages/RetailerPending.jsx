import { useState } from "react";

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

export default function RetailerPending({ account, onHome, onLogout }) {
  const [showGame, setShowGame] = useState(false);
  const [selected, setSelected] = useState([]);
  const [found, setFound] = useState([]);

  function toggle(row, column) {
    const key = `${row}-${column}`;
    setSelected((current) => current.includes(key) ? current.filter((item) => item !== key) : [...current, key]);
  }

  function checkSelection() {
    const text = [...selected].sort().map((key) => {
      const [row, column] = key.split("-").map(Number);
      return wordGrid[row]?.[column];
    }).join("");
    const match = huntWords.find((word) => text === word || text === [...word].reverse().join(""));
    if (match && !found.includes(match)) setFound((current) => [...current, match]);
  }

  return (
    <main className="pending-page">
      <section>
        <button className="auth-brand" type="button" onClick={onHome}><span>V</span> VinnuOS</button>
        <div className="pending-card verification-progress-card">
          <div className="verification-animation" role="status" aria-label="Verification in progress">
            <div className="verification-radar"><span /><span /><span /></div>
            <div className="verification-check">V</div>
          </div>
          <p>Application status</p>
          <h1>Verification in progress</h1>
          <p>{account?.name || "Your store"} is submitted for review. Retailer login will be available after platform verification.</p>
          <div className="pending-steps">
            <span className="complete">Store details</span>
            <span className="complete">Documents</span>
            <span className="current">Platform review</span>
          </div>

          {!showGame ? (
            <button className="pending-game-button" type="button" onClick={() => setShowGame(true)}>
              Enter verification waiting room
            </button>
          ) : (
            <div className="word-hunt">
              <div className="word-hunt-heading"><div><p>Hard word hunt</p><h4>Find all hidden words</h4></div><span>{found.length}/{huntWords.length}</span></div>
              <div className="word-hunt-grid">
                {wordGrid.map((row, rowIndex) => (
                  row.map((letter, columnIndex) => (
                    <button type="button" key={`${rowIndex}-${columnIndex}`} className={selected.includes(`${rowIndex}-${columnIndex}`) ? "selected" : ""} onClick={() => toggle(rowIndex, columnIndex)}>{letter}</button>
                  ))
                ))}
              </div>
              <div className="word-hunt-words">{huntWords.map((word) => <span className={found.includes(word) ? "found" : ""} key={word}>{word}</span>)}</div>
              <button className="word-hunt-check" type="button" onClick={checkSelection}>Check selection</button>
              {found.length === huntWords.length && <p className="word-hunt-complete">Puzzle complete — thank you for waiting.</p>}
            </div>
          )}
          <div className="pending-card-actions">
            <button type="button" onClick={onHome}>Return to marketplace</button>
            <button type="button" onClick={onLogout}>Sign out</button>
          </div>
        </div>
      </section>
    </main>
  );
}
