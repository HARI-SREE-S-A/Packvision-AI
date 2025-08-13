import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Server,
  MapPin,
  Activity,
  DollarSign,
  AlertCircle,
  TrendingUp,
  Zap,
  HardDrive,
  Cpu,
  MemoryStick,
  Network,
  Settings,
  RefreshCw,
} from "lucide-react";

export default function Infrastructure() {
  const { data: vms, isLoading: vmsLoading } = useQuery({
    queryKey: ["/api/vms"],
    queryFn: () => api.vms.getAll(),
  });

  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
    queryFn: () => api.dashboard.getMetrics(),
  });

  const isLoading = vmsLoading || metricsLoading;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Infrastructure Monitor</h1>
          <p className="text-muted-foreground">
            Monitor VM infrastructure across UK regions
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-24" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const regionStats = vms?.reduce((acc: any, vm: any) => {
    const region = vm.region;
    if (!acc[region]) {
      acc[region] = {
        total: 0,
        running: 0,
        stopped: 0,
        deploying: 0,
        avgCpuUsage: 0,
        avgMemoryUsage: 0,
        totalCost: 0,
      };
    }
    acc[region].total++;
    acc[region][vm.status]++;
    acc[region].avgCpuUsage += vm.cpuUsage || 0;
    acc[region].avgMemoryUsage += vm.memoryUsage || 0;
    acc[region].totalCost += vm.cost || 0;
    return acc;
  }, {}) || {};

  // Calculate averages
  Object.keys(regionStats).forEach(region => {
    const stats = regionStats[region];
    stats.avgCpuUsage = Math.round(stats.avgCpuUsage / stats.total);
    stats.avgMemoryUsage = Math.round(stats.avgMemoryUsage / stats.total);
  });

  const totalVms = metrics?.totalVms || 1000000;
  const activeVms = metrics?.activeVms || 0;
  const vmUtilization = Math.round((activeVms / totalVms) * 100);

  return (
    <div className="space-y-6" data-testid="infrastructure-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Infrastructure Monitor</h1>
          <p className="text-muted-foreground">
            Monitor VM infrastructure across UK regions
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" data-testid="button-refresh">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" data-testid="button-alerts">
            <AlertCircle className="h-4 w-4 mr-2" />
            Alerts
          </Button>
          <Button data-testid="button-infrastructure-settings">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Overview Metrics */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="metric-card" data-testid="metric-total-vms">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total VMs
            </CardTitle>
            <Server className="h-5 w-5 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalVms.toLocaleString()}</div>
            <p className="text-sm text-muted-foreground">Across all regions</p>
          </CardContent>
        </Card>

        <Card className="metric-card" data-testid="metric-active-vms">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active VMs
            </CardTitle>
            <Activity className="h-5 w-5 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{activeVms.toLocaleString()}</div>
            <p className="text-sm text-muted-foreground">{vmUtilization}% utilization</p>
          </CardContent>
        </Card>

        <Card className="metric-card" data-testid="metric-regions">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Regions
            </CardTitle>
            <MapPin className="h-5 w-5 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">2</div>
            <p className="text-sm text-muted-foreground">UK South, UK West</p>
          </CardContent>
        </Card>

        <Card className="metric-card" data-testid="metric-monthly-cost">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Monthly Cost
            </CardTitle>
            <DollarSign className="h-5 w-5 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">£{(Object.values(regionStats).reduce((sum: number, stats: any) => sum + stats.totalCost, 0) * 24 * 30 / 100).toLocaleString()}</div>
            <p className="text-sm text-muted-foreground">Estimated</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="regions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="regions" data-testid="tab-regions">Regional Overview</TabsTrigger>
          <TabsTrigger value="performance" data-testid="tab-performance">Performance</TabsTrigger>
          <TabsTrigger value="cost" data-testid="tab-cost">Cost Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="regions" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {Object.entries(regionStats).map(([region, stats]: [string, any]) => (
              <Card key={region} data-testid={`region-${region}`}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    {region === 'uk-south' ? 'UK South' : 'UK West'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{stats.running}</div>
                      <div className="text-sm text-muted-foreground">Running</div>
                    </div>
                    <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">{stats.stopped}</div>
                      <div className="text-sm text-muted-foreground">Stopped</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">CPU Usage</span>
                        <span className="text-sm text-muted-foreground">{stats.avgCpuUsage}%</span>
                      </div>
                      <Progress value={stats.avgCpuUsage} />
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Memory Usage</span>
                        <span className="text-sm text-muted-foreground">{stats.avgMemoryUsage}%</span>
                      </div>
                      <Progress value={stats.avgMemoryUsage} />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Hourly Cost</span>
                      <span className="text-lg font-bold">
                        £{(stats.totalCost / 100).toFixed(2)}/hr
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="text-center p-6">
              <Cpu className="h-8 w-8 text-blue-500 mx-auto mb-3" />
              <div className="text-2xl font-bold">67%</div>
              <div className="text-sm text-muted-foreground">Avg CPU Utilization</div>
            </Card>

            <Card className="text-center p-6">
              <MemoryStick className="h-8 w-8 text-green-500 mx-auto mb-3" />
              <div className="text-2xl font-bold">58%</div>
              <div className="text-sm text-muted-foreground">Avg Memory Usage</div>
            </Card>

            <Card className="text-center p-6">
              <HardDrive className="h-8 w-8 text-purple-500 mx-auto mb-3" />
              <div className="text-2xl font-bold">42%</div>
              <div className="text-sm text-muted-foreground">Disk I/O Load</div>
            </Card>

            <Card className="text-center p-6">
              <Network className="h-8 w-8 text-amber-500 mx-auto mb-3" />
              <div className="text-2xl font-bold">1.2GB/s</div>
              <div className="text-sm text-muted-foreground">Network Throughput</div>
            </Card>
          </div>

          <Card data-testid="performance-alerts">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-amber-500" />
                Performance Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-600" />
                    <div>
                      <div className="font-medium">High CPU Usage</div>
                      <div className="text-sm text-muted-foreground">UK South region showing 85% average CPU usage</div>
                    </div>
                  </div>
                  <Badge className="status-badge-warning">Warning</Badge>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    <div>
                      <div className="font-medium">Scaling Recommended</div>
                      <div className="text-sm text-muted-foreground">AI suggests adding 50 VMs to handle increased load</div>
                    </div>
                  </div>
                  <Badge className="status-badge-info">Info</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cost" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card data-testid="cost-breakdown">
              <CardHeader>
                <CardTitle>Cost Breakdown by Region</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(regionStats).map(([region, stats]: [string, any]) => (
                    <div key={region} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium">
                          {region === 'uk-south' ? 'UK South' : 'UK West'}
                        </span>
                        <span className="font-bold">
                          £{(stats.totalCost * stats.total / 100).toFixed(2)}/hr
                        </span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stats.total} VMs × £{(stats.totalCost / 100).toFixed(2)}/hr each
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card data-testid="cost-optimization">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-green-500" />
                  Cost Optimization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                    <div className="font-medium text-green-800 dark:text-green-300">AI Automation Savings</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Save £{metrics?.costSavingsThisMonth?.toLocaleString() || 0} monthly with AI-driven deployment
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Traditional Cost</span>
                      <span>£45.87/VM/hr</span>
                    </div>
                    <div className="flex justify-between">
                      <span>AI-Optimized Cost</span>
                      <span className="text-green-600 font-medium">£19.15/VM/hr</span>
                    </div>
                    <div className="flex justify-between font-bold">
                      <span>Savings</span>
                      <span className="text-green-600">£26.72/VM/hr (58%)</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
