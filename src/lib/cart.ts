// CART Algorithm Implementation for Risk Factoring

export interface DataPoint {
  id: number;
  age: number;
  income: number;
  debtRatio: number;
  creditScore: number;
  employmentYears: number;
  loanAmount: number;
  risk: "Low" | "Medium" | "High";
  status: "Approved" | "Review" | "Rejected";
  reason: string;
}

export interface TreeNode {
  feature?: string;
  threshold?: number;
  label?: string;
  gini?: number;
  samples: number;
  left?: TreeNode;
  right?: TreeNode;
  distribution: Record<string, number>;
}

// Sample credit risk dataset
export const dataset: DataPoint[] = [
  { id: 1, age: 25, income: 30000, debtRatio: 0.45, creditScore: 580, employmentYears: 1, loanAmount: 15000, risk: "High", status: "Rejected", reason: "Low credit score (580), high debt ratio (45%), minimal employment history" },
  { id: 2, age: 35, income: 65000, debtRatio: 0.20, creditScore: 720, employmentYears: 8, loanAmount: 20000, risk: "Low", status: "Approved", reason: "Strong credit score (720), low debt ratio (20%), stable 8-year employment" },
  { id: 3, age: 42, income: 80000, debtRatio: 0.15, creditScore: 780, employmentYears: 15, loanAmount: 25000, risk: "Low", status: "Approved", reason: "Excellent credit (780), very low debt ratio (15%), long employment tenure" },
  { id: 4, age: 28, income: 40000, debtRatio: 0.38, creditScore: 620, employmentYears: 3, loanAmount: 18000, risk: "Medium", status: "Review", reason: "Borderline credit score (620), moderately high debt ratio (38%), short employment history — needs manual review" },
  { id: 5, age: 55, income: 95000, debtRatio: 0.10, creditScore: 800, employmentYears: 25, loanAmount: 30000, risk: "Low", status: "Approved", reason: "Top-tier credit (800), minimal debt (10%), 25 years of stable employment" },
  { id: 6, age: 23, income: 25000, debtRatio: 0.55, creditScore: 540, employmentYears: 0, loanAmount: 12000, risk: "High", status: "Rejected", reason: "Very low credit score (540), excessive debt ratio (55%), zero employment history" },
  { id: 7, age: 31, income: 52000, debtRatio: 0.30, creditScore: 680, employmentYears: 5, loanAmount: 22000, risk: "Medium", status: "Review", reason: "Fair credit score (680), moderate debt ratio (30%), loan-to-income ratio slightly elevated — requires additional documentation" },
  { id: 8, age: 45, income: 72000, debtRatio: 0.18, creditScore: 740, employmentYears: 12, loanAmount: 28000, risk: "Low", status: "Approved", reason: "Strong credit (740), low debt ratio (18%), solid 12-year work history" },
  { id: 9, age: 29, income: 35000, debtRatio: 0.42, creditScore: 600, employmentYears: 2, loanAmount: 16000, risk: "High", status: "Rejected", reason: "Below-average credit (600), high debt ratio (42%), insufficient employment tenure for loan amount" },
  { id: 10, age: 38, income: 58000, debtRatio: 0.25, creditScore: 700, employmentYears: 7, loanAmount: 19000, risk: "Low", status: "Approved", reason: "Good credit (700), healthy debt ratio (25%), steady 7-year employment" },
  { id: 11, age: 50, income: 88000, debtRatio: 0.12, creditScore: 760, employmentYears: 20, loanAmount: 35000, risk: "Low", status: "Approved", reason: "Excellent credit (760), very low leverage (12%), extensive employment history" },
  { id: 12, age: 26, income: 32000, debtRatio: 0.48, creditScore: 560, employmentYears: 1, loanAmount: 14000, risk: "High", status: "Rejected", reason: "Poor credit (560), near-50% debt ratio, only 1 year employment — high default probability" },
  { id: 13, age: 33, income: 55000, debtRatio: 0.28, creditScore: 690, employmentYears: 6, loanAmount: 21000, risk: "Medium", status: "Review", reason: "Adequate credit (690) but approaching risk threshold, moderate debt — recommend co-signer or collateral" },
  { id: 14, age: 40, income: 70000, debtRatio: 0.22, creditScore: 730, employmentYears: 10, loanAmount: 26000, risk: "Low", status: "Approved", reason: "Strong credit (730), manageable debt (22%), decade of stable employment" },
  { id: 15, age: 22, income: 22000, debtRatio: 0.60, creditScore: 520, employmentYears: 0, loanAmount: 10000, risk: "High", status: "Rejected", reason: "Very poor credit (520), extreme debt ratio (60%), no employment — does not meet minimum underwriting criteria" },
  { id: 16, age: 36, income: 62000, debtRatio: 0.23, creditScore: 710, employmentYears: 9, loanAmount: 23000, risk: "Low", status: "Approved", reason: "Good credit (710), low debt burden (23%), nearly a decade of employment" },
  { id: 17, age: 27, income: 38000, debtRatio: 0.35, creditScore: 640, employmentYears: 3, loanAmount: 17000, risk: "Medium", status: "Review", reason: "Below-average credit (640), elevated debt ratio (35%) — conditionally approved pending income verification" },
  { id: 18, age: 48, income: 85000, debtRatio: 0.14, creditScore: 770, employmentYears: 18, loanAmount: 32000, risk: "Low", status: "Approved", reason: "Excellent credit (770), minimal leverage (14%), long-term stable employment" },
  { id: 19, age: 30, income: 45000, debtRatio: 0.33, creditScore: 660, employmentYears: 4, loanAmount: 20000, risk: "Medium", status: "Review", reason: "Marginal credit (660), debt ratio above comfort zone (33%) — suggest lower loan amount or longer term" },
  { id: 20, age: 24, income: 28000, debtRatio: 0.50, creditScore: 550, employmentYears: 1, loanAmount: 13000, risk: "High", status: "Rejected", reason: "Poor credit (550), 50% debt ratio, low income relative to loan — unacceptable risk profile" },
  { id: 21, age: 52, income: 120000, debtRatio: 0.08, creditScore: 820, employmentYears: 28, loanAmount: 40000, risk: "Low", status: "Approved", reason: "Outstanding credit (820), very low debt (8%), 28 years of stable employment" },
  { id: 22, age: 44, income: 98000, debtRatio: 0.11, creditScore: 810, employmentYears: 16, loanAmount: 35000, risk: "Low", status: "Approved", reason: "Excellent credit (810), minimal leverage (11%), long employment tenure" },
  { id: 23, age: 60, income: 150000, debtRatio: 0.05, creditScore: 850, employmentYears: 35, loanAmount: 50000, risk: "Low", status: "Approved", reason: "Top-tier credit (850), negligible debt ratio (5%), 35 years of employment — ideal applicant" },
  { id: 24, age: 39, income: 85000, debtRatio: 0.16, creditScore: 830, employmentYears: 14, loanAmount: 30000, risk: "Low", status: "Approved", reason: "Outstanding credit (830), low debt (16%), solid 14-year work history" },
  { id: 25, age: 47, income: 110000, debtRatio: 0.09, creditScore: 840, employmentYears: 22, loanAmount: 45000, risk: "Low", status: "Approved", reason: "Excellent credit (840), very low leverage (9%), over two decades of employment" },
  { id: 26, age: 34, income: 72000, debtRatio: 0.19, creditScore: 815, employmentYears: 10, loanAmount: 28000, risk: "Low", status: "Approved", reason: "Strong credit (815), healthy debt ratio (19%), decade of stable employment" },
  { id: 27, age: 56, income: 130000, debtRatio: 0.07, creditScore: 860, employmentYears: 30, loanAmount: 55000, risk: "Low", status: "Approved", reason: "Exceptional credit (860), minimal debt (7%), 30 years employment — premium applicant" },
  { id: 28, age: 41, income: 90000, debtRatio: 0.13, creditScore: 805, employmentYears: 13, loanAmount: 32000, risk: "Low", status: "Approved", reason: "Excellent credit (805), low leverage (13%), strong employment history" },
  { id: 29, age: 32, income: 48000, debtRatio: 0.32, creditScore: 670, employmentYears: 4, loanAmount: 19000, risk: "Medium", status: "Review", reason: "Fair credit (670), moderate debt ratio (32%), limited tenure — needs income verification" },
  { id: 30, age: 21, income: 20000, debtRatio: 0.65, creditScore: 490, employmentYears: 0, loanAmount: 8000, risk: "High", status: "Rejected", reason: "Very poor credit (490), extreme debt (65%), no employment — high default risk" },
  { id: 31, age: 37, income: 75000, debtRatio: 0.17, creditScore: 825, employmentYears: 11, loanAmount: 27000, risk: "Low", status: "Approved", reason: "Outstanding credit (825), low debt (17%), 11 years stable employment" },
  { id: 32, age: 26, income: 34000, debtRatio: 0.44, creditScore: 570, employmentYears: 2, loanAmount: 15000, risk: "High", status: "Rejected", reason: "Low credit (570), high debt ratio (44%), short employment — fails underwriting criteria" },
  { id: 33, age: 49, income: 105000, debtRatio: 0.10, creditScore: 845, employmentYears: 24, loanAmount: 42000, risk: "Low", status: "Approved", reason: "Top-tier credit (845), minimal debt (10%), extensive 24-year career" },
  { id: 34, age: 29, income: 42000, debtRatio: 0.36, creditScore: 650, employmentYears: 3, loanAmount: 18000, risk: "Medium", status: "Review", reason: "Borderline credit (650), elevated debt (36%) — conditionally approved with collateral" },
  { id: 35, age: 58, income: 140000, debtRatio: 0.06, creditScore: 870, employmentYears: 32, loanAmount: 60000, risk: "Low", status: "Approved", reason: "Exceptional credit (870), negligible debt (6%), 32 years employment — premium profile" },
  { id: 36, age: 43, income: 92000, debtRatio: 0.14, creditScore: 835, employmentYears: 17, loanAmount: 38000, risk: "Low", status: "Approved", reason: "Outstanding credit (835), low leverage (14%), 17 years of stable employment" },
  { id: 37, age: 25, income: 30000, debtRatio: 0.52, creditScore: 510, employmentYears: 0, loanAmount: 11000, risk: "High", status: "Rejected", reason: "Poor credit (510), excessive debt (52%), no employment history — rejected" },
  { id: 38, age: 33, income: 60000, debtRatio: 0.26, creditScore: 695, employmentYears: 6, loanAmount: 22000, risk: "Medium", status: "Review", reason: "Fair credit (695), moderate debt (26%) — approaching approval threshold, needs documentation" },
  { id: 39, age: 46, income: 100000, debtRatio: 0.12, creditScore: 855, employmentYears: 20, loanAmount: 44000, risk: "Low", status: "Approved", reason: "Excellent credit (855), very low debt (12%), 20 years of stable employment" },
  { id: 40, age: 53, income: 125000, debtRatio: 0.07, creditScore: 880, employmentYears: 27, loanAmount: 48000, risk: "Low", status: "Approved", reason: "Exceptional credit (880), minimal leverage (7%), 27 years employment — ideal risk profile" },
  { id: 41, age: 27, income: 36000, debtRatio: 0.40, creditScore: 610, employmentYears: 2, loanAmount: 16000, risk: "High", status: "Rejected", reason: "Low credit (610), high debt ratio (40%), only 2 years employment — fails risk threshold" },
  { id: 42, age: 35, income: 68000, debtRatio: 0.21, creditScore: 725, employmentYears: 9, loanAmount: 24000, risk: "Low", status: "Approved", reason: "Good credit (725), low debt (21%), 9 years stable employment" },
  { id: 43, age: 62, income: 160000, debtRatio: 0.04, creditScore: 890, employmentYears: 38, loanAmount: 65000, risk: "Low", status: "Approved", reason: "Exceptional credit (890), negligible debt (4%), 38 years career — premium applicant" },
  { id: 44, age: 23, income: 24000, debtRatio: 0.58, creditScore: 530, employmentYears: 0, loanAmount: 11000, risk: "High", status: "Rejected", reason: "Very poor credit (530), excessive debt (58%), zero employment — unacceptable" },
  { id: 45, age: 31, income: 50000, debtRatio: 0.29, creditScore: 685, employmentYears: 5, loanAmount: 21000, risk: "Medium", status: "Review", reason: "Fair credit (685), moderate debt (29%) — needs additional income documentation" },
  { id: 46, age: 40, income: 82000, debtRatio: 0.16, creditScore: 750, employmentYears: 12, loanAmount: 29000, risk: "Low", status: "Approved", reason: "Strong credit (750), low debt (16%), solid 12-year work history" },
  { id: 47, age: 28, income: 39000, debtRatio: 0.43, creditScore: 590, employmentYears: 1, loanAmount: 17000, risk: "High", status: "Rejected", reason: "Below-average credit (590), high debt (43%), minimal employment history" },
  { id: 48, age: 51, income: 115000, debtRatio: 0.09, creditScore: 835, employmentYears: 23, loanAmount: 42000, risk: "Low", status: "Approved", reason: "Outstanding credit (835), minimal debt (9%), 23 years of employment" },
  { id: 49, age: 34, income: 56000, debtRatio: 0.31, creditScore: 675, employmentYears: 6, loanAmount: 20000, risk: "Medium", status: "Review", reason: "Fair credit (675), moderate debt (31%) — recommend co-signer for approval" },
  { id: 50, age: 45, income: 95000, debtRatio: 0.13, creditScore: 790, employmentYears: 18, loanAmount: 36000, risk: "Low", status: "Approved", reason: "Excellent credit (790), low leverage (13%), extensive employment history" },
  { id: 51, age: 22, income: 21000, debtRatio: 0.62, creditScore: 500, employmentYears: 0, loanAmount: 9000, risk: "High", status: "Rejected", reason: "Very poor credit (500), extreme debt (62%), no employment — does not qualify" },
  { id: 52, age: 38, income: 74000, debtRatio: 0.20, creditScore: 715, employmentYears: 10, loanAmount: 25000, risk: "Low", status: "Approved", reason: "Good credit (715), healthy debt ratio (20%), decade of stable employment" },
  { id: 53, age: 30, income: 44000, debtRatio: 0.34, creditScore: 655, employmentYears: 4, loanAmount: 19000, risk: "Medium", status: "Review", reason: "Marginal credit (655), elevated debt (34%) — suggest reduced loan amount" },
  { id: 54, age: 57, income: 135000, debtRatio: 0.06, creditScore: 865, employmentYears: 31, loanAmount: 52000, risk: "Low", status: "Approved", reason: "Exceptional credit (865), negligible debt (6%), 31 years employment" },
  { id: 55, age: 26, income: 33000, debtRatio: 0.47, creditScore: 565, employmentYears: 1, loanAmount: 14000, risk: "High", status: "Rejected", reason: "Poor credit (565), near-50% debt ratio, short employment — rejected" },
  { id: 56, age: 43, income: 88000, debtRatio: 0.15, creditScore: 760, employmentYears: 15, loanAmount: 31000, risk: "Low", status: "Approved", reason: "Excellent credit (760), low debt (15%), 15 years stable employment" },
  { id: 57, age: 29, income: 41000, debtRatio: 0.37, creditScore: 635, employmentYears: 3, loanAmount: 18000, risk: "Medium", status: "Review", reason: "Below-average credit (635), high-ish debt (37%) — conditionally approved pending verification" },
  { id: 58, age: 48, income: 102000, debtRatio: 0.11, creditScore: 820, employmentYears: 21, loanAmount: 40000, risk: "Low", status: "Approved", reason: "Outstanding credit (820), minimal debt (11%), 21 years of employment" },
  { id: 59, age: 24, income: 27000, debtRatio: 0.53, creditScore: 545, employmentYears: 0, loanAmount: 12000, risk: "High", status: "Rejected", reason: "Poor credit (545), excessive debt (53%), no employment history" },
  { id: 60, age: 36, income: 64000, debtRatio: 0.24, creditScore: 705, employmentYears: 8, loanAmount: 23000, risk: "Low", status: "Approved", reason: "Good credit (705), low debt (24%), 8 years stable employment" },
  { id: 61, age: 54, income: 128000, debtRatio: 0.08, creditScore: 850, employmentYears: 29, loanAmount: 50000, risk: "Low", status: "Approved", reason: "Top-tier credit (850), very low debt (8%), 29 years employment" },
  { id: 62, age: 32, income: 49000, debtRatio: 0.30, creditScore: 680, employmentYears: 5, loanAmount: 20000, risk: "Medium", status: "Review", reason: "Fair credit (680), moderate debt (30%) — requires additional documentation" },
  { id: 63, age: 20, income: 18000, debtRatio: 0.70, creditScore: 470, employmentYears: 0, loanAmount: 7000, risk: "High", status: "Rejected", reason: "Very poor credit (470), extreme debt (70%), no work history — high default probability" },
  { id: 64, age: 42, income: 86000, debtRatio: 0.17, creditScore: 745, employmentYears: 14, loanAmount: 30000, risk: "Low", status: "Approved", reason: "Strong credit (745), low debt (17%), 14 years employment" },
  { id: 65, age: 27, income: 37000, debtRatio: 0.41, creditScore: 605, employmentYears: 2, loanAmount: 16000, risk: "High", status: "Rejected", reason: "Low credit (605), high debt (41%), insufficient employment" },
  { id: 66, age: 50, income: 112000, debtRatio: 0.10, creditScore: 840, employmentYears: 24, loanAmount: 45000, risk: "Low", status: "Approved", reason: "Excellent credit (840), minimal debt (10%), 24 years employment" },
  { id: 67, age: 33, income: 54000, debtRatio: 0.27, creditScore: 695, employmentYears: 6, loanAmount: 21000, risk: "Medium", status: "Review", reason: "Adequate credit (695), moderate debt (27%) — approaching approval, needs co-signer" },
  { id: 68, age: 59, income: 145000, debtRatio: 0.05, creditScore: 875, employmentYears: 33, loanAmount: 58000, risk: "Low", status: "Approved", reason: "Exceptional credit (875), negligible debt (5%), 33 years career" },
  { id: 69, age: 25, income: 29000, debtRatio: 0.49, creditScore: 555, employmentYears: 1, loanAmount: 13000, risk: "High", status: "Rejected", reason: "Poor credit (555), near-50% debt, low income — rejected" },
  { id: 70, age: 39, income: 78000, debtRatio: 0.18, creditScore: 735, employmentYears: 11, loanAmount: 27000, risk: "Low", status: "Approved", reason: "Strong credit (735), low debt (18%), 11 years stable employment" },
  { id: 71, age: 46, income: 97000, debtRatio: 0.14, creditScore: 795, employmentYears: 19, loanAmount: 37000, risk: "Low", status: "Approved", reason: "Excellent credit (795), low leverage (14%), 19 years employment" },
  { id: 72, age: 28, income: 40000, debtRatio: 0.39, creditScore: 625, employmentYears: 3, loanAmount: 17000, risk: "Medium", status: "Review", reason: "Borderline credit (625), elevated debt (39%) — needs income verification" },
  { id: 73, age: 55, income: 132000, debtRatio: 0.06, creditScore: 870, employmentYears: 30, loanAmount: 53000, risk: "Low", status: "Approved", reason: "Exceptional credit (870), minimal debt (6%), 30 years employment" },
  { id: 74, age: 21, income: 19000, debtRatio: 0.68, creditScore: 480, employmentYears: 0, loanAmount: 8000, risk: "High", status: "Rejected", reason: "Very poor credit (480), extreme debt (68%), no employment — rejected outright" },
  { id: 75, age: 37, income: 70000, debtRatio: 0.22, creditScore: 720, employmentYears: 9, loanAmount: 25000, risk: "Low", status: "Approved", reason: "Good credit (720), healthy debt (22%), 9 years stable employment" },
  { id: 76, age: 44, income: 93000, debtRatio: 0.13, creditScore: 780, employmentYears: 16, loanAmount: 34000, risk: "Low", status: "Approved", reason: "Excellent credit (780), low debt (13%), 16 years employment" },
  { id: 77, age: 30, income: 46000, debtRatio: 0.33, creditScore: 665, employmentYears: 4, loanAmount: 19000, risk: "Medium", status: "Review", reason: "Marginal credit (665), moderate debt (33%) — suggest longer loan term" },
  { id: 78, age: 61, income: 155000, debtRatio: 0.04, creditScore: 895, employmentYears: 36, loanAmount: 62000, risk: "Low", status: "Approved", reason: "Outstanding credit (895), negligible debt (4%), 36 years career — premium profile" },
  { id: 79, age: 23, income: 23000, debtRatio: 0.56, creditScore: 525, employmentYears: 0, loanAmount: 10000, risk: "High", status: "Rejected", reason: "Poor credit (525), excessive debt (56%), zero employment — unacceptable risk" },
  { id: 80, age: 41, income: 84000, debtRatio: 0.16, creditScore: 755, employmentYears: 13, loanAmount: 29000, risk: "Low", status: "Approved", reason: "Strong credit (755), low debt (16%), solid 13-year work history" },
];

