import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import MetricCard from "@/components/dashboard/metric-card";
import ActivityFeed from "@/components/dashboard/activity-feed";
import DeploymentStatus from "@/components/dashboard/deployment-status";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Server,
  Package,
  TrendingUp,
  DollarSign,
  Plus,
  BarChart3,
  Bot,
  Shield,
  Activity,
  Zap,
} from "lucide-react";

export default function Dashboard() {
  const { data: metrics, isLoading } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
    queryFn: () => api.dashboard.getMetrics(),
  });

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-muted-foreground">
            Welcome to PackVision - AI-driven application packaging and deployment management
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="metric-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-5 w-5" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16 mb-2" />
                <Skeleton className="h-4 w-20" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-lg text-muted-foreground">Failed to load dashboard metrics</p>
      </div>
    );
  }

  return (
    <div className="space-y-8" data-testid="dashboard-overview">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-muted-foreground">
            Welcome to PackVision - AI-driven application packaging and deployment management
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button data-testid="button-new-package">
            <Plus className="h-4 w-4 mr-2" />
            New Package Request
          </Button>
          <Button variant="outline" data-testid="button-view-analytics">
            <BarChart3 className="h-4 w-4 mr-2" />
            View Analytics
          </Button>
          <Button variant="outline" data-testid="button-ai-assistant">
            <Bot className="h-4 w-4 mr-2" />
            AI Assistant
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Active VMs"
          value={metrics.activeVms}
          subtitle="1M total infrastructure"
          icon={Server}
          iconColor="text-blue-500"
          trend={{ value: 5, label: "vs last week" }}
        />
        
        <MetricCard
          title="Apps Packaged Today"
          value={metrics.applicationsPackagedToday}
          subtitle="15→20 daily average"
          icon={Package}
          iconColor="text-green-500"
          trend={{ value: 33, label: "improvement" }}
        />
        
        <MetricCard
          title="Success Rate"
          value={`${metrics.successRate}%`}
          subtitle="75% error reduction"
          icon={TrendingUp}
          iconColor="text-emerald-500"
          trend={{ value: 12, label: "this month" }}
        />
        
        <MetricCard
          title="Cost Savings"
          value={`£${metrics.costSavingsThisMonth.toLocaleString()}`}
          subtitle="Traditional vs AI-driven"
          icon={DollarSign}
          iconColor="text-amber-500"
          trend={{ value: 58, label: "vs traditional" }}
        />
      </div>

      {/* AI Health Status */}
      <Card data-testid="ai-health-status">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-primary" />
            AI Automation Health
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center justify-between p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium">Azure OpenAI</p>
                  <p className="text-sm text-muted-foreground">GPT-4 Integration</p>
                </div>
              </div>
              <Badge className="status-badge-success">
                Online
              </Badge>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                  <Activity className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium">GitHub Copilot</p>
                  <p className="text-sm text-muted-foreground">Code Generation</p>
                </div>
              </div>
              <Badge className="status-badge-success">
                Active
              </Badge>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium">Microsoft Intune</p>
                  <p className="text-sm text-muted-foreground">Device Management</p>
                </div>
              </div>
              <Badge className="status-badge-info">
                Syncing
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DeploymentStatus />
        </div>
        
        <div>
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
