import { TreeNode } from "@/lib/cart";
import { motion } from "framer-motion";

const riskColor = (label?: string) => {
  if (label === "Low") return "text-risk-low border-risk-low/30 bg-risk-low/10";
  if (label === "Medium") return "text-risk-medium border-risk-medium/30 bg-risk-medium/10";
  if (label === "High") return "text-risk-high border-risk-high/30 bg-risk-high/10";
  return "text-muted-foreground border-border bg-secondary";
};

const featureLabels: Record<string, string> = {
  creditScore: "Credit Score",
  debtRatio: "Debt Ratio",
  income: "Income",
  age: "Age",
  employmentYears: "Emp. Years",
  loanAmount: "Loan Amt",
};

function NodeCard({ node, depth }: { node: TreeNode; depth: number }) {
  const isLeaf = !!node.label;
  const colorClass = isLeaf ? riskColor(node.label) : "text-foreground border-border bg-card";

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: depth * 0.15 }}
      className="flex flex-col items-center"
    >
      <div className={`rounded-lg border px-3 py-2 text-center font-mono text-xs ${colorClass} min-w-[120px]`}>
        {isLeaf ? (
          <>
            <div className="font-bold text-sm">{node.label} Risk</div>
            <div className="opacity-70">n={node.samples}</div>
          </>
        ) : (
          <>
            <div className="font-semibold">{featureLabels[node.feature!] || node.feature}</div>
            <div className="opacity-70">
              ≤ {node.threshold! < 1 ? node.threshold!.toFixed(2) : Math.round(node.threshold!).toLocaleString()}
            </div>
            <div className="opacity-50 text-[10px]">gini={node.gini?.toFixed(3)}</div>
          </>
        )}
      </div>

      {!isLeaf && (
        <div className="flex gap-2 mt-2">
          <div className="flex flex-col items-center">
            <div className="text-[10px] text-primary font-mono mb-1">Yes</div>
            <div className="w-px h-3 bg-border" />
            {node.left && <NodeCard node={node.left} depth={depth + 1} />}
          </div>
          <div className="flex flex-col items-center">
            <div className="text-[10px] text-destructive font-mono mb-1">No</div>
            <div className="w-px h-3 bg-border" />
            {node.right && <NodeCard node={node.right} depth={depth + 1} />}
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function DecisionTree({ tree }: { tree: TreeNode }) {
  return (
    <div className="overflow-x-auto py-4">
      <div className="flex justify-center min-w-[600px]">
        <NodeCard node={tree} depth={0} />
      </div>
    </div>
  );
}
