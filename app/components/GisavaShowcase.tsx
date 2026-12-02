"use client";

import { useState } from "react";
import { GISAVA_SPECS, LINKS } from "../data/portfolio";

export function GisavaShowcase() {
  const [activeId, setActiveId] = useState<"vault" | "security" | "tests">("vault");
  const currentTab = GISAVA_SPECS.find((tab) => tab.id === activeId) ?? GISAVA_SPECS[0];

  return (
    <article className="gisava-showcase" aria-labelledby="gisava-title">
      <div className="gisava-grid">
        <div className="gisava-copy">
          <div className="project-kicker-row">
            <span className="pixel-badge badge-ink">PROJECT 02</span>
            <span className="mono-meta">SOLIDITY 0.8.28 / FOUNDRY / SMART CONTRACTS</span>
          </div>

          <h3 id="gisava-title" className="project-heading">
            GISAVA Smart Contracts
          </h3>

          <p className="project-summary">
            The on-chain vault layer for GISAVA, a non-custodial cryptocurrency savings project.
            This repository covers the Solidity smart contracts and Foundry test suite specifically,
            separate from the Flutter client application.
          </p>

          <p className="project-detail">
            On <code>main</code>, the <code>Gisava</code> contract handles native cryptocurrency
            deposits and withdrawals with per-user accounting, <code>ReentrancyGuard</code>, and
            Checks-Effects-Interactions ordering. Active development across <code>dev</code> and
            feature branches extends the vault with <code>SafeERC20</code> token handling,
            balance-delta deposit checks, owner-managed token allowlisting, and deposit-only
            emergency pausing that keeps user withdrawals unblocked.
          </p>

          <div className="tech-line tech-line-paper">
            <span>Solidity 0.8.28</span>
            <span>Foundry</span>
            <span>OpenZeppelin</span>
            <span>SafeERC20</span>
          </div>

          <div className="project-actions">
            <a
              className="arcade-link arcade-link-dark"
              href={LINKS.gisavaRepo}
              target="_blank"
              rel="noopener noreferrer"
            >
              INSPECT GISAVA-SC ON GITHUB <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="gisava-inspector">
          <div className="inspector-header">
            <span className="mono-meta">CONTRACT SPEC // src/Gisava.sol</span>
            <span className="branch-pill">{currentTab.branchNote}</span>
          </div>

          <div className="inspector-tabs" role="tablist" aria-label="GISAVA contract architecture">
            {GISAVA_SPECS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={tab.id === activeId}
                className={`inspector-tab ${tab.id === activeId ? "is-active" : ""}`}
                onClick={() => setActiveId(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="inspector-body" role="tabpanel">
            {currentTab.items.map((item) => (
              <div className="inspector-item" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
