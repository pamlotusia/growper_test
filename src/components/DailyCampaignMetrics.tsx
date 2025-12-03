import {
  Card,
  CardContent,
  CardHeader,
  CardHeaderButton,
  CardHeaderMenu,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CampaignMetrics } from "@/types/metrics";
import { useMemo, useState } from "react";

interface DailyCampaignMetricsProps {
  data: CampaignMetrics[];
}

export function DailyCampaignMetrics({ data }: DailyCampaignMetricsProps) {
  const campaigns = useMemo(() => {
    const set = new Set<number>();
    data.forEach((d) => set.add(d.campaign));
    return Array.from(set);
  }, [data]);

  const [selectedCampaign, setSelectedCampaign] = useState(campaigns[0]);

  const filteredData = useMemo(() => {
    return data.filter((d) => d.campaign === selectedCampaign);
  }, [data, selectedCampaign]);

  function formatDate(dateStr: string) {
    const [year, month, day] = dateStr.split("-");
    return `${day}/${month}/${year}`;
  }

console.log(filteredData)
  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily Summary Metrics of Campaigns </CardTitle>

        <CardHeaderMenu>
          {campaigns.map((c) => (
            <CardHeaderButton
              key={c}
              onClick={() => setSelectedCampaign(c)}
              className={
                selectedCampaign === c
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }
            >
              {`Camp ${c}`}
            </CardHeaderButton>
          ))}
        </CardHeaderMenu>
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
            {filteredData.map((row) => (
              <TableRow key={row.date}>
                <TableCell className="font-medium">{formatDate(row.date)}</TableCell>
                <TableCell className="text-right">
                  {row.impressions.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  {row.clicks.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  {row.leads.toLocaleString()}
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
