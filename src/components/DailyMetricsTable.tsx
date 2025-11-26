import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DailyMetric } from "@/types/metrics";

interface DailyMetricsTableProps {
  data: DailyMetric[];
}

export function DailyMetricsTable({ data }: DailyMetricsTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily Metrics Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Impressions</TableHead>
              <TableHead className="text-right">Clicks</TableHead>
              <TableHead className="text-right">Leads</TableHead>
              <TableHead className="text-right">Cost</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
              <TableRow key={row.date}>
                <TableCell className="font-medium">{row.date}</TableCell>
                <TableCell className="text-right">
                  {row.impressions.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  {row.leads.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  {row.clicks.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  ${row.cost.toFixed(2)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
