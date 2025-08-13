import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, Users } from "lucide-react";

interface DeploymentStatusProps {
  className?: string;
}

const activeDeployments = [
  {
    id: "1",
    name: "Microsoft Office 365",
    version: "16.0.17328.20184",
    progress: 75,
    targetVms: 45000,
    completedVms: 33750,
    eta: "2h 15m",
    status: "in-progress" as const,
  },
  {
    id: "2",
    name: "Adobe Creative Suite",
    version: "2024.1.0",
    progress: 92,
    targetVms: 8500,
    completedVms: 7820,
    eta: "25m",
    status: "in-progress" as const,
  },
  {
    id: "3",
    name: "Zoom Client",
    version: "5.16.10.26186",
    progress: 0,
    targetVms: 12000,
    completedVms: 0,
    eta: "Queued",
    status: "queued" as const,
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "in-progress":
      return "status-badge-info";
    case "queued":
      return "status-badge-warning";
    case "completed":
      return "status-badge-success";
    default:
      return "status-badge-info";
  }
};

export default function DeploymentStatus({ className }: DeploymentStatusProps) {
  return (
    <Card className={className} data-testid="deployment-status">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Play className="h-5 w-5 text-primary" />
          Live Deployments
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {activeDeployments.map((deployment) => (
            <div 
              key={deployment.id} 
              className="space-y-3 p-4 rounded-lg border border-border/50 hover:border-border transition-colors"
              data-testid={`deployment-${deployment.id}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-foreground">
                    {deployment.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    v{deployment.version}
                  </p>
                </div>
                <Badge 
                  className={getStatusColor(deployment.status)}
                  variant="secondary"
                >
                  {deployment.status === "in-progress" ? "Deploying" : "Queued"}
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{deployment.progress}%</span>
                </div>
                <Progress 
                  value={deployment.progress} 
                  className="h-2"
                  data-testid={`progress-${deployment.id}`}
                />
              </div>

              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{deployment.completedVms.toLocaleString()}/{deployment.targetVms.toLocaleString()} VMs</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>ETA: {deployment.eta}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
