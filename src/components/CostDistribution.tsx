import { CampaignMetrics } from "@/types/metrics";
import {
  Card,
  CardContent,
  CardHeader,
  CardHeaderButton,
  CardHeaderMenu,
  CardTitle,
} from "./ui/card";
import { Cell, Pie, PieChart } from "recharts";
import { useMemo, useState } from "react";

interface CostDistributionProps {
  data: CampaignMetrics[];
  isAnimationActive?: boolean;
}

export function CostDistribution({
  data,
  isAnimationActive = true,
}: CostDistributionProps) {
  const COLORS = [
    "var(--chart-1)",
    "var(--chart-2)",
    "var(--chart-3)",
    "var(--chart-4)",
    "var(--chart-5)",
  ];

  const days = useMemo(() => {
    const set = new Set<string>();
    data.forEach((d) => set.add(d.date));
    return Array.from(set).sort();
  }, [data]);

  const [selectedDay, setSelectedDay] = useState(days[0]);

  const filteredByDay = useMemo(
    () => data.filter((d) => d.date === selectedDay),
    [data, selectedDay]
  );
  console.log('distribuição de custo:', { filteredByDay });

  const costByCampaign = useMemo(() => {
    const map: Record<number, number> = {};

    filteredByDay.forEach((entry) => {
      map[entry.campaign] = (map[entry.campaign] || 0) + entry.cost;
    });

    return map;
  }, [filteredByDay]);

  const pieData = useMemo(() => {
    return Object.entries(costByCampaign).map(([campaign, cost]) => ({
      name: `Campaign ${campaign}`,
      value: cost,
    }));
  }, [costByCampaign]);

  function formatDate(dateStr: string) {
    const [year, month, day] = dateStr.split("-");
    return `${day}/${month}/${year}`;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cost Distribution</CardTitle>
        <CardHeaderMenu>
          {days.map((day) => (
            <CardHeaderButton
              key={day}
              onClick={() => setSelectedDay(day)}
              className={
                selectedDay === day
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }
            >
              {formatDate(day)}
            </CardHeaderButton>
          ))}
        </CardHeaderMenu>
      </CardHeader>
      <CardContent>
        <PieChart
          style={{
            width: "100%",
            maxWidth: "700px",
            maxHeight: "80vh",
            aspectRatio: 2,
          }}
          responsive
        >
          <Pie
            dataKey="value"
            startAngle={180}
            endAngle={0}
            data={pieData}
            cx="50%"
            cy="100%"
            outerRadius="120%"
            label={({ name, value, x, y }) => {
              return (
                <text
                  x={x}
                  y={y - 10}
                  textAnchor="middle"
                  dominantBaseline="central"
                  style={{ fontSize: 12, fontWeight: 500 }}
                >
                  {`${name}: R$ ${value.toFixed(2)}`}
                </text>
              );
            }}
            labelLine={true}
            isAnimationActive={isAnimationActive}
          >
            {pieData.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
                stroke="none"
              />
            ))}
          </Pie>
        </PieChart>
      </CardContent>
    </Card>
  );
}
