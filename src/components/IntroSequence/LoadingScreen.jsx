import { useEffect, useState } from "react";
import EcellLogo from "../global/EcellLogo";
import { event } from "../../data/event";
import "./LoadingScreen.css";

const spiderImages = [
  "/LOADING/Mcr Stickers for Sale.png",
  "/LOADING/Logo Stickers - 10,000 Results _ Zazzle.png",
  "/LOADING/Spider Man Brand New Day Emblem PNG.png",
  "/LOADING/download (26).png",
  "/LOADING/Camisa 905.png",
  "/LOADING/Spider-Man Logo Film Drawing PNG.png",
  "/LOADING/The Amazing Spider-Man 2 YouTube Logo - Symmetry PNG.png",
  "/LOADING/images (42).png",
  "/LOADING/images (4).png",
  "/LOADING/spiderman-logo-spider-symbol-design-uBW5Lezs.png",
];

export default function LoadingScreen({ progress, visible }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Preload images to prevent flickering
  useEffect(() => {
    spiderImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Cycle spider logo every 500ms
  useEffect(() => {
    if (!visible) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % spiderImages.length);
    }, 500);
    return () => clearInterval(interval);
  }, [visible]);

  return (
    <div
      className={`loading-screen${visible ? "" : " loading-screen--hidden"}`}
      role="status"
      aria-live="polite"
    >
      <div className="loading-screen__brand-block">
        <EcellLogo size="medium" />
        <h1 className="loading-screen__title text-display">
          {event.name} <span className="loading-screen__year">{event.year}</span>
        </h1>
        <p className="loading-screen__status text-technical">INITIALIZING...</p>
      </div>

      <div id="loading-container">
        <img
          id="spider-symbol"
          src={spiderImages[currentIndex]}
          alt="Spider-Man Loading..."
        />
      </div>

      <span className="sr-only">Loading BUILTATHON 2026 — {progress}%</span>
    </div>
  );
}
