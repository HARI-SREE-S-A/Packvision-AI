import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import CostSavingsChart from "@/components/charts/cost-savings-chart";
import PerformanceChart from "@/components/charts/performance-chart";
import {
  TrendingUp,
  DollarSign,
  Clock,
  Target,
  Download,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Zap,
} from "lucide-react";

export default function Analytics() {
  const { data: metrics, isLoading } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
    queryFn: () => api.dashboard.getMetrics(),
  });

  const { data: applications } = useQuery({
    queryKey: ["/api/applications"],
    queryFn: () => api.applications.getAll(),
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics & Reporting</h1>
          <p className="text-muted-foreground">
            Comprehensive insights into deployment performance and cost savings
          </p>
        </div>
      </div>
    );
  }

  const completedApps = applications?.filter((app: any) => app.status === "completed").length || 0;
  const totalApps = applications?.length || 0;
  const roiPaybackMonths = 1.4;
  const cycleTimeImprovement = 60;
  const errorReduction = 75;
  const throughputIncrease = 33;
  const leadTimeImprovement = 57;

  return (
    <div className="space-y-6" data-testid="analytics-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics & Reporting</h1>
          <p className="text-muted-foreground">
            Comprehensive insights into deployment performance and cost savings
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Select defaultValue="month">
            <SelectTrigger className="w-40" data-testid="select-time-period">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" data-testid="button-export-pdf">
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline" data-testid="button-export-excel">
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="metric-card" data-testid="kpi-cost-savings">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Monthly Cost Savings
            </CardTitle>
            <DollarSign className="h-5 w-5 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              £{metrics?.costSavingsThisMonth?.toLocaleString() || 0}
            </div>
            <div className="flex items-center mt-2">
              <span className="text-sm font-medium text-green-600">+58%</span>
              <span className="text-sm text-muted-foreground ml-1">vs traditional</span>
            </div>
          </CardContent>
        </Card>

        <Card className="metric-card" data-testid="kpi-roi-payback">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              ROI Payback Period
            </CardTitle>
            <Target className="h-5 w-5 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">
              {roiPaybackMonths} months
            </div>
            <div className="flex items-center mt-2">
              <span className="text-sm font-medium text-green-600">-2.1</span>
              <span className="text-sm text-muted-foreground ml-1">months improvement</span>
            </div>
          </CardContent>
        </Card>

        <Card className="metric-card" data-testid="kpi-cycle-time">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Cycle Time Improvement
            </CardTitle>
            <Clock className="h-5 w-5 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">
              {cycleTimeImprovement}%
            </div>
            <div className="flex items-center mt-2">
              <span className="text-sm font-medium text-green-600">14d → 6d</span>
              <span className="text-sm text-muted-foreground ml-1">average</span>
            </div>
          </CardContent>
        </Card>

        <Card className="metric-card" data-testid="kpi-error-reduction">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Error Reduction
            </CardTitle>
            <TrendingUp className="h-5 w-5 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-600">
              {errorReduction}%
            </div>
            <div className="flex items-center mt-2">
              <span className="text-sm font-medium text-green-600">AI-driven</span>
              <span className="text-sm text-muted-foreground ml-1">quality improvement</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="cost-analysis" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="cost-analysis" data-testid="tab-cost-analysis">Cost Analysis</TabsTrigger>
          <TabsTrigger value="performance" data-testid="tab-performance">Performance Trends</TabsTrigger>
          <TabsTrigger value="throughput" data-testid="tab-throughput">Throughput</TabsTrigger>
          <TabsTrigger value="comparison" data-testid="tab-comparison">AI vs Traditional</TabsTrigger>
        </TabsList>

        <TabsContent value="cost-analysis" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <CostSavingsChart />
            </div>
            
            <Card data-testid="cost-breakdown">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-primary" />
                  Cost Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">VM Hosting</span>
                    </div>
                    <span className="text-sm font-medium">£45,870</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm">AI Processing</span>
                    </div>
                    <span className="text-sm font-medium">£12,340</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">Storage</span>
                    </div>
                    <span className="text-sm font-medium">£8,750</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                      <span className="text-sm">Network</span>
                    </div>
                    <span className="text-sm font-medium">£4,230</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex justify-between font-bold">
                    <span>Total Monthly</span>
                    <span>£71,190</span>
                  </div>
                  <div className="flex justify-between text-green-600 font-medium mt-1">
                    <span>AI Savings</span>
                    <span>-£{metrics?.costSavingsThisMonth?.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <PerformanceChart />
          
          <div className="grid gap-6 md:grid-cols-2">
            <Card data-testid="performance-metrics">
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{metrics?.successRate}%</div>
                    <div className="text-sm text-muted-foreground">Success Rate</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">99.7%</div>
                    <div className="text-sm text-muted-foreground">Uptime</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Avg Deployment Time</span>
                    <span className="text-sm font-medium">6.2 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Peak Throughput</span>
                    <span className="text-sm font-medium">25 apps/day</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">AI Response Time</span>
                    <span className="text-sm font-medium">1.2s</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="improvement-trends">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  Improvement Trends
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Deployment Speed</span>
                    <Badge className="status-badge-success">+60% faster</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Error Rate</span>
                    <Badge className="status-badge-success">-75% errors</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Resource Efficiency</span>
                    <Badge className="status-badge-success">+42% efficient</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">User Satisfaction</span>
                    <Badge className="status-badge-success">+38% improvement</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="throughput" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card data-testid="throughput-metrics">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Throughput Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary">20</div>
                  <div className="text-sm text-muted-foreground">Apps deployed per day</div>
                  <div className="text-xs text-green-600 mt-1">↑ {throughputIncrease}% from 15 apps/day</div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Daily Target</span>
                      <span className="text-sm font-medium">85%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Weekly Target</span>
                      <span className="text-sm font-medium">92%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: "92%" }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="lead-time-analysis">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-purple-500" />
                  Lead Time Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600">6</div>
                  <div className="text-sm text-muted-foreground">Average days to deploy</div>
                  <div className="text-xs text-green-600 mt-1">↓ {leadTimeImprovement}% from 14 days</div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Planning Phase</span>
                    <span className="text-sm font-medium">1.5 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Development</span>
                    <span className="text-sm font-medium">2.2 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Testing</span>
                    <span className="text-sm font-medium">1.8 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Deployment</span>
                    <span className="text-sm font-medium">0.5 days</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          <Card data-testid="ai-vs-traditional">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                AI-Driven vs Traditional Approach
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-4 text-green-600">AI-Driven Approach</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Cost per VM</span>
                      <span className="text-sm font-bold text-green-600">£19.15/hr</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Engineers Required</span>
                      <span className="text-sm font-bold text-green-600">20</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Deployment Time</span>
                      <span className="text-sm font-bold text-green-600">6 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Error Rate</span>
                      <span className="text-sm font-bold text-green-600">2.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Success Rate</span>
                      <span className="text-sm font-bold text-green-600">{metrics?.successRate}%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-4 text-red-600">Traditional Approach</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Cost per VM</span>
                      <span className="text-sm font-bold text-red-600">£45.87/hr</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Engineers Required</span>
                      <span className="text-sm font-bold text-red-600">60</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Deployment Time</span>
                      <span className="text-sm font-bold text-red-600">14 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Error Rate</span>
                      <span className="text-sm font-bold text-red-600">10%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Success Rate</span>
                      <span className="text-sm font-bold text-red-600">73%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <h5 className="font-medium text-green-800 dark:text-green-300 mb-2">Key Benefits of AI Approach:</h5>
                <ul className="text-sm text-green-700 dark:text-green-400 space-y-1">
                  <li>• 58% cost reduction per VM deployment</li>
                  <li>• 67% reduction in required engineering staff</li>
                  <li>• 57% faster deployment cycles</li>
                  <li>• 75% reduction in deployment errors</li>
                  <li>• {((metrics?.successRate || 0) - 73)}% improvement in success rate</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
