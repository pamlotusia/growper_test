# Fullstack Junior Developer Challenge

## Overview

This is a metrics dashboard application built with Next.js, TypeScript, and Tailwind CSS. The dashboard displays advertising campaign data with hourly and daily metrics visualizations.

## Challenge

Your task is to enhance this dashboard by implementing your own feature. You should edit the `src/components/ChallengeCard.tsx` file to build something meaningful with the available data.

### What you have:

- An API endpoint (`/api/metrics`) that returns raw advertising metrics data
- Each record contains: `ad_id`, `campaign_id`, `impressions`, `clicks`, `leads`, `cost`, `date`, `hour`
- A chart showing hourly aggregated metrics
- A table showing daily metrics summary

### What you need to do:

1. Analyze the available data from the API
2. Edit `src/components/ChallengeCard.tsx` to implement any feature you think would add value
3. You can create additional components if needed

### Evaluation Criteria:

- Code quality and organization
- Problem-solving approach
- UI/UX considerations
- TypeScript usage
- Creativity

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the dashboard.

## Project Structure

```
src/
├── app/
│   ├── api/metrics/route.ts    # API endpoint
│   └── page.tsx                # Main dashboard page
├── components/
│   ├── ChallengeCard.tsx       # YOUR IMPLEMENTATION GOES HERE
│   ├── DailyMetricsTable.tsx   # Daily summary table
│   ├── DashboardContainer.tsx  # Data fetching container
│   └── HourlyChart.tsx         # Hourly metrics chart
├── data/
│   └── mock-data.json          # Mock data (840 records)
└── types/
    └── metrics.ts              # TypeScript interfaces
```

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Recharts

Good luck!
