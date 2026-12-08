export const LINKS = {
  github: "https://github.com/sleepersubject13",
  linkedin: "https://linkedin.com/in/jimkelly-nzioka-3890b33b2",
  cochleaRepo: "https://github.com/sleepersubject13/cochlea-sim",
  gisavaRepo: "https://github.com/sleepersubject13/gisava-sc",
  ethglobalShowcase: "https://ethglobal.com/showcase/travel-protocol-1skiq",
  ethglobalCertificate: "/documents/ethglobal-brussels-2024-certificate.pdf",
  web3dartRepo: "https://github.com/xclud/web3dart",
  web3dartPr: "https://github.com/xclud/web3dart/pull/170",
  firefoxBug2051535: "https://bugzilla.mozilla.org/show_bug.cgi?id=2051535",
  firefoxPhabD349483: "https://phabricator.services.mozilla.com/D349483",
  firefoxBug2068471: "https://bugzilla.mozilla.org/show_bug.cgi?id=2068471",
  firefoxPhabD349806: "https://phabricator.services.mozilla.com/D349806",
  firefoxBug2068471LandedCommit: "https://github.com/mozilla-firefox/firefox/commit/5c78a7db4d52",
} as const;

export interface CochleaThreadSpec {
  id: string;
  role: string;
  rate: string;
  primitives: string;
  detail: string;
}

export const COCHLEA_THREADS: CochleaThreadSpec[] = [
  {
    id: "T-01",
    role: "Diffusion Worker",
    rate: "120 Hz (std::jthread)",
    primitives: "m_particles_mutex + lock-free AABB pre-check",
    detail:
      "Steps 2D Brownian kinematics for injected AAV-OTOF vectors inside the scala tympani chamber, runs a lock-free bounding check against each InnerHairCell, and acquires std::shared_mutex exclusively only on membrane contact."
  },
  {
    id: "T-02",
    role: "Cellular Biology Worker",
    rate: "120 Hz (std::jthread)",
    primitives: "std::atomic phase/amplitude + threadsafe_queue::push",
    detail:
      "Advances incoming sound wave phase, transcribes otoferlin with diminishing returns (capped at 6 viral copies), computes stereocilia bend, and emits a SynapticFireEvent after a 0.25s refractory cooldown when otoferlin >= 50% and deflection >= 0.45."
  },
  {
    id: "T-03",
    role: "Auditory Nerve Consumer",
    rate: "Event-driven (0% idle CPU)",
    primitives: "std::condition_variable_any + std::stop_token",
    detail:
      "Blocks in threadsafe_queue::wait_and_pop(stoken) until a hair cell fires or shutdown is requested, then queues an electrical NervePulse down that cell's fiber and increments atomic total_spikes."
  },
  {
    id: "MAIN",
    role: "SFML 3.0 Renderer & Input",
    rate: "60 FPS (main thread)",
    primitives: "std::shared_lock<std::shared_mutex>",
    detail:
      "Reads double-buffered RenderSnapshot frames without stalling physics, dispatches overloaded WindowEventHandler functors (click/Space injection, Up/Down amplitude, R reset), and batches all viral vectors into one sf::VertexArray draw call."
  }
];

export interface GisavaSpecTab {
  id: "vault" | "security" | "tests";
  label: string;
  branchNote: string;
  items: { title: string; detail: string }[];
}

