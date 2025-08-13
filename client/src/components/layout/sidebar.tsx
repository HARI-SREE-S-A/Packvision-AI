import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  LayoutDashboard,
  Package,
  Bot,
  Server,
  TrendingUp,
  Users,
  Settings,
  X,
  Brain,
  Activity,
  Zap,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isMobile: boolean;
}

const navigation = [
  {
    name: "Overview",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Applications",
    href: "/applications",
    icon: Package,
  },
  {
    name: "AI Control Center",
    href: "/ai-control",
    icon: Bot,
  },
  {
    name: "Infrastructure",
    href: "/infrastructure",
    icon: Server,
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: TrendingUp,
  },
  {
    name: "User Management",
    href: "/users",
    icon: Users,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar({ isOpen, onClose, isMobile }: SidebarProps) {
  const [location] = useLocation();

  const sidebarContent = (
    <>
      <div className="flex items-center justify-between p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">PackVision</h1>
            <p className="text-xs text-muted-foreground">AI-Driven Packaging</p>
          </div>
        </div>
        
        {isMobile && (
          <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-sidebar">
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            
            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 h-11",
                    isActive && "bg-primary text-primary-foreground shadow-sm"
                  )}
                  onClick={isMobile ? onClose : undefined}
                  data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Icon className="h-5 w-5" />
                  {item.name}
                </Button>
              </Link>
            );
          })}
        </div>

        <Separator className="my-6" />

        <div className="space-y-4">
          <h3 className="text-sm font-medium text-muted-foreground px-3">System Status</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between px-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm">AI Services</span>
              </div>
              <Activity className="h-4 w-4 text-green-500" />
            </div>
            
            <div className="flex items-center justify-between px-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm">Deployments</span>
              </div>
              <Zap className="h-4 w-4 text-green-500" />
            </div>
          </div>
        </div>
      </ScrollArea>
    </>
  );

  if (isMobile) {
    return (
      <>
        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="fixed inset-0 bg-black/50" onClick={onClose} />
            <div className="fixed left-0 top-0 h-full w-80 bg-card border-r border-border flex flex-col">
              {sidebarContent}
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="hidden lg:flex w-80 bg-card border-r border-border flex-col">
      {sidebarContent}
    </div>
  );
}
