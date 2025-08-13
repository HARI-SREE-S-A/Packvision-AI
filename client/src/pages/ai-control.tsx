import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Bot,
  Brain,
  Zap,
  Settings,
  Activity,
  TrendingUp,
  Clock,
  DollarSign,
  Shield,
  GitBranch,
  Package,
  TestTube,
  Calendar,
} from "lucide-react";

export default function AiControl() {
  const { data: automations, isLoading } = useQuery({
    queryKey: ["/api/ai-automations"],
    queryFn: () => api.aiAutomations.getAll(),
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Automation Control Center</h1>
          <p className="text-muted-foreground">
            Monitor and configure AI-powered automation systems
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-32" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const azureOpenAI = automations?.find((a: any) => a.type === "azure-openai");
  const githubCopilot = automations?.find((a: any) => a.type === "github-copilot");

  return (
    <div className="space-y-6" data-testid="ai-control-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Automation Control Center</h1>
          <p className="text-muted-foreground">
            Monitor and configure AI-powered automation systems
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" data-testid="button-workflow-designer">
            <GitBranch className="h-4 w-4 mr-2" />
            Workflow Designer
          </Button>
          <Button data-testid="button-ai-settings">
            <Settings className="h-4 w-4 mr-2" />
            AI Settings
          </Button>
        </div>
      </div>

      {/* AI Services Status */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card data-testid="azure-openai-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  Azure OpenAI
                  <Badge className="status-badge-success">Active</Badge>
                </div>
                <div className="text-sm text-muted-foreground font-normal">
                  GPT-4 Integration
                </div>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-muted-foreground">Success Rate</div>
                <div className="text-2xl font-bold text-green-600">98.5%</div>
              </div>
              <div>
                <div className="text-muted-foreground">Requests Today</div>
                <div className="text-2xl font-bold">2,847</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>API Usage</span>
                <span>73%</span>
              </div>
              <Progress value={73} />
            </div>

            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Last Run: 5 minutes ago</span>
              <span>Avg Response: 1.2s</span>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="github-copilot-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center">
                <GitBranch className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  GitHub Copilot
                  <Badge className="status-badge-success">Active</Badge>
                </div>
                <div className="text-sm text-muted-foreground font-normal">
                  Code Generation
                </div>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-muted-foreground">Code Quality</div>
                <div className="text-2xl font-bold text-blue-600">96%</div>
              </div>
              <div>
                <div className="text-muted-foreground">Lines Generated</div>
                <div className="text-2xl font-bold">15.2K</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Integration Health</span>
                <span>94%</span>
              </div>
              <Progress value={94} />
            </div>

            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Active Sessions: 12</span>
              <span>Suggestions: 523</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Model Performance */}
      <Card data-testid="ai-performance-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            AI Model Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-4">
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-600">94.2%</div>
              <div className="text-sm text-muted-foreground">Accuracy Score</div>
            </div>
            
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-600">1.2s</div>
              <div className="text-sm text-muted-foreground">Avg Processing Time</div>
            </div>
            
            <div className="text-center p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
              <DollarSign className="h-8 w-8 text-amber-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-amber-600">£0.12</div>
              <div className="text-sm text-muted-foreground">Cost per Operation</div>
            </div>
            
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <Zap className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-600">847</div>
              <div className="text-sm text-muted-foreground">Operations Today</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Feature Controls */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card data-testid="ai-features-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              AI Feature Controls
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Package className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="font-medium">Auto-Packaging</div>
                  <div className="text-sm text-muted-foreground">
                    Automatically package applications using AI analysis
                  </div>
                </div>
              </div>
              <Switch defaultChecked data-testid="toggle-auto-packaging" />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TestTube className="h-5 w-5 text-green-500" />
                <div>
                  <div className="font-medium">Smart Testing</div>
                  <div className="text-sm text-muted-foreground">
                    AI-powered testing and validation
                  </div>
                </div>
              </div>
              <Switch defaultChecked data-testid="toggle-smart-testing" />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-purple-500" />
                <div>
                  <div className="font-medium">Predictive Scheduling</div>
                  <div className="text-sm text-muted-foreground">
                    Optimize deployment timing using AI predictions
                  </div>
                </div>
              </div>
              <Switch data-testid="toggle-predictive-scheduling" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="ai-logs-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              AI Decision Logs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-3 rounded-lg border border-border/50">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium">Office 365 Dependency Resolution</div>
                  <Badge className="status-badge-success">Success</Badge>
                </div>
                <div className="text-sm text-muted-foreground mb-2">
                  AI identified and resolved .NET Framework dependency conflict
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Confidence: 94%</span>
                  <span>2 hours ago</span>
                </div>
              </div>

              <div className="p-3 rounded-lg border border-border/50">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium">Adobe Reader Optimization</div>
                  <Badge className="status-badge-info">Processing</Badge>
                </div>
                <div className="text-sm text-muted-foreground mb-2">
                  AI analyzing optimal deployment strategy for 15K VMs
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Confidence: 88%</span>
                  <span>5 minutes ago</span>
                </div>
              </div>

              <div className="p-3 rounded-lg border border-border/50">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium">Chrome Update Analysis</div>
                  <Badge className="status-badge-success">Completed</Badge>
                </div>
                <div className="text-sm text-muted-foreground mb-2">
                  AI recommended staged rollout to minimize impact
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Confidence: 96%</span>
                  <span>1 day ago</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
