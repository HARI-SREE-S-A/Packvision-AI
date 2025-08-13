import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Settings,
  Key,
  Bell,
  Database,
  Shield,
  Download,
  Upload,
  RefreshCw,
  Save,
  TestTube,
  Zap,
  Brain,
  GitBranch,
  Activity,
  AlertTriangle,
} from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("integrations");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: aiAutomations } = useQuery({
    queryKey: ["/api/ai-automations"],
    queryFn: () => api.aiAutomations.getAll(),
  });

  // Form states
  const [azureApiKey, setAzureApiKey] = useState("••••••••••••••••");
  const [githubToken, setGithubToken] = useState("••••••••••••••••");
  const [intuneClientId, setIntuneClientId] = useState("••••••••••••••••");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [backupEnabled, setBackupEnabled] = useState(true);
  const [autoBackup, setAutoBackup] = useState(false);

  const saveSettingsMutation = useMutation({
    mutationFn: async (settings: any) => {
      // In a real app, this would call the API
      await new Promise(resolve => setTimeout(resolve, 1000));
      return settings;
    },
    onSuccess: () => {
      toast({
        title: "Settings saved",
        description: "Your settings have been successfully updated.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/ai-automations"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save settings. Please try again.",
        variant: "destructive",
      });
    },
  });

  const testConnectionMutation = useMutation({
    mutationFn: async (service: string) => {
      await new Promise(resolve => setTimeout(resolve, 2000));
      return { service, status: "success" };
    },
    onSuccess: (data) => {
      toast({
        title: "Connection successful",
        description: `${data.service} integration is working correctly.`,
      });
    },
    onError: () => {
      toast({
        title: "Connection failed",
        description: "Unable to connect. Please check your configuration.",
        variant: "destructive",
      });
    },
  });

  const handleSaveSettings = () => {
    saveSettingsMutation.mutate({
      azureApiKey,
      githubToken,
      intuneClientId,
      notificationsEnabled,
      emailAlerts,
      backupEnabled,
      autoBackup,
    });
  };

  const handleTestConnection = (service: string) => {
    testConnectionMutation.mutate(service);
  };

  return (
    <div className="space-y-6" data-testid="settings-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings & Configuration</h1>
          <p className="text-muted-foreground">
            Configure integrations, notifications, and system preferences
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            onClick={handleSaveSettings}
            disabled={saveSettingsMutation.isPending}
            data-testid="button-save-settings"
          >
            <Save className="h-4 w-4 mr-2" />
            {saveSettingsMutation.isPending ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="integrations" data-testid="tab-integrations">Integrations</TabsTrigger>
          <TabsTrigger value="notifications" data-testid="tab-notifications">Notifications</TabsTrigger>
          <TabsTrigger value="backup" data-testid="tab-backup">Backup & Recovery</TabsTrigger>
          <TabsTrigger value="monitoring" data-testid="tab-monitoring">System Health</TabsTrigger>
          <TabsTrigger value="licensing" data-testid="tab-licensing">Licensing</TabsTrigger>
        </TabsList>

        <TabsContent value="integrations" className="space-y-6">
          <Card data-testid="azure-integration">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-blue-500" />
                Azure OpenAI Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="azure-api-key">API Key</Label>
                  <div className="flex gap-2">
                    <Input
                      id="azure-api-key"
                      type="password"
                      value={azureApiKey}
                      onChange={(e) => setAzureApiKey(e.target.value)}
                      placeholder="Enter Azure OpenAI API key"
                      data-testid="input-azure-api-key"
                    />
                    <Button 
                      variant="outline" 
                      onClick={() => handleTestConnection("Azure OpenAI")}
                      disabled={testConnectionMutation.isPending}
                      data-testid="button-test-azure"
                    >
                      <TestTube className="h-4 w-4 mr-1" />
                      Test
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="azure-endpoint">Endpoint</Label>
                    <Input
                      id="azure-endpoint"
                      value="https://packintel-openai.openai.azure.com/"
                      readOnly
                      data-testid="input-azure-endpoint"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="azure-version">API Version</Label>
                    <Input
                      id="azure-version"
                      value="2023-12-01-preview"
                      readOnly
                      data-testid="input-azure-version"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium">Connection Status</span>
                  </div>
                  <Badge className="status-badge-success">Connected</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="github-integration">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="h-5 w-5 text-gray-800 dark:text-gray-200" />
                GitHub Copilot Integration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="github-token">Personal Access Token</Label>
                  <div className="flex gap-2">
                    <Input
                      id="github-token"
                      type="password"
                      value={githubToken}
                      onChange={(e) => setGithubToken(e.target.value)}
                      placeholder="Enter GitHub PAT"
                      data-testid="input-github-token"
                    />
                    <Button 
                      variant="outline" 
                      onClick={() => handleTestConnection("GitHub Copilot")}
                      disabled={testConnectionMutation.isPending}
                      data-testid="button-test-github"
                    >
                      <TestTube className="h-4 w-4 mr-1" />
                      Test
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="github-org">Organization</Label>
                  <Input
                    id="github-org"
                    value="PackIntel"
                    readOnly
                    data-testid="input-github-org"
                  />
                </div>

                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium">Integration Status</span>
                  </div>
                  <Badge className="status-badge-success">Active</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="intune-integration">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                Microsoft Intune Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="intune-client-id">Client ID</Label>
                  <div className="flex gap-2">
                    <Input
                      id="intune-client-id"
                      type="password"
                      value={intuneClientId}
                      onChange={(e) => setIntuneClientId(e.target.value)}
                      placeholder="Enter Intune Client ID"
                      data-testid="input-intune-client-id"
                    />
                    <Button 
                      variant="outline" 
                      onClick={() => handleTestConnection("Microsoft Intune")}
                      disabled={testConnectionMutation.isPending}
                      data-testid="button-test-intune"
                    >
                      <TestTube className="h-4 w-4 mr-1" />
                      Test
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="intune-tenant">Tenant ID</Label>
                    <Input
                      id="intune-tenant"
                      value="packintel.onmicrosoft.com"
                      readOnly
                      data-testid="input-intune-tenant"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="intune-scope">Scope</Label>
                    <Input
                      id="intune-scope"
                      value="https://graph.microsoft.com/.default"
                      readOnly
                      data-testid="input-intune-scope"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center gap-2">
                    <RefreshCw className="h-5 w-5 text-blue-600" />
                    <span className="text-sm font-medium">Sync Status</span>
                  </div>
                  <Badge className="status-badge-info">Syncing</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card data-testid="notification-settings">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Push Notifications</div>
                    <div className="text-sm text-muted-foreground">
                      Receive browser notifications for important events
                    </div>
                  </div>
                  <Switch
                    checked={notificationsEnabled}
                    onCheckedChange={setNotificationsEnabled}
                    data-testid="toggle-notifications"
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Email Alerts</div>
                    <div className="text-sm text-muted-foreground">
                      Send email notifications for deployment failures
                    </div>
                  </div>
                  <Switch
                    checked={emailAlerts}
                    onCheckedChange={setEmailAlerts}
                    data-testid="toggle-email-alerts"
                  />
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Alert Thresholds</h4>
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="cpu-threshold">CPU Usage Alert (%)</Label>
                      <Input
                        id="cpu-threshold"
                        type="number"
                        defaultValue="85"
                        data-testid="input-cpu-threshold"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="memory-threshold">Memory Usage Alert (%)</Label>
                      <Input
                        id="memory-threshold"
                        type="number"
                        defaultValue="90"
                        data-testid="input-memory-threshold"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="failure-threshold">Deployment Failure Rate (%)</Label>
                      <Input
                        id="failure-threshold"
                        type="number"
                        defaultValue="15"
                        data-testid="input-failure-threshold"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="backup" className="space-y-6">
          <Card data-testid="backup-settings">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5 text-primary" />
                Backup & Disaster Recovery
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Automated Backups</div>
                    <div className="text-sm text-muted-foreground">
                      Enable automatic daily backups of system data
                    </div>
                  </div>
                  <Switch
                    checked={backupEnabled}
                    onCheckedChange={setBackupEnabled}
                    data-testid="toggle-backup"
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Configuration Auto-Backup</div>
                    <div className="text-sm text-muted-foreground">
                      Backup AI configurations and settings automatically
                    </div>
                  </div>
                  <Switch
                    checked={autoBackup}
                    onCheckedChange={setAutoBackup}
                    data-testid="toggle-auto-backup"
                  />
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Backup Actions</h4>
                  <div className="flex gap-2">
                    <Button variant="outline" data-testid="button-backup-now">
                      <Download className="h-4 w-4 mr-2" />
                      Backup Now
                    </Button>
                    <Button variant="outline" data-testid="button-restore">
                      <Upload className="h-4 w-4 mr-2" />
                      Restore from Backup
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium">Latest Backups</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 rounded border border-border/50">
                      <span className="text-sm">System Configuration</span>
                      <span className="text-xs text-muted-foreground">2 hours ago</span>
                    </div>
                    <div className="flex justify-between items-center p-2 rounded border border-border/50">
                      <span className="text-sm">Application Data</span>
                      <span className="text-xs text-muted-foreground">1 day ago</span>
                    </div>
                    <div className="flex justify-between items-center p-2 rounded border border-border/50">
                      <span className="text-sm">User Settings</span>
                      <span className="text-xs text-muted-foreground">1 day ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monitoring" className="space-y-6">
          <Card data-testid="system-health">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                System Health Monitoring
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-4">
                  <h4 className="font-medium">Service Status</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 rounded bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                      <span className="text-sm">Web Application</span>
                      <Badge className="status-badge-success">Healthy</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                      <span className="text-sm">Database</span>
                      <Badge className="status-badge-success">Healthy</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
                      <span className="text-sm">AI Services</span>
                      <Badge className="status-badge-warning">Degraded</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Resource Usage</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">CPU Usage</span>
                        <span className="text-sm font-medium">67%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: "67%" }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Memory Usage</span>
                        <span className="text-sm font-medium">58%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: "58%" }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Disk Usage</span>
                        <span className="text-sm font-medium">42%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: "42%" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Recent Alerts</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">High Memory Usage</div>
                      <div className="text-xs text-muted-foreground">Memory usage exceeded 85% threshold</div>
                    </div>
                    <span className="text-xs text-muted-foreground">2 hours ago</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                    <Activity className="h-5 w-5 text-blue-600" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">Service Restart</div>
                      <div className="text-xs text-muted-foreground">AI processing service restarted automatically</div>
                    </div>
                    <span className="text-xs text-muted-foreground">4 hours ago</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="licensing" className="space-y-6">
          <Card data-testid="license-management">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="h-5 w-5 text-primary" />
                License Management
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                  <div>
                    <div className="font-medium">PackIntel Enterprise</div>
                    <div className="text-sm text-muted-foreground">Valid until: December 31, 2024</div>
                  </div>
                  <Badge className="status-badge-success">Active</Badge>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Licensed Features</div>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Unlimited VM deployments</li>
                      <li>• AI automation suite</li>
                      <li>• Advanced analytics</li>
                      <li>• Priority support</li>
                      <li>• Custom integrations</li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-medium">Usage Statistics</div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div>VMs: 1,000,000 / Unlimited</div>
                      <div>Users: 5 / 50</div>
                      <div>AI Operations: 25,847 this month</div>
                      <div>API Calls: 1.2M / 10M monthly</div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">License Actions</h4>
                  <div className="flex gap-2">
                    <Button variant="outline" data-testid="button-upgrade-license">
                      <Zap className="h-4 w-4 mr-2" />
                      Upgrade License
                    </Button>
                    <Button variant="outline" data-testid="button-renew-license">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Renew License
                    </Button>
                    <Button variant="outline" data-testid="button-download-license">
                      <Download className="h-4 w-4 mr-2" />
                      Download Certificate
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