const features: (keyof DataPoint)[] = ["age", "income", "debtRatio", "creditScore", "employmentYears", "loanAmount"];

function giniImpurity(data: DataPoint[]): number {
  const total = data.length;
  if (total === 0) return 0;
  const counts: Record<string, number> = {};
  data.forEach(d => { counts[d.risk] = (counts[d.risk] || 0) + 1; });
  let impurity = 1;
  Object.values(counts).forEach(c => { impurity -= (c / total) ** 2; });
  return impurity;
}

function getDistribution(data: DataPoint[]): Record<string, number> {
  const counts: Record<string, number> = { Low: 0, Medium: 0, High: 0 };
  data.forEach(d => { counts[d.risk]++; });
  return counts;
}

function majorityClass(data: DataPoint[]): string {
  const dist = getDistribution(data);
  return Object.entries(dist).sort((a, b) => b[1] - a[1])[0][0];
}

function bestSplit(data: DataPoint[]): { feature: string; threshold: number; gini: number } | null {
  let bestGini = Infinity;
  let best: { feature: string; threshold: number; gini: number } | null = null;

  for (const feat of features) {
    const values = [...new Set(data.map(d => d[feat] as number))].sort((a, b) => a - b);
    for (let i = 0; i < values.length - 1; i++) {
      const threshold = (values[i] + values[i + 1]) / 2;
      const left = data.filter(d => (d[feat] as number) <= threshold);
      const right = data.filter(d => (d[feat] as number) > threshold);
      const weightedGini = (left.length * giniImpurity(left) + right.length * giniImpurity(right)) / data.length;
      if (weightedGini < bestGini) {
        bestGini = weightedGini;
        best = { feature: feat, threshold, gini: weightedGini };
      }
    }
  }
  return best;
}

