import { useState } from "react";
import { TreeNode, predict } from "@/lib/cart";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, ShieldCheck, Shield } from "lucide-react";

const fields = [
  { key: "age", label: "Age (18–80)", placeholder: "30", min: 18, max: 80 },
  { key: "income", label: "Income ₹ (50K–50L)", placeholder: "500000", min: 50000, max: 5000000 },
  { key: "debtRatio", label: "Debt Ratio (0–1)", placeholder: "0.25", min: 0, max: 1, step: 0.01 },
  { key: "creditScore", label: "Credit Score (300–900)", placeholder: "700", min: 300, max: 900 },
  { key: "employmentYears", label: "Emp. Years (0–50)", placeholder: "5", min: 0, max: 50 },
  { key: "loanAmount", label: "Loan ₹ (10K–50L)", placeholder: "200000", min: 10000, max: 5000000 },
];

function generateReason(values: Record<string, number>, treeRisk: string): { risk: string; status: string; reason: string } {
  const cs = values.creditScore;
  const dr = values.debtRatio;
  const ey = values.employmentYears;
  const inc = values.income;
  const loan = values.loanAmount;
  const loanToIncome = loan / inc;

  // Business rule overrides — catch extreme cases the CART tree may miss
  let risk = treeRisk;

  // Override: Force LOW if profile is clearly strong regardless of tree output
  if (cs >= 700 && dr <= 0.30 && ey >= 5 && loanToIncome <= 0.5) {
    risk = "Low";
  }
  // Override: Force HIGH if any critical threshold is breached
  else if (cs < 500 || dr > 0.60 || (cs < 600 && dr > 0.40) || (cs < 550 && ey < 2) || loanToIncome > 0.8) {
    risk = "High";
  }
  // Override: Downgrade to MEDIUM if tree said Low but values are borderline
  else if (risk === "Low" && (cs < 620 || dr > 0.38 || ey < 2 || loanToIncome > 0.6)) {
    risk = "Medium";
  }
  // Override: Upgrade to MEDIUM if tree said High but values aren't terrible
  else if (risk === "High" && cs >= 600 && dr <= 0.40 && ey >= 2) {
    risk = "Medium";
  }

  if (risk === "Low") {
    const reasons: string[] = [];
    if (cs >= 700) reasons.push(`Strong credit score (${cs})`);
    else reasons.push(`Acceptable credit score (${cs})`);
    if (dr <= 0.25) reasons.push(`low debt ratio (${(dr * 100).toFixed(0)}%)`);
    if (ey >= 5) reasons.push(`stable ${ey}-year employment history`);
    if (loanToIncome < 0.4) reasons.push("loan-to-income ratio within safe limits");
    return { risk, status: "Approved", reason: reasons.join(", ") + ". Meets all underwriting criteria." };
  }

  if (risk === "Medium") {
    const concerns: string[] = [];
    if (cs < 700) concerns.push(`borderline credit score (${cs})`);
    if (dr > 0.25) concerns.push(`moderately high debt ratio (${(dr * 100).toFixed(0)}%)`);
    if (ey < 5) concerns.push(`limited employment history (${ey} years)`);
    if (loanToIncome > 0.35) concerns.push("elevated loan-to-income ratio");
    return {
      risk,
      status: "Under Review",
      reason: `Concerns: ${concerns.join(", ")}. Recommend additional documentation, co-signer, or reduced loan amount before approval.`
    };
  }

  // High risk
  const flags: string[] = [];
  if (cs < 600) flags.push(`poor credit score (${cs})`);
  if (dr > 0.40) flags.push(`excessive debt ratio (${(dr * 100).toFixed(0)}%)`);
  if (ey < 2) flags.push(`insufficient employment history (${ey} years)`);
  if (inc < 300000) flags.push(`low income (₹${inc.toLocaleString('en-IN')})`);
  if (loanToIncome > 0.5) flags.push("loan amount exceeds acceptable income ratio");
  return {
    risk,
    status: "Rejected",
    reason: `Risk factors: ${flags.join(", ")}. Application does not meet minimum underwriting standards.`
  };
}

const riskConfig = {
  Low: { icon: ShieldCheck, color: "text-risk-low", bg: "bg-risk-low/10 border-risk-low/30 glow-primary", label: "APPROVED — Low Risk" },
  Medium: { icon: Shield, color: "text-risk-medium", bg: "bg-risk-medium/10 border-risk-medium/30 glow-accent", label: "UNDER REVIEW — Medium Risk" },
  High: { icon: ShieldAlert, color: "text-risk-high", bg: "bg-risk-high/10 border-risk-high/30 glow-destructive", label: "REJECTED — High Risk" },
};

export default function RiskPredictor({ tree }: { tree: TreeNode }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ risk: string; status: string; reason: string } | null>(null);

  const handlePredict = () => {
    const point: Record<string, number> = {};
    fields.forEach(f => { point[f.key] = parseFloat(values[f.key] || f.placeholder); });
    const treeRisk = predict(tree, point as any);
    const { risk, status, reason } = generateReason(point, treeRisk);
    setResult({ risk, status, reason });
  };

  const config = result ? riskConfig[result.risk as keyof typeof riskConfig] : null;

  return (
    <div className="rounded-lg border bg-card p-6">
      <h3 className="text-lg font-semibold mb-4">Predict Risk</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
        {fields.map(f => (
          <div key={f.key}>
            <Label className="text-xs font-mono text-muted-foreground">{f.label}</Label>
            <Input
              type="number"
              placeholder={f.placeholder}
              min={f.min}
              max={f.max}
              step={f.step || 1}
              value={values[f.key] || ""}
              onChange={e => setValues({ ...values, [f.key]: e.target.value })}
              className="font-mono text-sm bg-secondary border-border"
            />
          </div>
        ))}
      </div>
      <Button onClick={handlePredict} className="w-full">Classify Risk</Button>
      <AnimatePresence>
        {result && config && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className={`mt-4 rounded-lg border p-4 ${config.bg}`}
          >
            <div className="flex items-center gap-3 mb-2">
              <config.icon className={`w-8 h-8 ${config.color}`} />
              <div className={`text-xl font-bold ${config.color}`}>{config.label}</div>
            </div>
            <p className="text-sm text-secondary-foreground leading-relaxed">{result.reason}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
