import { DataPoint } from "@/lib/cart";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const riskBadge = (risk: string) => {
  const cls = risk === "Low" ? "bg-risk-low/15 text-risk-low border-risk-low/30"
    : risk === "Medium" ? "bg-risk-medium/15 text-risk-medium border-risk-medium/30"
    : "bg-risk-high/15 text-risk-high border-risk-high/30";
  return <Badge variant="outline" className={cls}>{risk}</Badge>;
};

export default function DataTable({ data }: { data: DataPoint[] }) {
  return (
    <div className="rounded-lg border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-secondary/50">
            <TableHead className="font-mono text-xs">ID</TableHead>
            <TableHead className="font-mono text-xs">Age</TableHead>
            <TableHead className="font-mono text-xs">Income</TableHead>
            <TableHead className="font-mono text-xs">Debt Ratio</TableHead>
            <TableHead className="font-mono text-xs">Credit Score</TableHead>
            <TableHead className="font-mono text-xs">Emp. Years</TableHead>
            <TableHead className="font-mono text-xs">Loan Amt</TableHead>
            <TableHead className="font-mono text-xs">Risk</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map(row => (
            <TableRow key={row.id} className="hover:bg-secondary/30 transition-colors">
              <TableCell className="font-mono text-xs text-muted-foreground">{row.id}</TableCell>
              <TableCell className="font-mono text-xs">{row.age}</TableCell>
              <TableCell className="font-mono text-xs">${row.income.toLocaleString()}</TableCell>
              <TableCell className="font-mono text-xs">{(row.debtRatio * 100).toFixed(0)}%</TableCell>
              <TableCell className="font-mono text-xs">{row.creditScore}</TableCell>
              <TableCell className="font-mono text-xs">{row.employmentYears}</TableCell>
              <TableCell className="font-mono text-xs">${row.loanAmount.toLocaleString()}</TableCell>
              <TableCell>{riskBadge(row.risk)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
