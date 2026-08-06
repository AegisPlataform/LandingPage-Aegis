import { DISCLAIMER } from "./tokenomics-data";

/** Utility-only disclaimer shown at the bottom of the tokenomics page. */
export function TokenDisclaimer() {
  return (
    <div className="token-disclaimer">
      <span className="token-disclaimer__label">Disclaimer</span>
      <p>{DISCLAIMER}</p>
    </div>
  );
}
