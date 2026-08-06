/**
 * Single source of truth for the AEG tokenomics copy and data.
 *
 * Shared by the home teaser (`TokenomicsTeaser`) and the full `/tokenomics`
 * page so copy stays DRY and auditable. All copy is utility-only and grounded
 * in the "proposed token design" framing — nothing here is a live product, and
 * no statement implies profit, investment, returns, appreciation or gains.
 */

import type { ComponentType, SVGProps } from "react";
import {
  CoinIcon,
  CoinsIcon,
  BoltIcon,
  GlobeIcon,
  UserIcon,
  CpuIcon,
  StoreIcon,
  CodeIcon,
  ScaleIcon,
  LockIcon,
  ChartIcon,
  GaugeIcon,
  FlameIcon,
  VaultIcon,
  TrendUpIcon,
  ClockIcon,
} from "@/components/ui/icons";

export type IconType = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

/** Headline + subtitle shown above every tokenomics surface. */
export const TOKENOMICS_INTRO = {
  eyebrow: "Proposed token design",
  headline: "Powering the Aegis Ecosystem",
  subtitleParagraphs: [
    "AEG is the native utility token that powers every premium service across the Aegis platform.",
    "It is designed to provide utility, reduce trading costs and align long-term platform growth with its community.",
  ],
} as const;

/* ------------------------------------------------------------------ Supply */

export type SupplyMetric = {
  icon: IconType;
  title: string;
  value: string;
  description: string;
};

export const SUPPLY_METRICS: SupplyMetric[] = [
  {
    icon: CoinIcon,
    title: "Total Supply",
    value: "1,000,000,000 AEG",
    description: "Fixed supply with no inflation.",
  },
  {
    icon: BoltIcon,
    title: "Utility",
    value: "Platform Fuel",
    description: "Used across trading, AI and premium services.",
  },
  {
    icon: GlobeIcon,
    title: "Network",
    value: "Multi-Chain",
    description: "Designed to support multiple blockchain ecosystems.",
  },
  {
    icon: UserIcon,
    title: "Distribution",
    value: "Community First",
    description: "Long-term aligned token distribution.",
  },
];

/* ------------------------------------------------------------ Distribution */

export type Allocation = {
  label: string;
  percent: number;
  description: string;
};

/** Percentages sum to 100. Descriptions are utility-only. */
export const ALLOCATIONS: Allocation[] = [
  {
    label: "Community & Rewards",
    percent: 30,
    description: "Incentives, rewards and ecosystem programs for active users.",
  },
  {
    label: "Treasury",
    percent: 20,
    description: "Reserved for long-term platform operations and stability.",
  },
  {
    label: "Founders",
    percent: 15,
    description: "Team allocation released gradually through long-term vesting.",
  },
  {
    label: "Liquidity",
    percent: 10,
    description: "Provisioned to support healthy trading liquidity across venues.",
  },
  {
    label: "Development",
    percent: 10,
    description: "Funds ongoing engineering, research and infrastructure.",
  },
  {
    label: "Partners",
    percent: 10,
    description: "Allocated to integrations and strategic ecosystem partners.",
  },
  {
    label: "Marketing",
    percent: 5,
    description: "Supports awareness, education and community growth.",
  },
];

/* -------------------------------------------------------------- Utilities */

export type Utility = {
  icon: IconType;
  title: string;
  body?: string;
  points?: string[];
  status?: string;
};

export const UTILITIES: Utility[] = [
  {
    icon: CoinsIcon,
    title: "Trading Fees",
    body: "Use AEG to pay execution fees across the platform.",
  },
  {
    icon: LockIcon,
    title: "Staking",
    points: [
      "Reduce trading fees.",
      "Unlock premium features.",
      "Increase platform limits.",
    ],
  },
  {
    icon: CpuIcon,
    title: "AI Engine",
    body: "Consume AEG when running advanced AI analysis and quantitative research.",
  },
  {
    icon: StoreIcon,
    title: "Marketplace",
    body: "Purchase professional trading strategies and premium indicators.",
  },
  {
    icon: CodeIcon,
    title: "Premium APIs",
    body: "Unlock institutional APIs and advanced integrations.",
  },
  {
    icon: ScaleIcon,
    title: "Governance",
    body: "Future decentralized governance for ecosystem evolution.",
    status: "Coming Later",
  },
];

