"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardHeaderMenu,
  CardHeaderButton,
} from "./ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { CampaignMetrics } from "@/types/metrics";
import { useMemo, useState } from "react";
import { calculateCPL } from "@/components/DashboardContainer";

interface CPLByCampaignProps {
  data: CampaignMetrics[];
}

export function CPLByCampaign({ data }: CPLByCampaignProps) {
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

  const chartData = useMemo(() => {
    return filteredByDay.map((entry) => ({
      campaign: `Campaign ${entry.campaign}`,
      cpl: calculateCPL(entry.cost, entry.leads).toFixed(2),
    }));
  }, [filteredByDay]);

const formatDate = (date: string) => {
  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
};

  return (
    <Card>
      <CardHeader>
        <CardTitle>CPL by Campaign</CardTitle>

        <CardHeaderMenu>
          <div className="flex gap-2">
            {days.map((day) => (
              <CardHeaderButton
                key={day}
                onClick={() => setSelectedDay(day)}
                data-state={selectedDay === day ? "active" : "inactive"}
                className={
                  selectedDay === day
                    ? "bg-primary text-primary-foreground"
                    : ""
                }
              >
                {formatDate(day)}
              </CardHeaderButton>
            ))}
          </div>
        </CardHeaderMenu>
      </CardHeader>

      <CardContent>
        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ left: 24, right: 24, top: 12, bottom: 12 }}
              barCategoryGap="20%"
              barSize={18}
            >
              <XAxis
                type="number"
                tickFormatter={(v) => `R$ ${Number(v).toFixed(2)}`}
              />
              <YAxis
                type="category"
                dataKey="campaign"
                width={140}
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                formatter={(value: number) => `R$ ${Number(value).toFixed(2)}`}
                labelFormatter={(label) => label}
              />

              <Bar dataKey="cpl" radius={[6, 6, 6, 6]}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={entry.campaign}
                    fill={COLORS[index % COLORS.length]}
                    stroke="none"
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}