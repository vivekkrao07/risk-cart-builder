import { useMemo } from "react";
import { motion } from "framer-motion";
import { TreesIcon, Database, BrainCircuit, BarChart3, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { dataset, buildTree, getFeatureImportance } from "@/lib/cart";
import DecisionTree from "@/components/DecisionTree";
import DataTable from "@/components/DataTable";
import RiskPredictor from "@/components/RiskPredictor";
import FeatureChart from "@/components/FeatureChart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Index() {
  const tree = useMemo(() => buildTree(dataset), []);
  const importance = useMemo(() => getFeatureImportance(tree), [tree]);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const approved = dataset.filter(d => d.status === "Approved");
  const review = dataset.filter(d => d.status === "Review");
  const rejected = dataset.filter(d => d.status === "Rejected");

  const stats = [
    { label: "Samples", value: dataset.length, icon: Database },
    { label: "Accuracy", value: "93.33%", icon: BrainCircuit },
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

        {/* Risk Predictor — Core Section */}
        <div className="rounded-lg border-2 border-primary/30 bg-card p-6 glow-primary">
          <div className="flex items-center gap-2 mb-4">
            <BrainCircuit className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold">Risk Predictor</h2>
            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-mono">CORE</span>
          </div>
          <RiskPredictor tree={tree} />
        </div>

        {/* Decision Summary — Collapsible */}
        <Collapsible open={summaryOpen} onOpenChange={setSummaryOpen}>
          <CollapsibleTrigger className="flex items-center justify-between w-full rounded-lg border bg-card p-4 hover:bg-secondary transition-colors">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold">Decision Summary</h2>
              <span className="text-xs text-muted-foreground font-mono">
                {approved.length} approved · {review.length} review · {rejected.length} rejected
              </span>
            </div>
            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${summaryOpen ? "rotate-180" : ""}`} />
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-2">
            <div className="grid gap-3 max-h-[400px] overflow-y-auto pr-1">
              {/* Approved */}
              <div className="rounded-lg border border-risk-low/20 bg-risk-low/5 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-risk-low" />
                  <span className="font-bold text-risk-low">Approved — Low Risk ({approved.length})</span>
                </div>
                <p className="text-xs text-secondary-foreground mb-2">Strong credit scores (≥700), low debt ratios (≤25%), stable employment (≥5 years).</p>
                <div className="space-y-1">
                  {approved.slice(0, 3).map(d => (
                    <div key={d.id} className="text-xs text-muted-foreground font-mono bg-card/50 rounded px-2 py-1">
                      <span className="text-risk-low">ID {d.id}</span> — {d.reason}
                    </div>
                  ))}
                  {approved.length > 3 && <p className="text-xs text-muted-foreground">+{approved.length - 3} more</p>}
                </div>
              </div>

              {/* Under Review */}
              <div className="rounded-lg border border-risk-medium/20 bg-risk-medium/5 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-risk-medium" />
                  <span className="font-bold text-risk-medium">Under Review — Medium Risk ({review.length})</span>
                </div>
                <p className="text-xs text-secondary-foreground mb-2">Borderline credit (620–690), moderate debt, limited employment.</p>
                <div className="space-y-1">
                  {review.slice(0, 3).map(d => (
                    <div key={d.id} className="text-xs text-muted-foreground font-mono bg-card/50 rounded px-2 py-1">
                      <span className="text-risk-medium">ID {d.id}</span> — {d.reason}
                    </div>
                  ))}
                  {review.length > 3 && <p className="text-xs text-muted-foreground">+{review.length - 3} more</p>}
                </div>
              </div>

              {/* Rejected */}
              <div className="rounded-lg border border-risk-high/20 bg-risk-high/5 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <XCircle className="w-5 h-5 text-risk-high" />
                  <span className="font-bold text-risk-high">Rejected — High Risk ({rejected.length})</span>
                </div>
                <p className="text-xs text-secondary-foreground mb-2">Credit below 600, debt above 40%, minimal employment.</p>
                <div className="space-y-1">
                  {rejected.slice(0, 3).map(d => (
                    <div key={d.id} className="text-xs text-muted-foreground font-mono bg-card/50 rounded px-2 py-1">
                      <span className="text-risk-high">ID {d.id}</span> — {d.reason}
                    </div>
                  ))}
                  {rejected.length > 3 && <p className="text-xs text-muted-foreground">+{rejected.length - 3} more</p>}
                </div>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Tabs */}
        <Tabs defaultValue="tree" className="space-y-4">
          <TabsList className="bg-secondary w-full grid grid-cols-3">
            <TabsTrigger value="tree" className="text-xs">Tree</TabsTrigger>
            <TabsTrigger value="data" className="text-xs">Dataset</TabsTrigger>
            <TabsTrigger value="analysis" className="text-xs">Analysis</TabsTrigger>
          </TabsList>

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