import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area } from "recharts";
import { DollarSign } from "lucide-react";

const mockData = [
  {
    month: "Jan",
    traditional: 458700,
    aiDriven: 191500,
    savings: 267200,
  },
  {
    month: "Feb", 
    traditional: 485600,
    aiDriven: 203400,
    savings: 282200,
  },
  {
    month: "Mar",
    traditional: 512300,
    aiDriven: 214800,
    savings: 297500,
  },
  {
    month: "Apr",
    traditional: 498900,
    aiDriven: 209100,
    savings: 289800,
  },
  {
    month: "May",
    traditional: 534200,
    aiDriven: 223600,
    savings: 310600,
  },
  {
    month: "Jun",
    traditional: 567800,
    aiDriven: 237800,
    savings: 330000,
  },
];

export default function CostSavingsChart() {
  const formatCurrency = (value: number) => {
    return `£${(value / 1000).toFixed(0)}K`;
  };

  const formatTooltipCurrency = (value: number, name: string) => {
    const formatted = `£${(value / 1000).toFixed(1)}K`;
    let label = name;
    if (name === "traditional") label = "Traditional Cost";
    if (name === "aiDriven") label = "AI-Driven Cost";
    if (name === "savings") label = "Monthly Savings";
    return [formatted, label];
  };

  return (
    <Card data-testid="cost-savings-chart">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-green-500" />
          Cost Savings Analysis
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Savings Overview */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20">
              <div className="text-2xl font-bold text-red-600">£534K</div>
              <div className="text-sm text-muted-foreground">Traditional Cost</div>
            </div>
            <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
              <div className="text-2xl font-bold text-blue-600">£224K</div>
              <div className="text-sm text-muted-foreground">AI-Driven Cost</div>
            </div>
            <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
              <div className="text-2xl font-bold text-green-600">£310K</div>
              <div className="text-sm text-muted-foreground">Monthly Savings</div>
            </div>
          </div>

          {/* Area Chart */}
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={mockData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="month" 
                  className="text-sm"
                  tick={{ fill: "currentColor" }}
                />
                <YAxis 
                  tickFormatter={formatCurrency}
                  className="text-sm"
                  tick={{ fill: "currentColor" }}
                />
                <Tooltip
                  formatter={formatTooltipCurrency}
                  contentStyle={{
                    backgroundColor: "var(--background)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="traditional"
                  stackId="1"
                  stroke="#dc2626"
                  fill="#dc2626"
                  fillOpacity={0.3}
                  name="traditional"
                />
                <Area
                  type="monotone"
                  dataKey="aiDriven"
                  stackId="2"
                  stroke="#2563eb"
                  fill="#2563eb"
                  fillOpacity={0.3}
                  name="aiDriven"
                />
                <Line
                  type="monotone"
                  dataKey="savings"
                  stroke="#16a34a"
                  strokeWidth={3}
                  dot={{ fill: "#16a34a", strokeWidth: 2, r: 4 }}
                  name="savings"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Cost Breakdown */}
          <div className="pt-4 border-t border-border">
            <h4 className="font-medium mb-3">Year-to-Date Summary</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Total Traditional Cost:</span>
                  <span className="font-medium text-red-600">£3.06M</span>
                </div>
                <div className="flex justify-between">
                  <span>Total AI-Driven Cost:</span>
                  <span className="font-medium text-blue-600">£1.28M</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Total Savings:</span>
                  <span className="font-medium text-green-600">£1.78M</span>
                </div>
                <div className="flex justify-between">
                  <span>Savings Percentage:</span>
                  <span className="font-medium text-green-600">58%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
