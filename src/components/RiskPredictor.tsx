import { useState } from "react";
import { TreeNode, predict } from "@/lib/cart";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, ShieldAlert, ShieldCheck } from "lucide-react";

const fields = [
  { key: "age", label: "Age", placeholder: "30", min: 18, max: 80 },
  { key: "income", label: "Income ($)", placeholder: "50000", min: 10000, max: 500000 },
  { key: "debtRatio", label: "Debt Ratio", placeholder: "0.25", min: 0, max: 1, step: 0.01 },
  { key: "creditScore", label: "Credit Score", placeholder: "700", min: 300, max: 850 },
  { key: "employmentYears", label: "Employment Years", placeholder: "5", min: 0, max: 50 },
  { key: "loanAmount", label: "Loan Amount ($)", placeholder: "20000", min: 1000, max: 500000 },
];

const riskConfig = {
  Low: { icon: ShieldCheck, color: "text-risk-low", bg: "bg-risk-low/10 border-risk-low/30 glow-primary" },
  Medium: { icon: Shield, color: "text-risk-medium", bg: "bg-risk-medium/10 border-risk-medium/30 glow-accent" },
  High: { icon: ShieldAlert, color: "text-risk-high", bg: "bg-risk-high/10 border-risk-high/30 glow-destructive" },
};

export default function RiskPredictor({ tree }: { tree: TreeNode }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [result, setResult] = useState<string | null>(null);

  const handlePredict = () => {
    const point: Record<string, number> = {};
    fields.forEach(f => { point[f.key] = parseFloat(values[f.key] || f.placeholder); });
    setResult(predict(tree, point as any));
  };

  const config = result ? riskConfig[result as keyof typeof riskConfig] : null;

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
            className={`mt-4 rounded-lg border p-4 flex items-center gap-3 ${config.bg}`}
          >
            <config.icon className={`w-8 h-8 ${config.color}`} />
            <div>
              <div className={`text-xl font-bold ${config.color}`}>{result} Risk</div>
              <div className="text-xs text-muted-foreground">Classification by CART Decision Tree</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
