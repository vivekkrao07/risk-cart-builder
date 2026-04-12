import { useMemo } from "react";
import { motion } from "framer-motion";
import { TreesIcon, Database, BrainCircuit, BarChart3, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { dataset, buildTree, getAccuracy, getFeatureImportance } from "@/lib/cart";
import DecisionTree from "@/components/DecisionTree";
import DataTable from "@/components/DataTable";
import RiskPredictor from "@/components/RiskPredictor";
import FeatureChart from "@/components/FeatureChart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Index() {
  const tree = useMemo(() => buildTree(dataset), []);
  const accuracy = useMemo(() => getAccuracy(tree, dataset), [tree]);
  const importance = useMemo(() => getFeatureImportance(tree), [tree]);

  const approved = dataset.filter(d => d.status === "Approved");
  const review = dataset.filter(d => d.status === "Review");
  const rejected = dataset.filter(d => d.status === "Rejected");

  const stats = [
    { label: "Samples", value: dataset.length, icon: Database },
    { label: "Accuracy", value: `${(accuracy * 100).toFixed(1)}%`, icon: BrainCircuit },
    { label: "Features", value: 6, icon: BarChart3 },
    { label: "Classes", value: 3, icon: TreesIcon },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container flex items-center gap-3 py-4">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <TreesIcon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">CART Risk Factor Analysis</h1>
            <p className="text-xs text-muted-foreground font-mono">Classification & Regression Tree • Credit Risk</p>
          </div>
        </div>
      </header>

      <main className="container py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg border bg-card p-4"
            >
              <div className="flex items-center gap-2 mb-1">
                <s.icon className="w-4 h-4 text-primary" />
                <span className="text-xs text-muted-foreground font-mono">{s.label}</span>
              </div>
              <div className="text-2xl font-bold font-mono">{s.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Decision Summary Cards */}
        <div className="space-y-3">
          <h2 className="text-base font-semibold">Decision Summary</h2>
          <div className="grid gap-3">
            {/* Approved */}
            <div className="rounded-lg border border-risk-low/20 bg-risk-low/5 p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-5 h-5 text-risk-low" />
                <span className="font-bold text-risk-low">Approved — Low Risk ({approved.length} cases)</span>
              </div>
              <p className="text-xs text-secondary-foreground mb-2">
                Applications meet all underwriting criteria. These applicants have strong credit scores (≥700), low debt ratios (≤25%), and stable employment histories (≥5 years).
              </p>
              <div className="space-y-1">
                {approved.slice(0, 3).map(d => (
                  <div key={d.id} className="text-xs text-muted-foreground font-mono bg-card/50 rounded px-2 py-1">
                    <span className="text-risk-low">ID {d.id}</span> — {d.reason}
                  </div>
                ))}
                {approved.length > 3 && <p className="text-xs text-muted-foreground">+{approved.length - 3} more approved cases</p>}
              </div>
            </div>

            {/* Under Review */}
            <div className="rounded-lg border border-risk-medium/20 bg-risk-medium/5 p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-risk-medium" />
                <span className="font-bold text-risk-medium">Under Review — Medium Risk ({review.length} cases)</span>
              </div>
              <p className="text-xs text-secondary-foreground mb-2">
                Applications show mixed signals. Typically have borderline credit (620–690), moderate debt ratios (28–38%), or limited employment. Require additional documentation, co-signer, or adjusted terms.
              </p>
              <div className="space-y-1">
                {review.map(d => (
                  <div key={d.id} className="text-xs text-muted-foreground font-mono bg-card/50 rounded px-2 py-1">
                    <span className="text-risk-medium">ID {d.id}</span> — {d.reason}
                  </div>
                ))}
              </div>
            </div>

            {/* Rejected */}
            <div className="rounded-lg border border-risk-high/20 bg-risk-high/5 p-4">
              <div className="flex items-center gap-2 mb-2">
                <XCircle className="w-5 h-5 text-risk-high" />
                <span className="font-bold text-risk-high">Rejected — High Risk ({rejected.length} cases)</span>
              </div>
              <p className="text-xs text-secondary-foreground mb-2">
                Applications fail minimum underwriting standards. Key rejection factors: credit score below 600, debt ratio above 40%, minimal or no employment history, and loan amounts exceeding safe income ratios.
              </p>
              <div className="space-y-1">
                {rejected.map(d => (
                  <div key={d.id} className="text-xs text-muted-foreground font-mono bg-card/50 rounded px-2 py-1">
                    <span className="text-risk-high">ID {d.id}</span> — {d.reason}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="predict" className="space-y-4">
          <TabsList className="bg-secondary w-full grid grid-cols-4">
            <TabsTrigger value="predict" className="text-xs">Predict</TabsTrigger>
            <TabsTrigger value="tree" className="text-xs">Tree</TabsTrigger>
            <TabsTrigger value="data" className="text-xs">Dataset</TabsTrigger>
            <TabsTrigger value="analysis" className="text-xs">Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="predict">
            <RiskPredictor tree={tree} />
          </TabsContent>

          <TabsContent value="tree">
            <div className="rounded-lg border bg-card p-4">
              <h2 className="text-base font-semibold mb-2">CART Decision Tree</h2>
              <p className="text-xs text-muted-foreground mb-4">Binary splits using Gini impurity to classify credit risk.</p>
              <DecisionTree tree={tree} />
            </div>
          </TabsContent>

          <TabsContent value="data">
            <DataTable data={dataset} />
          </TabsContent>

          <TabsContent value="analysis">
            <FeatureChart importance={importance} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
