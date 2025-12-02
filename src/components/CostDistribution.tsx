import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Cell, Pie, PieChart } from "recharts";

export function CostDistribution({
  isAnimationActive = true,
}: {
  isAnimationActive?: boolean;
}) {
  const data = [
    { name: "Direct", value: 400 },
    { name: "Referral", value: 300 },
    { name: "Social", value: 300 },
    { name: "Organic", value: 200 },
    { name: "Paid", value: 278 },
  ];

    const COLORS = [
    "var(--chart-1)",
    "var(--chart-2)",
    "var(--chart-3)",
    "var(--chart-4)",
    "var(--chart-5)",
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cost Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <PieChart
          style={{
            width: "100%",
            maxWidth: "500px",
            maxHeight: "80vh",
            aspectRatio: 2,
          }}
          responsive
        >
          <Pie
            dataKey="value"
            startAngle={180}
            endAngle={0}
            data={data}
            cx="50%"
            cy="100%"
            outerRadius="120%"
            label={({ name, value,  x, y }) => {
              return (
                <text
                  x={x}
                  y={y - 10}
                  fill="#040404"
                  textAnchor="middle"
                  dominantBaseline="central"
                  style={{ fontSize: 12, fontWeight: 500 }}
                >
                  {`${name}: ${value}`}
                </text>
              );
            }}
            labelLine={true}
            isAnimationActive={isAnimationActive}
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Pie>
        </PieChart>
      </CardContent>
    </Card>
  );
}