export const GISAVA_SPECS: GisavaSpecTab[] = [
  {
    id: "vault",
    label: "Vault Accounting",
    branchNote: "main + dev branches",
    items: [
      {
        title: "depositNative() & withdrawNative(uint256)",
        detail:
          "Tracks per-user ETH balances in nativeBalances[msg.sender] with explicit ZeroAmount, InsufficientBalance, and NativeTransferFailed custom errors."
      },
      {
        title: "depositToken(IERC20, uint256) & withdrawToken(IERC20, uint256)",
        detail:
          "Implemented on the dev and ERC-20 feature branches using OpenZeppelin SafeERC20 and per-user, per-token accounting in tokenBalances[user][token]."
      },
      {
        title: "Balance-Delta Accounting",
        detail:
          "depositToken checks token.balanceOf(address(this)) before and after safeTransferFrom, crediting received = balanceAfter - balanceBefore and reverting on ZeroReceived."
      }
    ]
  },
  {
    id: "security",
    label: "Security & Controls",
    branchNote: "OpenZeppelin 0.8.28",
    items: [
      {
        title: "Checks-Effects-Interactions + ReentrancyGuard",
        detail:
          "Both withdrawNative and withdrawToken debit user balances and emit Withdrawn events before executing external ETH .call or token.safeTransfer, guarded by nonReentrant."
      },
      {
        title: "Owner Token Allowlist (dev / feature/token-allowlist)",
        detail:
          "Ownable restricts addSupportedToken and removeSupportedToken to the owner and rejects zero addresses; unallowlisted deposits revert with TokenNotSupported."
      },
      {
        title: "Deposit-Only Emergency Pause (dev / feature/emergency-pause)",
        detail:
          "pause() and unpause() gate depositNative and depositToken via whenNotPaused, while leaving withdrawNative and withdrawToken unpaused so users never lose exit access."
      }
    ]
  },
  {
    id: "tests",
    label: "Foundry Test Suite",
    branchNote: "test/Gisava.t.sol",
    items: [
      {
        title: "Balance Isolation & Contract Solvency Invariants",
        detail:
          "Tests multi-user native ETH and MockUSDC / MockDAI deposits and verifies address(gisava).balance equals the sum of individual user balances."
      },
      {
        title: "Failure & Revert Paths",
        detail:
          "Covers ZeroAmount on deposits/withdrawals, InsufficientBalance, unapproved ERC-20 transfers, TokenNotSupported, and OwnableUnauthorizedAccount checks."
      },
      {
        title: "Exit Guarantees Under Pause or Delisting",
        detail:
          "Verifies testCanWithdrawNativeWhenPaused, testCanWithdrawTokenWhenPaused, and testCanWithdrawAfterTokenIsDelisted so funds remain withdrawable."
      }
    ]
  }
];

export interface ExperienceItem {
  index: string;
  company: string;
  role: string;
  period: string;
  location: string;
  stack: string[];
  summary: string;
  highlights: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    index: "01",
    company: "Halvari Technologies",
    role: "Lead Developer",
    period: "April 2025 - Present",
    location: "Nairobi, Kenya (Remote)",
    stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "M-Pesa", "Pesapal"],
    summary:
      "Lead developer for a Kenyan property marketplace, owning application architecture, backend integration, payment flows, and production releases.",
    highlights: [
      "Architected and built the Flutter mobile client and managed production app releases.",
      "Implemented Supabase and PostgreSQL services including Row Level Security policies, database functions, RPCs, and paginated filtered search.",
      "Integrated Pesapal and M-Pesa payments, Twilio SMS authentication, image uploads, and push/in-app notifications alongside listing management, user blocking, fraud reporting, and account recovery."
    ]
  },
  {
    index: "02",
    company: "DeTrip",
    role: "Co-founder / Frontend Developer",
    period: "July 2024 - March 2025",
    location: "Remote",
    stack: ["Next.js", "React", "TypeScript", "Polygon"],
    summary:
      "Built frontend booking and Web3 reward experiences for a travel platform connecting global hotel inventory with fiat and crypto payments.",
    highlights: [
      "Developed hotel discovery and booking workflows with Next.js, React, and TypeScript.",
      "Integrated backend APIs and checkout flows across both fiat and cryptocurrency payment providers.",
      "Contributed to Polygon-based NFT membership, rewards, and cashback tier interfaces."
    ]
  },
  {
    index: "03",
    company: "MobiFi",
    role: "Flutter Engineer / Frontend Developer",
    period: "March 2022 - June 2024",
    location: "Netherlands (Remote)",
    stack: ["Flutter", "Dart", "Firebase", "PostgreSQL", "Web3"],
    summary:
      "Built and maintained a European parking application alongside client-facing web interfaces and MoFi token reward integrations.",
    highlights: [
      "Developed customer-facing Flutter features and REST API integrations for the mobile parking app.",
      "Worked with Firebase and PostgreSQL-backed services and integrated smart contract workflows tied to the MoFi token ecosystem.",
      "Reviewed technical Flutter assignments for engineering interviews and collaborated on website and client-facing interfaces."
    ]
  }
];

export interface OpenSourceLink {
  label: string;
  url: string;
}

export interface OpenSourceContribution {
  id: string;
  scope: string;
  title: string;
  status: string;
  statusTone: "accepted" | "review";
  summary?: string;
  details?: string;
  highlights?: string[];
  links: OpenSourceLink[];
}

export interface OpenSourceProject {
  project: string;
  roleTag: string;
  repoLabel?: string;
  repoUrl?: string;
  contributions: OpenSourceContribution[];
}