/* -------------------------------------------------------------- Fee model */

export type FeeStep = {
  icon: IconType;
  label: string;
  emphasis?: boolean;
};

export const FEE_FLOW: FeeStep[] = [
  { icon: BoltIcon, label: "Trading Execution" },
  { icon: GaugeIcon, label: "Fee Calculation" },
  { icon: CoinIcon, label: "AEG Payment" },
  { icon: FlameIcon, label: "30% Burn", emphasis: true },
  { icon: VaultIcon, label: "70% Treasury", emphasis: true },
];

export type FeeExplainer = {
  icon: IconType;
  title: string;
  body: string;
};

export const FEE_EXPLAINERS: FeeExplainer[] = [
  {
    icon: FlameIcon,
    title: "Burn",
    body: "Reduces circulating supply over time.",
  },
  {
    icon: VaultIcon,
    title: "Treasury",
    body: "Supports platform development, infrastructure, liquidity, ecosystem growth and security.",
  },
];

/* ------------------------------------------------------------ Staking tiers */

export type StakingTier = {
  name: string;
  amount: string;
  benefits: string[];
  highlight?: boolean;
};

export const STAKING_TIERS: StakingTier[] = [
  { name: "Tier 1", amount: "1,000 AEG", benefits: ["5% Fee Discount"] },
  { name: "Tier 2", amount: "5,000 AEG", benefits: ["10% Fee Discount"] },
  { name: "Tier 3", amount: "20,000 AEG", benefits: ["20% Fee Discount"] },
  { name: "Tier 4", amount: "100,000 AEG", benefits: ["35% Fee Discount"] },
  {
    name: "VIP",
    amount: "500,000 AEG",
    benefits: [
      "Maximum fee reduction",
      "Priority support",
      "Beta access",
      "Premium analytics",
    ],
    highlight: true,
  },
];

/* -------------------------------------------------------------- Lifecycle */

export type LifecycleNode = {
  icon: IconType;
  label: string;
  emphasis?: boolean;
};

export const LIFECYCLE: LifecycleNode[] = [
  { icon: UserIcon, label: "User" },
  { icon: ChartIcon, label: "Trading" },
  { icon: GaugeIcon, label: "Fee Engine" },
  { icon: CoinIcon, label: "AEG" },
  { icon: FlameIcon, label: "30% Burn", emphasis: true },
  { icon: VaultIcon, label: "70% Treasury", emphasis: true },
  { icon: TrendUpIcon, label: "Platform Growth" },
];

/* --------------------------------------------------------- Sustainability */

export type SustainabilityItem = {
  icon: IconType;
  title: string;
  body: string;
};

export const SUSTAINABILITY: SustainabilityItem[] = [
  {
    icon: LockIcon,
    title: "Fixed Supply",
    body: "No inflation mechanism.",
  },
  {
    icon: ClockIcon,
    title: "Long-term Vesting",
    body: "Founder and team allocations unlock gradually.",
  },
  {
    icon: BoltIcon,
    title: "Utility Driven",
    body: "Demand comes from platform usage.",
  },
  {
    icon: TrendUpIcon,
    title: "Ecosystem Growth",
    body: "Platform adoption expands token utility.",
  },
];

/* -------------------------------------------------------------- Disclaimer */

export const DISCLAIMER =
  "AEG is designed as a utility token for accessing and enhancing services within the Aegis ecosystem. It is not presented as an investment product and no statements on this page should be interpreted as promises of financial returns.";
