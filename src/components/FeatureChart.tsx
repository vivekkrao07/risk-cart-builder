import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const featureLabels: Record<string, string> = {
  creditScore: "Credit Score",
  debtRatio: "Debt Ratio",
  income: "Income",
  age: "Age",
  employmentYears: "Emp. Years",
  loanAmount: "Loan Amt",
};

const COLORS = ["hsl(160,70%,45%)", "hsl(35,90%,55%)", "hsl(200,70%,55%)", "hsl(280,60%,55%)", "hsl(0,72%,55%)", "hsl(120,50%,45%)"];

export default function FeatureChart({ importance }: { importance: Record<string, number> }) {
  const data = Object.entries(importance)
    .map(([key, value]) => ({ name: featureLabels[key] || key, value: +(value * 100).toFixed(1) }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="rounded-lg border bg-card p-6">
      <h3 className="text-lg font-semibold mb-4">Feature Importance</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} layout="vertical" margin={{ left: 80 }}>
          <XAxis type="number" tick={{ fill: "hsl(215,12%,55%)", fontSize: 11 }} />
          <YAxis type="category" dataKey="name" tick={{ fill: "hsl(210,20%,85%)", fontSize: 12 }} width={80} />
          <Tooltip contentStyle={{ background: "hsl(220,18%,10%)", border: "1px solid hsl(220,14%,18%)", borderRadius: 8, fontSize: 12 }} />
          <Bar dataKey="value" radius={[0, 4, 4, 0]} name="Importance %">
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
