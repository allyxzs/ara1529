// Power-of-attorney guide: type explainer + draft risk score from powers/duration/safeguards.
const POWER_WEIGHTS: any = {banking: 25, property: 25, health: 20, legal: 15, business: 15};
const TYPE_MULT: any = {specific: 0.7, general: 1.3, banking: 1.0, property: 1.1, health: 1.1};
const SAFEGUARDS = ["notarized", "witnesses", "revocationClause", "reportingDuty", "spendingLimit", "expiryDateSet"];
const EXPLAINER: any = {
  specific: "Limited to one named act or transaction; narrowest and usually safest.",
  general: "Broad authority over many matters; highest risk, use only with strong safeguards.",
  banking: "Operate bank accounts, pay bills and move money within stated limits.",
  property: "Buy, sell, rent or manage real estate on the grantor behalf.",
  health: "Health-care decisions when the grantor cannot decide; rules vary widely.",
};
export function compute(input: any): any {
  const type = String(input?.type || "specific");
  if (!(type in TYPE_MULT)) throw new Error("type must be one of " + Object.keys(TYPE_MULT).join(", "));
  const durationDays = Number(input?.durationDays ?? 0);
  if (!Number.isFinite(durationDays) || durationDays < 0) throw new Error("durationDays must be >= 0");
  const powers = Object.keys(POWER_WEIGHTS).filter((k) => Boolean(input?.[k]));
  const powerScore = powers.reduce((s, k) => s + POWER_WEIGHTS[k], 0);
  const durationFactor = durationDays > 730 ? 1.3 : durationDays > 365 ? 1.2 : durationDays > 180 ? 1.1 : durationDays === 0 ? 1.25 : 1.0;
  const present = SAFEGUARDS.filter((k) => Boolean(input?.[k]));
  const missing = SAFEGUARDS.filter((k) => !input?.[k]);
  const raw = powerScore * TYPE_MULT[type] * durationFactor - present.length * 7;
  const riskScore = Math.max(0, Math.min(100, Math.round(raw)));
  const level = riskScore >= 70 ? "very high" : riskScore >= 45 ? "high" : riskScore >= 25 ? "moderate" : "low";
  const recommendations = missing.map((k) => "Add safeguard: " + k);
  if (durationDays === 0) recommendations.push("Set an expiry date instead of an open-ended duration.");
  if (type === "general") recommendations.push("Consider a specific power instead of a general one.");
  if (!powers.length) recommendations.push("No powers selected: the document would do nothing.");
  return {
    input, type, typeExplainer: EXPLAINER[type], durationDays, powers, powerScore,
    safeguardsPresent: present, safeguardsMissing: missing, riskScore, riskLevel: level,
    recommendations,
    bars: [...Object.keys(POWER_WEIGHTS).map((k) => ({label: k, value: input?.[k] ? POWER_WEIGHTS[k] : 0})),
           {label: "risk", value: riskScore}],
    notes: ["General information only, not legal advice; have a lawyer or notary review before signing."],
  };
}
