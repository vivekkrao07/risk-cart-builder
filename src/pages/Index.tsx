import { useMemo } from "react";
import { motion } from "framer-motion";
import { TreesIcon, Database, BrainCircuit, BarChart3 } from "lucide-react";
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

  const stats = [
    { label: "Samples", value: dataset.length, icon: Database },
    { label: "Accuracy", value: `${(accuracy * 100).toFixed(1)}%`, icon: BrainCircuit },
    { label: "Features", value: 6, icon: BarChart3 },
    { label: "Classes", value: 3, icon: TreesIcon },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container flex items-center gap-3 py-4">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <TreesIcon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">CART Risk Factor Analysis</h1>
            <p className="text-xs text-muted-foreground font-mono">Classification & Regression Tree • Credit Risk Dataset</p>
          </div>
        </div>
      </header>

      <main className="container py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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

        {/* Main Content */}
        <Tabs defaultValue="tree" className="space-y-4">
          <TabsList className="bg-secondary">
            <TabsTrigger value="tree">Decision Tree</TabsTrigger>
            <TabsTrigger value="data">Dataset</TabsTrigger>
            <TabsTrigger value="predict">Predict</TabsTrigger>
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="tree">
            <div className="rounded-lg border bg-card p-6">
              <h2 className="text-lg font-semibold mb-2">CART Decision Tree</h2>
              <p className="text-sm text-muted-foreground mb-4">Binary splits using Gini impurity to classify credit risk levels.</p>
              <DecisionTree tree={tree} />
            </div>
          </TabsContent>

          <TabsContent value="data">
            <DataTable data={dataset} />
          </TabsContent>

          <TabsContent value="predict">
            <RiskPredictor tree={tree} />
          </TabsContent>

          <TabsContent value="analysis">
            <FeatureChart importance={importance} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
