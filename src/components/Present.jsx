import React, { useState } from "react";
import SectionWrapper from "./SectionWrapper";
import "../assets/css/present.css";
function Present() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedGift, setSelectedGift] = useState(null);

  return (
    <SectionWrapper>
      <div className="mb-64">
        <h1 className="absolute -top-[7rem] left-0 right-0 text-center flex items-center justify-center text-xl font-extrabold text-customBlue drop-shadow-lg">
          {isOpen ? "Choose one gift!" : "Click the box to see your gifts!"}
        </h1>
      </div>
      <div className="birthday-gift">
        <input
          id="click"
          type="checkbox"
          checked={isOpen}
          onChange={(event) => setIsOpen(event.target.checked)}
        />
        <label className={`gift ${isOpen ? "gift-open" : ""}`} htmlFor="click">
          <div className="gift-top"></div>
          <div className="gift-bottom"></div>
          <button
            type="button"
            className="entry raffle raffle-1 gift-ticket raffle-ticket"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              if (isOpen) setSelectedGift("Movie Date");
            }}
          >
            <div className="no-scale">
              <span className="ticket-text">
                Free
                <br />
                Movie Date
              </span>
            </div>
          </button>
          <button
            type="button"
            className="entry raffle raffle-2 gift-ticket raffle-ticket"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              if (isOpen) setSelectedGift("Mountain Date");
            }}
          >
            <div className="no-scale">
              <span className="ticket-text">
                Free
                <br />
                Mountain Date
              </span>
            </div>
          </button>
          <button
            type="button"
            className="entry raffle raffle-3 gift-ticket raffle-ticket"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              if (isOpen) setSelectedGift("Dinner");
            }}
          >
            <div className="no-scale">
              <span className="ticket-text">
                Free
                <br />
                Dinner
              </span>
            </div>
          </button>
        </label>

        {selectedGift && (
          <div className="gift-card-overlay" role="dialog" aria-modal="true">
            <button
              type="button"
              className="gift-card-close"
              onClick={() => setSelectedGift(null)}
              aria-label="Close gift card"
            >
              ×
            </button>
            <div className="gift-card">
              <div className="gift-card-front">
                <span>🎁</span>
              </div>
              <div className="gift-card-inside">
                <p>Congratulations, but let’s do it later, okay? :)</p>
                <strong>Free {selectedGift}</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}

export default Present;
