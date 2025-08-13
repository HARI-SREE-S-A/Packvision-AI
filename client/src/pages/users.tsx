import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  UsersIcon,
  Plus,
  Search,
  Shield,
  Settings,
  MoreHorizontal,
  Edit,
  Trash2,
  Key,
  Clock,
  Activity,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "engineer" | "viewer";
  status: "active" | "inactive";
  lastActive: Date;
  applicationsManaged: number;
  avatar?: string;
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.johnson@packvision.com",
    role: "admin",
    status: "active",
    lastActive: new Date(Date.now() - 1800000), // 30 min ago
    applicationsManaged: 25,
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "michael.chen@packvision.com",
    role: "engineer",
    status: "active",
    lastActive: new Date(Date.now() - 3600000), // 1 hour ago
    applicationsManaged: 18,
  },
  {
    id: "3",
    name: "Emily Davis",
    email: "emily.davis@packvision.com",
    role: "engineer",
    status: "active",
    lastActive: new Date(Date.now() - 7200000), // 2 hours ago
    applicationsManaged: 22,
  },
  {
    id: "4",
    name: "Robert Wilson",
    email: "robert.wilson@packvision.com",
    role: "viewer",
    status: "active",
    lastActive: new Date(Date.now() - 14400000), // 4 hours ago
    applicationsManaged: 0,
  },
  {
    id: "5",
    name: "Lisa Rodriguez",
    email: "lisa.rodriguez@packvision.com",
    role: "engineer",
    status: "inactive",
    lastActive: new Date(Date.now() - 86400000), // 1 day ago
    applicationsManaged: 12,
  },
];

const auditLogs = [
  {
    id: "1",
    user: "Sarah Johnson",
    action: "Created application package",
    resource: "Adobe Reader DC",
    timestamp: new Date(Date.now() - 1800000),
    status: "success",
  },
  {
    id: "2",
    user: "Michael Chen",
    action: "Modified VM deployment",
    resource: "Office 365 Package",
    timestamp: new Date(Date.now() - 3600000),
    status: "success",
  },
  {
    id: "3",
    user: "Emily Davis",
    action: "Failed deployment attempt",
    resource: "SharePoint Online",
    timestamp: new Date(Date.now() - 5400000),
    status: "error",
  },
  {
    id: "4",
    user: "Robert Wilson",
    action: "Accessed analytics dashboard",
    resource: "Cost Analysis Report",
    timestamp: new Date(Date.now() - 7200000),
    status: "success",
  },
];

