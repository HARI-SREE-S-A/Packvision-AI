import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Clock, Package, CheckCircle, AlertCircle, XCircle } from "lucide-react";

interface ActivityItem {
  id: string;
  type: "deployment" | "package" | "ai_action" | "alert";
  message: string;
  timestamp: Date;
  status: "success" | "warning" | "error" | "info";
}

const mockActivities: ActivityItem[] = [
  {
    id: "1",
    type: "deployment",
    message: "Adobe Reader DC deployment completed on 15,000 VMs",
    timestamp: new Date(Date.now() - 1800000), // 30 min ago
    status: "success",
  },
  {
    id: "2",
    type: "ai_action",
    message: "AI automatically resolved Office 365 dependency conflict",
    timestamp: new Date(Date.now() - 3600000), // 1 hour ago
    status: "success",
  },
  {
    id: "3",
    type: "package",
    message: "New package request: Zoom Client v5.16.10",
    timestamp: new Date(Date.now() - 5400000), // 1.5 hours ago
    status: "info",
  },
  {
    id: "4",
    type: "alert",
    message: "SharePoint Online deployment failed on 3,200 VMs",
    timestamp: new Date(Date.now() - 7200000), // 2 hours ago
    status: "error",
  },
  {
    id: "5",
    type: "deployment",
    message: "Google Chrome updated across 78,000 VMs",
    timestamp: new Date(Date.now() - 10800000), // 3 hours ago
    status: "success",
  },
];

const getActivityIcon = (type: ActivityItem["type"]) => {
  switch (type) {
    case "deployment":
      return Package;
    case "package":
      return Package;
    case "ai_action":
      return CheckCircle;
    case "alert":
      return AlertCircle;
    default:
      return Clock;
  }
};

const getStatusColor = (status: ActivityItem["status"]) => {
  switch (status) {
    case "success":
      return "status-badge-success";
    case "warning":
      return "status-badge-warning";
    case "error":
      return "status-badge-error";
    default:
      return "status-badge-info";
  }
};

export default function ActivityFeed() {
  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / 60000);
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ago`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d ago`;
    }
  };

  return (
    <Card className="h-full" data-testid="activity-feed">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          Recent Activities
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-80">
          <div className="space-y-4 p-6">
            {mockActivities.map((activity) => {
              const Icon = getActivityIcon(activity.type);
              return (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  data-testid={`activity-${activity.id}`}
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      {activity.message}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">
                        {formatTimeAgo(activity.timestamp)}
                      </span>
                      <Badge
                        className={`text-xs ${getStatusColor(activity.status)}`}
                        variant="secondary"
                      >
                        {activity.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
