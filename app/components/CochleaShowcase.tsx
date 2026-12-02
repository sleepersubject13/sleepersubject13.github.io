"use client";

import { useState } from "react";
import { COCHLEA_THREADS, LINKS } from "../data/portfolio";

type CochleaTab = "capture" | "threads" | "architecture";

const REPO_FILES = [
  {
    file: "include/cochlea_engine.hxx",
    note: "Owns worker std::jthreads, atomic telemetry, and double-buffered RenderSnapshot"
  },
  {
    file: "include/inner_hair_cell.hxx",
    note: "Per-cell viral absorption, otoferlin synthesis, stereocilia bend, and shared_mutex guard"
  },
  {
    file: "include/threadsafe_queue.hxx",
    note: "Condition-variable producer/consumer queue with std::stop_token cancellation"
  },
  {
    file: "include/sim_types.hxx",
    note: "SFML-agnostic Vec2, SynapticFireEvent, NervePulse, HairCellVisual, and RenderSnapshot"
  },
  {
    file: "source/main.cxx & window_event_handler.cxx",
    note: "60 FPS SFML 3.0 renderer, overloaded event functor, single-draw sf::VertexArray cloud"
  }
];

export function CochleaShowcase() {
  const [activeTab, setActiveTab] = useState<CochleaTab>("capture");

  return (
    <article className="cochlea-showcase" aria-labelledby="cochlea-title">
      <div className="cochlea-header">
        <div className="project-kicker-row">
          <span className="pixel-badge badge-orange">PROJECT 01</span>
          <span className="mono-meta">C++20 / MULTITHREADING / SFML 3.0</span>
        </div>
        <a
          className="arcade-link arcade-link-light"
          href={LINKS.cochleaRepo}
          target="_blank"
          rel="noopener noreferrer"
        >
          GITHUB REPOSITORY <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="cochlea-grid">
        <div className="cochlea-copy">
          <h3 id="cochlea-title" className="cochlea-title">
            Cochlea Simulation
          </h3>
          <p className="cochlea-lead">
            Real-time multi-threaded C++20 &amp; SFML 3.0 simulation of AAV-OTOF gene therapy,
            otoferlin synthesis, and synaptic hearing restoration. Inspired by the inner-ear
            gene therapy breakthrough at Karolinska Institutet.
          </p>
          <p className="cochlea-body">
            Built to explore deterministic synchronization across physics, biological state, and
            real-time rendering without stalling the frame loop. Injecting viral vectors into
            the fluid chamber triggers Brownian diffusion, receptor binding on 10 inner hair cells,
            otoferlin transcription, and threshold-gated synaptic pulses along the auditory nerve.
          </p>
          <p className="cochlea-note">
            Note: This is an interactive systems and visualization project inspired by published
            clinical research, not a validated medical or clinical model.
          </p>

          <dl className="spec-strip">
            <div>
              <dt>STANDARD</dt>
              <dd>C++20 (jthread, stop_token)</dd>
            </div>
            <div>
              <dt>GRAPHICS</dt>
              <dd>SFML 3.0 via CMake FetchContent</dd>
            </div>
            <div>
              <dt>RACE CHECKS</dt>
              <dd>GCC / Clang TSan ready</dd>
            </div>
          </dl>

          <div className="tech-line">
            <span>C++20</span>
            <span>SFML 3.0</span>
            <span>CMake 4.0</span>
            <span>std::shared_mutex</span>
          </div>
        </div>

        <div className="cochlea-monitor">
          <div className="monitor-tabs" role="tablist" aria-label="Cochlea simulation views">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "capture"}
              className={`monitor-tab ${activeTab === "capture" ? "is-active" : ""}`}
              onClick={() => setActiveTab("capture")}
            >
              01 // LIVE RUN
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "threads"}
              className={`monitor-tab ${activeTab === "threads" ? "is-active" : ""}`}
              onClick={() => setActiveTab("threads")}
            >
              02 // THREAD PIPELINE
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "architecture"}
              className={`monitor-tab ${activeTab === "architecture" ? "is-active" : ""}`}
              onClick={() => setActiveTab("architecture")}
            >
              03 // SOURCE MAP
            </button>
          </div>

          <div className="crt-screen">
            {activeTab === "capture" && (
              <div className="crt-capture-panel" role="tabpanel">
                <div className="crt-scanline-wrap">
                  <img
                    src="/images/cochlea-sim-run.gif"
                    alt="Screen recording of CochleaSim C++20 and SFML 3.0 application running"
                    className="cochlea-gif"
                  />
                </div>
                <div className="crt-caption-bar">
                  <span>CAPTURED FROM ./build/cochlea-sim</span>
                  <span>CLICK / SPACE: INJECT | UP/DOWN: VOLUME | R: RESET</span>
                </div>
              </div>
            )}

            {activeTab === "threads" && (
              <div className="crt-panel-pad" role="tabpanel">
                <div className="thread-list">
                  {COCHLEA_THREADS.map((thread) => (
                    <div className="thread-row" key={thread.id}>
                      <div className="thread-head">
                        <span className="thread-id">{thread.id}</span>
                        <strong>{thread.role}</strong>
                        <span className="thread-rate">{thread.rate}</span>
                      </div>
                      <p className="thread-primitives">{thread.primitives}</p>
                      <p className="thread-detail">{thread.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "architecture" && (
              <div className="crt-panel-pad" role="tabpanel">
                <p className="arch-intro">
                  Core headers live cleanly separated from SFML rendering types (
                  <code>sim_types.hxx</code>) and shut down in deterministic declaration order via{" "}
                  <code>std::jthread</code> destructor joining.
                </p>
                <div className="file-map">
                  {REPO_FILES.map((entry) => (
                    <div className="file-map-row" key={entry.file}>
                      <code>{entry.file}</code>
                      <span>{entry.note}</span>
                    </div>
                  ))}
                </div>
                <div className="arch-telemetry">
                  <span>10 INNER HAIR CELLS</span>
                  <span>250 AAV VECTORS / DOSE</span>
                  <span>100 dB -&gt; 20 dB THRESHOLD</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
