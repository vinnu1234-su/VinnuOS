import { useEffect, useState } from "react";
import { ArrowIcon } from "../components/icons";
import { imageFallbacks, setFallbackImage } from "../utils/imageFallback";

const categoryByOffer = {
  grocery: "groceries",
  furniture: "furniture",
  electronics: "electronics",
};

export default function Offers({ offers, onCategoryOpen }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % offers.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [offers.length]);

  function move(direction) {
    setActiveIndex((current) =>
      (current + direction + offers.length) % offers.length,
    );
  }

  const activeOffer = offers[activeIndex];

  return (
    <section className="offer-hero" id="offers" aria-label="Current offers">
      <button
        className="offer-card"
        type="button"
        onClick={() => onCategoryOpen(categoryByOffer[activeOffer.id])}
        aria-label={`Open ${activeOffer.eyebrow} category`}
      >
        <img
          className="offer-photo"
          src={activeOffer.image}
          alt={`${activeOffer.eyebrow} offer`}
          onError={(event) =>
            setFallbackImage(event, imageFallbacks[activeOffer.id])
          }
        />
      </button>

      <div className="offer-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous banner">←</button>
        <div className="offer-dots" aria-label="Choose banner">
          {offers.map((offer, index) => (
            <button
              key={offer.id}
              className={index === activeIndex ? "active" : ""}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show banner ${index + 1}`}
            />
          ))}
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next banner">→</button>
      </div>
    </section>
  );
}
