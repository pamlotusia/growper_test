"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardHeaderButton,
  CardKPIHeader,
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
import { calculateCPL, calculateCTR, calculateCPM } from "@/lib/utils";

interface CPLByCampaignProps {
  data: CampaignMetrics[];
}

export function KPIByCampaign({ data }: CPLByCampaignProps) {
  const METRICS = {
    cpl: {
      label: "CPL",
      key: "cpl",
      calc: (d: CampaignMetrics) => calculateCPL(d.cost, d.leads),
      formatter: (v: number) => `$ ${v.toFixed(2)}`,
    },
    ctr: {
      label: "CTR (%)",
      key: "ctr",
      calc: (d: CampaignMetrics) => calculateCTR(d.clicks, d.impressions),
      formatter: (v: number) => `${v.toFixed(2)}%`,
    },
    cpm: {
      label: "CPM",
      key: "cpm",
      calc: (d: CampaignMetrics) => calculateCPM(d.cost, d.impressions),
      formatter: (v: number) => `$ ${v.toFixed(2)}`,
    },
  };

  const [metric, setMetric] = useState<keyof typeof METRICS>("cpl");

  const COLORS = [
    "var(--chart-1)",
    "var(--chart-2)",
    "var(--chart-3)",
    "var(--chart-4)",
    "var(--chart-5)",
  ];

  const days = useMemo(() => {
    const s = new Set<string>();
    data.forEach((d) => s.add(d.date));
    return Array.from(s).sort();
  }, [data]);

  const [selectedDay, setSelectedDay] = useState(days[0]);

  const filteredByDay = useMemo(
    () => data.filter((d) => d.date === selectedDay),
    [data, selectedDay]
  );

  const chartData = useMemo(() => {
    return filteredByDay.map((d) => ({
      campaign: `Campaign ${d.campaign}`,
      cpl: calculateCPL(d.cost, d.leads),
      ctr: calculateCTR(d.clicks, d.impressions),
      cpm: calculateCPM(d.cost, d.impressions),
    }));
  }, [filteredByDay]);

  function formatDate(dateStr: string) {
    const [year, month, day] = dateStr.split("-");
    return `${day}/${month}/${year}`;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Key Performance Indicators - {METRICS[metric].label} by Campaign
        </CardTitle>
      </CardHeader>
      <CardKPIHeader>
        <div className="flex gap-2">
          {Object.entries(METRICS).map(([key, m]) => (
            <CardHeaderButton
              key={key}
              onClick={() => setMetric(key as keyof typeof METRICS)}
              className={
                metric === key ? "bg-primary text-primary-foreground" : ""
              }
            >
              {m.label}
            </CardHeaderButton>
          ))}
        </div>

        <div className="flex gap-2">
          {days.map((day) => (
            <CardHeaderButton
              key={day}
              onClick={() => setSelectedDay(day)}
              className={
                selectedDay === day ? "bg-primary text-primary-foreground" : ""
              }
            >
              {formatDate(day)}
            </CardHeaderButton>
          ))}
        </div>
      </CardKPIHeader>

      <CardContent>
        <div className="h-[320px] w-full">
          <ResponsiveContainer>
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ left: 24, right: 24, top: 12, bottom: 12 }}
              barCategoryGap="20%"
              barSize={18}
            >
              <XAxis
                type="number"
                tickFormatter={(v) => METRICS[metric].formatter(Number(v))}
              />
              <YAxis
                type="category"
                dataKey="campaign"
                width={140}
                tick={{ fontSize: 12 }}
              />

              <Tooltip
                formatter={(v: number) => METRICS[metric].formatter(Number(v))}
                labelFormatter={(label) => label}
              />

              <Bar dataKey={METRICS[metric].key} radius={[6, 6, 6, 6]}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