export function buildTree(data: DataPoint[], depth = 0, maxDepth = 4): TreeNode {
  const distribution = getDistribution(data);

  if (depth >= maxDepth || giniImpurity(data) === 0 || data.length <= 2) {
    return { label: majorityClass(data), samples: data.length, gini: giniImpurity(data), distribution };
  }

  const split = bestSplit(data);
  if (!split) {
    return { label: majorityClass(data), samples: data.length, gini: giniImpurity(data), distribution };
  }

  const left = data.filter(d => (d[split.feature as keyof DataPoint] as number) <= split.threshold);
  const right = data.filter(d => (d[split.feature as keyof DataPoint] as number) > split.threshold);

  return {
    feature: split.feature,
    threshold: split.threshold,
    gini: giniImpurity(data),
    samples: data.length,
    distribution,
    left: buildTree(left, depth + 1, maxDepth),
    right: buildTree(right, depth + 1, maxDepth),
  };
}

export function predict(node: TreeNode, point: Partial<DataPoint>): string {
  if (node.label) return node.label;
  if (!node.feature || node.threshold === undefined) return "Unknown";
  const val = point[node.feature as keyof DataPoint] as number;
  if (val <= node.threshold) return predict(node.left!, point);
  return predict(node.right!, point);
}

export function getAccuracy(tree: TreeNode, data: DataPoint[]): number {
  let correct = 0;
  data.forEach(d => { if (predict(tree, d) === d.risk) correct++; });
  return correct / data.length;
}

export function getFeatureImportance(tree: TreeNode): Record<string, number> {
  const importance: Record<string, number> = {};
  function traverse(node: TreeNode) {
    if (node.feature) {
      importance[node.feature] = (importance[node.feature] || 0) + node.samples * (node.gini || 0);
      if (node.left) traverse(node.left);
      if (node.right) traverse(node.right);
    }
  }
  traverse(tree);
  const total = Object.values(importance).reduce((a, b) => a + b, 0) || 1;
  Object.keys(importance).forEach(k => { importance[k] = importance[k] / total; });
  return importance;
}