export default function Users() {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const formatLastActive = (date: Date) => {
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

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return <Badge className="status-badge-error">Admin</Badge>;
      case "engineer":
        return <Badge className="status-badge-info">Engineer</Badge>;
      case "viewer":
        return <Badge className="status-badge-warning">Viewer</Badge>;
      default:
        return <Badge variant="secondary">{role}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    return status === "active" 
      ? <Badge className="status-badge-success">Active</Badge>
      : <Badge className="status-badge-error">Inactive</Badge>;
  };

  const getActionIcon = (action: string, status: string) => {
    if (status === "error") return <AlertCircle className="h-4 w-4 text-red-500" />;
    return <CheckCircle className="h-4 w-4 text-green-500" />;
  };

  return (
    <div className="space-y-6" data-testid="users-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management & Security</h1>
          <p className="text-muted-foreground">
            Manage user access, roles, and monitor system activity
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" data-testid="button-bulk-actions">
            <Key className="h-4 w-4 mr-2" />
            API Keys
          </Button>
          <Button data-testid="button-add-user">
            <Plus className="h-4 w-4 mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* User Statistics */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Users
            </CardTitle>
            <UsersIcon className="h-5 w-5 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{mockUsers.length}</div>
            <p className="text-sm text-muted-foreground">Active accounts</p>
          </CardContent>
        </Card>

        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              AI-Augmented Engineers
            </CardTitle>
            <Shield className="h-5 w-5 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">20</div>
            <p className="text-sm text-muted-foreground">vs 60 traditional</p>
          </CardContent>
        </Card>

        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Sessions
            </CardTitle>
            <Activity className="h-5 w-5 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">12</div>
            <p className="text-sm text-muted-foreground">Current users online</p>
          </CardContent>
        </Card>

        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Security Score
            </CardTitle>
            <Shield className="h-5 w-5 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-600">98%</div>
            <p className="text-sm text-muted-foreground">SOC 2 compliant</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="users" data-testid="tab-users">User Management</TabsTrigger>
          <TabsTrigger value="roles" data-testid="tab-roles">Roles & Permissions</TabsTrigger>
          <TabsTrigger value="audit" data-testid="tab-audit">Audit Trail</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                    data-testid="input-search-users"
                  />
                </div>

                <Select value={roleFilter} onValueChange={setRoleFilter}>
                  <SelectTrigger className="w-40" data-testid="select-role-filter">
                    <SelectValue placeholder="All Roles" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="engineer">Engineer</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Users Table */}
          <Card data-testid="users-table">
            <CardHeader>
              <CardTitle>Users ({filteredUsers.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Active</TableHead>
                      <TableHead>Apps Managed</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id} data-testid={`user-row-${user.id}`}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={user.avatar} />
                              <AvatarFallback>
                                {user.name.split(" ").map(n => n[0]).join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{user.name}</div>
                              <div className="text-sm text-muted-foreground">{user.email}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {getRoleBadge(user.role)}
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(user.status)}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {formatLastActive(user.lastActive)}
                        </TableCell>
                        <TableCell>
                          <span className="font-medium">{user.applicationsManaged}</span>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" data-testid={`menu-${user.id}`}>
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem data-testid={`edit-${user.id}`}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit User
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid={`permissions-${user.id}`}>
                                <Shield className="mr-2 h-4 w-4" />
                                Permissions
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem 
                                className="text-red-600"
                                data-testid={`delete-${user.id}`}
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Remove User
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            <Card data-testid="admin-role">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-red-500" />
                  Administrator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm text-muted-foreground">
                  Full system access and user management capabilities
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Permissions:</div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Manage all applications</li>
                    <li>• Configure AI automation</li>
                    <li>• User & role management</li>
                    <li>• System settings</li>
                    <li>• Audit trail access</li>
                  </ul>
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="text-sm font-medium">Users: 1</div>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="engineer-role">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-blue-500" />
                  Engineer
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm text-muted-foreground">
                  Application packaging and deployment management
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Permissions:</div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Create & modify applications</li>
                    <li>• Deploy to VMs</li>
                    <li>• View analytics</li>
                    <li>• AI assistant access</li>
                    <li>• Infrastructure monitoring</li>
                  </ul>
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="text-sm font-medium">Users: 3</div>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="viewer-role">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UsersIcon className="h-5 w-5 text-green-500" />
                  Viewer
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm text-muted-foreground">
                  Read-only access to dashboards and reports
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Permissions:</div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• View dashboards</li>
                    <li>• Access reports</li>
                    <li>• Monitor deployments</li>
                    <li>• Basic AI chat access</li>
                  </ul>
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="text-sm font-medium">Users: 1</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card data-testid="compliance-status">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                Compliance Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-medium">SOC 2 Type II</span>
                  </div>
                  <Badge className="status-badge-success">Compliant</Badge>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-medium">GDPR</span>
                  </div>
                  <Badge className="status-badge-success">Compliant</Badge>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-blue-600" />
                    <span className="font-medium">ISO 27001</span>
                  </div>
                  <Badge className="status-badge-info">In Progress</Badge>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-medium">HIPAA</span>
                  </div>
                  <Badge className="status-badge-success">Compliant</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-6">
          <Card data-testid="audit-trail">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Audit Trail
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {auditLogs.map((log) => (
                  <div 
                    key={log.id}
                    className="flex items-start gap-3 p-4 rounded-lg border border-border/50 hover:border-border transition-colors"
                    data-testid={`audit-${log.id}`}
                  >
                    {getActionIcon(log.action, log.status)}
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{log.user}</span>
                        <span className="text-sm text-muted-foreground">{log.action}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Resource: {log.resource}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {formatLastActive(log.timestamp)}
                      </div>
                    </div>
                    
                    <Badge 
                      className={log.status === "success" ? "status-badge-success" : "status-badge-error"}
                      variant="secondary"
                    >
                      {log.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
