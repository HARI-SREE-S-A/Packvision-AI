import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  MoreHorizontal, 
  Play, 
  Pause, 
  RotateCcw, 
  Trash2, 
  Eye,
  ArrowUpDown,
  Server,
} from "lucide-react";
import type { Application } from "@shared/schema";

interface ApplicationTableProps {
  applications: Application[];
  isLoading: boolean;
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "completed":
      return <Badge className="status-badge-success">Completed</Badge>;
    case "in-progress":
      return <Badge className="status-badge-info">In Progress</Badge>;
    case "pending":
      return <Badge className="status-badge-warning">Pending</Badge>;
    case "failed":
      return <Badge className="status-badge-error">Failed</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

const getAiConfidenceColor = (score: number | null | undefined) => {
  if (!score) return "text-gray-400";
  if (score >= 90) return "text-green-600";
  if (score >= 70) return "text-yellow-600";
  return "text-red-600";
};

export default function ApplicationTable({ applications, isLoading }: ApplicationTableProps) {
  const [selectedApps, setSelectedApps] = useState<string[]>([]);
  const [sortField, setSortField] = useState<keyof Application>("updatedAt");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedApps(applications.map(app => app.id));
    } else {
      setSelectedApps([]);
    }
  };

  const handleSelectApp = (appId: string, checked: boolean) => {
    if (checked) {
      setSelectedApps(prev => [...prev, appId]);
    } else {
      setSelectedApps(prev => prev.filter(id => id !== appId));
    }
  };

  const handleSort = (field: keyof Application) => {
    if (field === sortField) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedApplications = [...applications].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    
    if (aValue == null && bValue == null) return 0;
    if (aValue == null) return sortDirection === "asc" ? -1 : 1;
    if (bValue == null) return sortDirection === "asc" ? 1 : -1;

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortDirection === "asc" 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    if (typeof aValue === "number" && typeof bValue === "number") {
      return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
    }

    if (aValue instanceof Date && bValue instanceof Date) {
      return sortDirection === "asc" 
        ? aValue.getTime() - bValue.getTime()
        : bValue.getTime() - aValue.getTime();
    }

    return 0;
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center space-x-4 p-4 rounded-lg border">
                <Skeleton className="h-4 w-4" />
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-6 w-16" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="applications-table">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Applications ({applications.length})</CardTitle>
          {selectedApps.length > 0 && (
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{selectedApps.length} selected</Badge>
              <Button variant="outline" size="sm" data-testid="button-bulk-deploy">
                <Play className="h-4 w-4 mr-1" />
                Deploy
              </Button>
              <Button variant="outline" size="sm" data-testid="button-bulk-pause">
                <Pause className="h-4 w-4 mr-1" />
                Pause
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedApps.length === applications.length && applications.length > 0}
                    onCheckedChange={handleSelectAll}
                    data-testid="checkbox-select-all"
                  />
                </TableHead>
                <TableHead>
                  <Button
                    variant="ghost"
                    onClick={() => handleSort("name")}
                    className="h-auto p-0 font-medium"
                    data-testid="sort-name"
                  >
                    Application Name
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>Version</TableHead>
                <TableHead>
                  <Button
                    variant="ghost"
                    onClick={() => handleSort("status")}
                    className="h-auto p-0 font-medium"
                    data-testid="sort-status"
                  >
                    Status
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>Deployment Progress</TableHead>
                <TableHead>AI Confidence</TableHead>
                <TableHead>VM Count</TableHead>
                <TableHead>
                  <Button
                    variant="ghost"
                    onClick={() => handleSort("updatedAt")}
                    className="h-auto p-0 font-medium"
                    data-testid="sort-updated"
                  >
                    Last Updated
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedApplications.map((app) => (
                <TableRow key={app.id} data-testid={`app-row-${app.id}`}>
                  <TableCell>
                    <Checkbox
                      checked={selectedApps.includes(app.id)}
                      onCheckedChange={(checked) => handleSelectApp(app.id, checked as boolean)}
                      data-testid={`checkbox-${app.id}`}
                    />
                  </TableCell>
                  <TableCell className="font-medium">
                    {app.name}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    v{app.version}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(app.status)}
                  </TableCell>
                  <TableCell>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>{app.deploymentProgress || 0}%</span>
                      </div>
                      <Progress value={app.deploymentProgress || 0} className="h-2" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`font-medium ${getAiConfidenceColor(app.aiConfidenceScore)}`}>
                      {app.aiConfidenceScore || "N/A"}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Server className="h-4 w-4 text-muted-foreground" />
                      <span>{(app.vmCount || 0).toLocaleString()}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {app.updatedAt ? new Date(app.updatedAt).toLocaleDateString() : "N/A"}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" data-testid={`menu-${app.id}`}>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem data-testid={`view-${app.id}`}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem data-testid={`deploy-${app.id}`}>
                          <Play className="mr-2 h-4 w-4" />
                          Deploy
                        </DropdownMenuItem>
                        <DropdownMenuItem data-testid={`restart-${app.id}`}>
                          <RotateCcw className="mr-2 h-4 w-4" />
                          Restart
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          className="text-red-600"
                          data-testid={`delete-${app.id}`}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {applications.length === 0 && (
            <div className="text-center py-12">
              <div className="text-muted-foreground">
                <div className="mx-auto h-12 w-12 mb-4" />
                <h3 className="text-lg font-medium">No applications found</h3>
                <p>Get started by creating your first application package.</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
