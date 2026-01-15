// src/components/ValentineCard.tsx
import React, { useState, useEffect } from "react";
import "./ValentineCard.css";
import { Heart, Flower, Sparkle, MessageCircle } from "lucide-react";
import Confetti from "react-confetti";

const ValentineCard: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [response, setResponse] = useState<"yes" | "no" | null>(null);
  const [hearts, setHearts] = useState<
    Array<{ id: number; x: number; y: number; size: number }>
  >(() =>
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 10,
    }))
  );
  const [showConfetti, setShowConfetti] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [sparkles, setSparkles] = useState<
    Array<{ id: number; left: number; top: number }>
  >(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
    }))
  );

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    // Play a gentle sound
    const audio = new Audio(
      "https://assets.mixkit.co/sfx/preview/mixkit-heartbeat-1184.mp3"
    );
    audio.volume = 0.3;
    audio.play().catch(() => {});
  };

  const handleResponse = (answer: "yes" | "no") => {
    setResponse(answer);
    if (answer === "yes") {
      setShowConfetti(true);
      const audio = new Audio(
        "https://assets.mixkit.co/sfx/preview/mixkit-happy-crowd-laugh-464.mp3"
      );
      audio.volume = 0.5;
      audio.play().catch(() => {});

      setTimeout(() => setShowConfetti(false), 8000);
    } else {
      // Make "No" button move away
      const noButton = document.querySelector(".no-button");
      if (noButton) {
        noButton.classList.add("run-away");
      }
    }
  };

  const renderHearts = () => (
    <div className="floating-hearts">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.x}%`,
            top: `${heart.y}%`,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
            animationDelay: `${heart.id * 0.2}s`,
          }}
        >
          <Heart className="heart-svg" fill="#ff6b8b" color="#ff6b8b" />
        </div>
      ))}
    </div>
  );

  const renderFlowers = () => (
    <div className="flowers-container">
      {[...Array(8)].map((_, i) => (
        <div key={i} className={`flower flower-${i % 4}`}>
          <Flower className="flower-svg" color="#ff9eb5" />
        </div>
      ))}
    </div>
  );

  return (
    <div className={`valentine-container ${isOpen ? "open" : ""}`}>
      {showConfetti && (
        <Confetti width={dimensions.width} height={dimensions.height} />
      )}

      {renderHearts()}
      {renderFlowers()}

      <div className="card-wrapper">
        {!isOpen ? (
          <div className="card-cover" onClick={handleOpen}>
            <div className="cover-content">
              <Sparkle className="sparkle-1" color="#ffd700" />
              <Sparkle className="sparkle-2" color="#ff9eb5" />
              <Sparkle className="sparkle-3" color="#ff6b8b" />

              <div className="cover-title">
                <Heart className="heart-icon" fill="#ff6b8b" color="#ff6b8b" />
                <h1>For My Babby Girl, Ayomide (Novia) </h1>
                <Heart className="heart-icon" fill="#ff6b8b" color="#ff6b8b" />
              </div>

              <p className="tap-instruction">
                Tap to open your special message
              </p>

              <div className="rose-petals">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="petal"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="card-inside">
            <div className="inside-content">
              <div className="header-section">
                <MessageCircle className="message-icon" color="#ff6b8b" />
                <h2>My Heartbeat,</h2>
              </div>

              <div className="message-section">
                <p>
                  Every moment with you feels like a beautiful symphony. Your
                  smile lights up my world, and your laughter is the sweetest
                  melody.
                </p>

                <div className="special-question">
                  <Heart
                    className="question-heart"
                    fill="#ff6b8b"
                    color="#ff6b8b"
                  />
                  <h3>Will you be my Valentine?</h3>
                  <Heart
                    className="question-heart"
                    fill="#ff6b8b"
                    color="#ff6b8b"
                  />
                </div>

                <p className="closing-message">
                  You mean everything to me, and I would be honored to celebrate
                  this special day with you.
                </p>
              </div>

              <div className="response-section">
                <button
                  className="response-button yes-button"
                  onClick={() => handleResponse("yes")}
                >
                  <Heart className="button-icon" />
                  Yes, Absolutely!
                </button>

                <button
                  className="response-button no-button"
                  onClick={() => handleResponse("no")}
                >
                  <Heart className="button-icon" />
                  Maybe Next Time
                </button>
              </div>

              {response && (
                <div className={`response-message ${response}`}>
                  {response === "yes" ? (
                    <>
                      <h3>🥺🥺🥺🥹🥹</h3>
                      <p>
                        You've made me the happiest person! I Love You My
                        Babygirl! 💕
                      </p>
                    </>
                  ) : (
                    <p>
                      🙄🙄🙄🙄🙄👀👀👀👀👀 <br /> It's okay.
                      <br /> 🚶‍♂️🚶‍♂️🚶‍♂️🚶‍♂️🚶‍♂️
                    </p>
                  )}
                </div>
              )}

              <div className="signature">
                <p>With all my love,</p>
                <p className="signature-name">Your Secret Admirer</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="sparkles">
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="sparkle"
            style={{
              left: `${sparkle.left}%`,
              top: `${sparkle.top}%`,
              animationDelay: `${sparkle.id * 0.1}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default ValentineCard;
