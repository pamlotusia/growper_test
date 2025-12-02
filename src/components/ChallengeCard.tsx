import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DailyCampaignMetrics } from "./DailyCampaignMetrics";
import { CampaignMetrics } from "@/types/metrics";
import { CostDistribution } from "./CostDistribution";
import { LeadsRanking } from "./LeadsRanking";
import { KPIByCampaign } from "./CPLByCampaign";


interface DailyCampaignMetricsProps {
  data: CampaignMetrics[];
}
export function ChallengeCard({ data }: DailyCampaignMetricsProps) {

  return (
    <Card className="border-orange-500 bg-orange-50 dark:bg-orange-950/20">
      <CardHeader>
        <CardTitle className="text-orange-700 dark:text-orange-400">Challenge</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-orange-600 dark:text-orange-300">Implement your ideas</p>
      </CardContent>

      <DailyCampaignMetrics data={data} />
      <KPIByCampaign data={data} />
      <CostDistribution data={data} />
      <LeadsRanking data={data} />
    </Card>
  );
}
    
