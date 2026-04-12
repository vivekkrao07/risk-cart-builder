import { DataPoint } from "@/lib/cart";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { CheckCircle2, AlertTriangle, XCircle, Info } from "lucide-react";

const riskBadge = (risk: string) => {
  const cls = risk === "Low" ? "bg-risk-low/15 text-risk-low border-risk-low/30"
    : risk === "Medium" ? "bg-risk-medium/15 text-risk-medium border-risk-medium/30"
    : "bg-risk-high/15 text-risk-high border-risk-high/30";
  return <Badge variant="outline" className={cls}>{risk}</Badge>;
};

const statusBadge = (status: string) => {
  if (status === "Approved") return (
    <span className="inline-flex items-center gap-1 text-risk-low text-xs font-medium">
      <CheckCircle2 className="w-3.5 h-3.5" /> Approved
    </span>
  );
  if (status === "Review") return (
    <span className="inline-flex items-center gap-1 text-risk-medium text-xs font-medium">
      <AlertTriangle className="w-3.5 h-3.5" /> Under Review
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1 text-risk-high text-xs font-medium">
      <XCircle className="w-3.5 h-3.5" /> Rejected
    </span>
  );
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
            <TableHead className="font-mono text-xs">Debt %</TableHead>
            <TableHead className="font-mono text-xs">Credit</TableHead>
            <TableHead className="font-mono text-xs">Emp.Yr</TableHead>
            <TableHead className="font-mono text-xs">Loan</TableHead>
            <TableHead className="font-mono text-xs">Risk</TableHead>
            <TableHead className="font-mono text-xs">Status</TableHead>
            <TableHead className="font-mono text-xs">Reason</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map(row => (
            <TableRow key={row.id} className="hover:bg-secondary/30 transition-colors">
              <TableCell className="font-mono text-xs text-muted-foreground">{row.id}</TableCell>
              <TableCell className="font-mono text-xs">{row.age}</TableCell>
              <TableCell className="font-mono text-xs">₹{row.income.toLocaleString('en-IN')}</TableCell>
              <TableCell className="font-mono text-xs">{(row.debtRatio * 100).toFixed(0)}%</TableCell>
              <TableCell className="font-mono text-xs">{row.creditScore}</TableCell>
              <TableCell className="font-mono text-xs">{row.employmentYears}</TableCell>
              <TableCell className="font-mono text-xs">₹{row.loanAmount.toLocaleString('en-IN')}</TableCell>
              <TableCell>{riskBadge(row.risk)}</TableCell>
              <TableCell>{statusBadge(row.status)}</TableCell>
              <TableCell className="max-w-[200px]">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground cursor-help truncate max-w-[180px]">
                      <Info className="w-3 h-3 shrink-0" />
                      <span className="truncate">{row.reason}</span>
                    </span>
                  </TooltipTrigger>
                  <TooltipContent side="left" className="max-w-xs text-xs">
                    {row.reason}
                  </TooltipContent>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
