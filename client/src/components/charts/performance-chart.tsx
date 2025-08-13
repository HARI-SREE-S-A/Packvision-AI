import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const performanceData = [
  { name: 'Jan', cpu: 45, memory: 62, network: 33 },
  { name: 'Feb', cpu: 52, memory: 58, network: 41 },
  { name: 'Mar', cpu: 48, memory: 65, network: 38 },
  { name: 'Apr', cpu: 61, memory: 72, network: 45 },
  { name: 'May', cpu: 55, memory: 69, network: 42 },
  { name: 'Jun', cpu: 67, memory: 78, network: 51 },
];

export default function PerformanceChart() {
  return (
    <Card className="col-span-2" data-testid="performance-chart">
      <CardHeader>
        <CardTitle>System Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="cpu" stroke="#3b82f6" strokeWidth={2} name="CPU %" />
            <Line type="monotone" dataKey="memory" stroke="#ef4444" strokeWidth={2} name="Memory %" />
            <Line type="monotone" dataKey="network" stroke="#10b981" strokeWidth={2} name="Network %" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}