export const OPEN_SOURCE_PROJECTS: OpenSourceProject[] = [
  {
    project: "Mozilla Firefox",
    roleTag: "C++ & XPCOM Contributor",
    contributions: [
      {
        id: "Bug #2051535",
        scope: "C++ // DOM Command Handling",
        title: "Remove dead assignments in nsCommandManager.cpp",
        status: "Landed, Firefox 164",
        statusTone: "accepted",
        highlights: [
          "Resolved a Clang static analysis issue in Firefox's DOM command handling component.",
          "Removed redundant assignments in GetCommandState() and DoCommand() while preserving existing behaviour.",
          "Built Firefox Nightly from source and validated the patch through compilation, formatting checks, and runtime testing.",
          "Reviewed and accepted by Mozilla engineer Sylvestre Ledru."
        ],
        links: [
          { label: "Bugzilla #2051535", url: LINKS.firefoxBug2051535 },
          { label: "Phabricator D349483", url: LINKS.firefoxPhabD349483 }
        ]
      },
      {
        id: "Bug #2068471",
        scope: "XPCOM & Shutdown Infrastructure",
        title: "Consolidate nsTerminator test hooks into nsITerminatorTest",
        status: "Landed",
        statusTone: "accepted",
        highlights: [
          "Refactored Firefox's shutdown testing interfaces across C++, XPIDL, JavaScript, and TypeScript.",
          "Removed obsolete nsIObserver inheritance, component registration, and an unused configuration preference.",
          "Consolidated test functionality into a dedicated XPCOM interface.",
          "Addressed automated and human code review feedback, reused canonical shutdown phase names, and introduced regression coverage for invalid phase names.",
          "Passed all 68 automated regression checks, compiled Firefox with zero compiler warnings, and passed all formatting and linting checks.",
          "Approved by Jens Stutte and the crash reporting reviewers, and landed in Firefox's autoland repository on December 8, 2026."
        ],
        links: [
          { label: "Bugzilla #2068471", url: LINKS.firefoxBug2068471 },
          { label: "Phabricator D349806", url: LINKS.firefoxPhabD349806 },
          { label: "Landed Commit", url: LINKS.firefoxBug2068471LandedCommit },
        ]
      }
    ]
  },
  {
    project: "web3dart",
    roleTag: "Dart Contributor",
    repoLabel: "xclud/web3dart",
    repoUrl: LINKS.web3dartRepo,
    contributions: [
      {
        id: "PR #170",
        scope: "Documentation",
        title: "docs: clarify EthereumAddress import from wallet package",
        status: "Merged",
        statusTone: "accepted",
        summary:
          "Improved the documentation and transaction example for web3dart, a Dart library for interacting with Ethereum.",
        details:
          "While integrating web3dart in a Flutter project, Web3Client.getBalance() expects EthereumAddress, which is not exported by web3dart.dart alone. Updated the README to document adding and importing the wallet package and corrected the transaction code example.",
        links: [{ label: "GitHub PR #170", url: LINKS.web3dartPr }]
      }
    ]
  }
];

export interface SkillItem {
  name: string;
  icon?: string;
  fallbackBadge?: string;
}

export interface SkillCategory {
  code: string;
  title: string;
  note: string;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    code: "SYS",
    title: "Systems & Lower-Level",
    note: "Memory, concurrency, and native builds",
    items: [
      { name: "C++", icon: "cpp" },
      { name: "C", icon: "c" },
      { name: "Nim", icon: "nim" },
      { name: "CMake", icon: "cmake" }
    ]
  },
  {
    code: "MOB",
    title: "Mobile Development",
    note: "Cross-platform production apps",
    items: [
      { name: "Flutter", icon: "flutter" },
      { name: "Dart", icon: "dart" }
    ]
  },
  {
    code: "WEB",
    title: "Web, Backend & Infrastructure",
    note: "Interfaces, APIs, databases, and shipping",
    items: [
      { name: "TypeScript", icon: "ts" },
      { name: "JavaScript", icon: "js" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Docker", icon: "docker" },
      { name: "AWS", icon: "aws" },
      { name: "Supabase", icon: "supabase" },
      { name: "Firebase", icon: "firebase" },
      { name: "PostgreSQL", icon: "postgres" }
    ]
  },
  {
    code: "EVM",
    title: "Blockchain & Web3",
    note: "Smart contracts and local testnets",
    items: [
      { name: "Solidity", icon: "solidity" },
      { name: "Foundry", fallbackBadge: "FORGE" }
    ]
  },
  {
    code: "VCS",
    title: "Version Control",
    note: "Daily workflow and collaboration",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" }
    ]
  }
];

export const MOBIFI_SCREENS = [
  {
    src: "/images/mobifi-01.jpg",
    code: "SCR-01",
    caption: "Amsterdam parking discovery map with partner spots, live rates, and cashback indicator"
  },
  {
    src: "/images/mobifi-02.jpg",
    code: "SCR-02",
    caption: "Account settings, vehicle profile, connected crypto wallet, and EUR balance"
  },
  {
    src: "/images/mobifi-03.jpg",
    code: "SCR-03",
    caption: "Payment method selection and automatic iDEAL top-up configuration"
  }
] as const;
