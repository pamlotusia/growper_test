"use client";

import { useEffect, useState } from "react";
import { HourlyChart } from "./HourlyChart";
import { DailyMetricsTable } from "./DailyMetricsTable";
import { ChallengeCard } from "./ChallengeCard";
import { MetricRecord, HourlyMetric, DailyMetric, CampaignMetrics } from "@/types/metrics";

export function calculateCTR(clicks: number, impressions: number): number {
  return (clicks / impressions) * 100;
}

export function calculateCPM(cost: number, impressions: number): number {
  return (cost / impressions) * 100;
}

export function calculateCPL(cost: number, leads: number): number {
  if (leads === 0) return 0;
  return cost / leads;
}

function aggregateHourlyMetrics(data: MetricRecord[]): HourlyMetric[] {
  const hourlyMap = new Map<number, HourlyMetric>();

  for (let hour = 0; hour < 24; hour++) {
    hourlyMap.set(hour, { hour, impressions: 0, clicks: 0, leads: 0, cost: 0 });
  }

  data.forEach((record) => {
    const hourly = hourlyMap.get(record.hour)!;
    hourly.impressions += record.impressions;
    hourly.clicks += record.clicks;
    hourly.leads += record.leads;
    hourly.cost += record.cost;
  });

  return Array.from(hourlyMap.values()).sort((a, b) => a.hour - b.hour);
}

function aggregateDailyMetrics(data: MetricRecord[]): DailyMetric[] {
  const dailyMap = new Map<string, DailyMetric>();

  data.forEach((record) => {
    if (!dailyMap.has(record.date)) {
      dailyMap.set(record.date, {
        date: record.date,
        impressions: 0,
        clicks: 0,
        leads: 0,
        cost: 0,
      });
    }
    const daily = dailyMap.get(record.date)!;
    daily.impressions += record.impressions;
    daily.clicks += record.clicks;
    daily.leads += record.leads;
    daily.cost += record.cost;
  });

  return Array.from(dailyMap.values()).sort((a, b) => a.date.localeCompare(b.date));
}

function aggregateDailyCampaignMetrics(data: MetricRecord[]): CampaignMetrics[]{
  const campaignMap = new Map<string, CampaignMetrics>();

  data.forEach((record) => {
    const key = `${record.date}-${record.campaign_id}`;
    if (!campaignMap.has(key)) {
      campaignMap.set(key, {
        date: record.date,
        campaign: record.campaign_id,
        impressions: 0,
        clicks: 0,
        leads: 0,
        cost: 0,
      });
    }
    const campaignMetrics = campaignMap.get(key)!;
    campaignMetrics.impressions += record.impressions;
    campaignMetrics.clicks += record.clicks;
    campaignMetrics.leads += record.leads;
    campaignMetrics.cost += record.cost;
  });

  return Array.from(campaignMap.values()).sort((a, b) => a.date.localeCompare(b.date));
}

export function DashboardContainer() {
  const [data, setData] = useState<MetricRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/metrics")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  const hourlyData = aggregateHourlyMetrics(data);
  const dailyData = aggregateDailyMetrics(data);
  const dailyCampaignData = aggregateDailyCampaignMetrics(data);
  console.log({ dailyCampaignData });

  return (
    <div className="space-y-6">
      <HourlyChart data={hourlyData} />
      <DailyMetricsTable data={dailyData} />
      <ChallengeCard data={dailyCampaignData} />
    </div>
  );
}
 