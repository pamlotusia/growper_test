export interface MetricRecord {
  ad_id: number;
  campaign_id: number;
  impressions: number;
  clicks: number;
  leads: number;
  cost: number;
  date: string;
  hour: number;
}

export interface HourlyMetric {
  hour: number;
  impressions: number;
  clicks: number;
  leads: number;
  cost: number;
}

export interface DailyMetric {
  date: string;
  impressions: number;
  clicks: number;
  leads: number;
  cost: number;
}

export interface CampaignSummary {
  campaignId: number;
  totalImpressions: number;
  totalClicks: number;
  totalLeads: number;
  totalCost: number;
  avgCTR: number;
  avgCPM: number;
  avgCPL: number;
}

export interface CampaignMetrics {
  date: string;
  campaign: number;
  impressions: number;
  clicks: number;
  leads: number;
  cost: number;
}