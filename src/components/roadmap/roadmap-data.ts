import type { Status } from "@/components/ui/StatusPill";

export type PhaseStatus = "shipped" | "in-progress" | "next" | "planned";

export type Phase = {
  id: string;
  phase: string;
  name: string;
  status: PhaseStatus;
  items: string[];
  /** 3D position of the marker along the golden path. */
  position: [number, number, number];
};

export const PHASES: Phase[] = [
  {
    id: "foundation",
    phase: "Phase 1",
    name: "Foundation",
    status: "shipped",
    items: [
      "Wallet-first auth (SIWE, passkeys)",
      "Binance spot market data & execution",
      "5 built-in strategies",
      "Backtesting & optimization",
      "Deterministic risk engine",
      "PAPER & TESTNET modes",
    ],
    position: [-7, -1.5, 1],
  },
  {
    id: "expansion",
    phase: "Phase 2",
    name: "Expansion",
    status: "in-progress",
    items: [
      "Opt-in automation & subscriptions",
      "Fiat on-ramp (PIX, SEPA, Card)",
      "DEX swaps — you sign every transaction",
      "Double-entry ledger",
    ],
    position: [-3.5, -0.3, 0],
  },
  {
    id: "multi-venue",
    phase: "Phase 3",
    name: "Multi-venue",
    status: "next",
    items: [
      "Bybit & OKX",
      "DEX aggregation (LiFi / 0x)",
      "More EVM networks",
      "Smart-contract wallets (ERC-1271)",
    ],
    position: [0, 0.7, -1],
  },
  {
    id: "intelligence",
    phase: "Phase 4",
    name: "Intelligence",
    status: "planned",
    items: [
      "ONNX inference on live signals",
      "Walk-forward & Monte Carlo",
      "News clustering",
      "Adaptive risk sizing",
    ],
    position: [3.5, 1.8, -2.5],
  },
  {
    id: "beyond",
    phase: "Beyond",
    name: "The horizon",
    status: "planned",
    items: ["More venues & assets", "Community strategies", "Deeper analytics"],
    position: [7, 3, -4],
  },
];

export const STATUS_LABEL: Record<PhaseStatus, string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  next: "Next",
  planned: "Planned",
};

/** Map a roadmap status onto a StatusPill colour. */
export const STATUS_PILL: Record<PhaseStatus, Status> = {
  shipped: "live",
  "in-progress": "beta",
  next: "dev",
  planned: "soon",
};
