"use client";

import { useEffect, useState } from "react";
import { MOBIFI_SCREENS } from "../data/portfolio";

export function MobifiGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") {
        setSelectedIndex((idx) => (idx === null ? null : (idx + 1) % MOBIFI_SCREENS.length));
      }
      if (event.key === "ArrowLeft") {
        setSelectedIndex((idx) =>
          idx === null ? null : (idx - 1 + MOBIFI_SCREENS.length) % MOBIFI_SCREENS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

  const activeScreen = selectedIndex !== null ? MOBIFI_SCREENS[selectedIndex] : null;

  return (
    <div className="mobifi-gallery-shell">
      <div className="gallery-bar">
        <span className="mono-meta">MOBIFI FLUTTER CLIENT // THREE PRODUCTION SCREENS</span>
        <span className="mono-meta">SELECT ANY SCREEN TO INSPECT</span>
      </div>

      <div className="mobifi-screens" aria-label="MobiFi mobile application screenshots">
        {MOBIFI_SCREENS.map((screen, idx) => (
          <figure className="mobifi-frame" key={screen.code}>
            <button
              type="button"
              className="mobifi-zoom-btn"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Inspect ${screen.code}: ${screen.caption}`}
            >
              <img
                src={screen.src}
                alt={`MobiFi Flutter app screenshot: ${screen.caption}`}
                loading="lazy"
              />
            </button>
            <figcaption>
              <span className="screen-code">{screen.code}</span>
              <span>{screen.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {activeScreen && selectedIndex !== null && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`MobiFi screenshot ${activeScreen.code}`}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-bar">
              <span className="mono-meta">
                {activeScreen.code} / 0{selectedIndex + 1} OF 0{MOBIFI_SCREENS.length}
              </span>
              <div className="lightbox-controls">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + MOBIFI_SCREENS.length) % MOBIFI_SCREENS.length
                    )
                  }
                >
                  PREV
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % MOBIFI_SCREENS.length)}
                >
                  NEXT
                </button>
                <button type="button" onClick={() => setSelectedIndex(null)}>
                  CLOSE
                </button>
              </div>
            </div>
            <img
              src={activeScreen.src}
              alt={`MobiFi Flutter app screenshot: ${activeScreen.caption}`}
              className="lightbox-img"
            />
            <p className="lightbox-caption">{activeScreen.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
