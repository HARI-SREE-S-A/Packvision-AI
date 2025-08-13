import { type User, type InsertUser, type Application, type InsertApplication, type VmInstance, type InsertVmInstance, type AiAutomation, type InsertAiAutomation, type DeploymentLog, type InsertDeploymentLog } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Application methods
  getApplications(): Promise<Application[]>;
  getApplication(id: string): Promise<Application | undefined>;
  createApplication(app: InsertApplication): Promise<Application>;
  updateApplication(id: string, updates: Partial<Application>): Promise<Application | undefined>;

  // VM Instance methods
  getVmInstances(): Promise<VmInstance[]>;
  getVmInstancesByApplication(applicationId: string): Promise<VmInstance[]>;
  createVmInstance(vm: InsertVmInstance): Promise<VmInstance>;

  // AI Automation methods
  getAiAutomations(): Promise<AiAutomation[]>;
  getAiAutomation(id: string): Promise<AiAutomation | undefined>;
  createAiAutomation(automation: InsertAiAutomation): Promise<AiAutomation>;
  updateAiAutomation(id: string, updates: Partial<AiAutomation>): Promise<AiAutomation | undefined>;

  // Deployment Log methods
  getDeploymentLogs(applicationId?: string): Promise<DeploymentLog[]>;
  createDeploymentLog(log: InsertDeploymentLog): Promise<DeploymentLog>;

  // Dashboard metrics
  getDashboardMetrics(): Promise<{
    activeVms: number;
    applicationsPackagedToday: number;
    successRate: number;
    costSavingsThisMonth: number;
    totalApplications: number;
    totalVms: number;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private applications: Map<string, Application>;
  private vmInstances: Map<string, VmInstance>;
  private aiAutomations: Map<string, AiAutomation>;
  private deploymentLogs: Map<string, DeploymentLog>;

  constructor() {
    this.users = new Map();
    this.applications = new Map();
    this.vmInstances = new Map();
    this.aiAutomations = new Map();
    this.deploymentLogs = new Map();
    
    this.seedData();
  }

  private seedData() {
    // Create default admin user
    const adminId = randomUUID();
    const admin: User = {
      id: adminId,
      username: "admin",
      password: "admin123", // In production, this should be hashed
      email: "admin@packintel.com",
      role: "admin",
      createdAt: new Date(),
    };
    this.users.set(adminId, admin);

    // Seed AI Automations
    const azureOpenAI: AiAutomation = {
      id: randomUUID(),
      name: "Azure OpenAI",
      type: "azure-openai",
      status: "enabled",
      config: { apiVersion: "2023-12-01-preview", model: "gpt-4" },
      lastRun: new Date(Date.now() - 3600000), // 1 hour ago
      successCount: 847,
      errorCount: 12,
    };
    this.aiAutomations.set(azureOpenAI.id, azureOpenAI);

    const githubCopilot: AiAutomation = {
      id: randomUUID(),
      name: "GitHub Copilot",
      type: "github-copilot",
      status: "enabled",
      config: { integration: "active" },
      lastRun: new Date(Date.now() - 1800000), // 30 minutes ago
      successCount: 523,
      errorCount: 5,
    };
    this.aiAutomations.set(githubCopilot.id, githubCopilot);

    // Seed sample applications
    const sampleApps = [
      { name: "Adobe Reader DC", version: "2023.008.20533", status: "completed", progress: 100, confidence: 95, vmCount: 15000 },
      { name: "Microsoft Office 365", version: "16.0.17328.20184", status: "in-progress", progress: 75, confidence: 88, vmCount: 45000 },
      { name: "Google Chrome", version: "120.0.6099.199", status: "completed", progress: 100, confidence: 92, vmCount: 78000 },
      { name: "SharePoint Online", version: "2023.12", status: "failed", progress: 45, confidence: 67, vmCount: 12000 },
      { name: "Zoom Client", version: "5.16.10.26186", status: "pending", progress: 0, confidence: 85, vmCount: 0 },
    ];

    sampleApps.forEach(app => {
      const appId = randomUUID();
      const application: Application = {
        id: appId,
        name: app.name,
        version: app.version,
        status: app.status,
        deploymentProgress: app.progress,
        aiConfidenceScore: app.confidence,
        vmCount: app.vmCount,
        packagedBy: adminId,
        createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), // Random time in last 7 days
        updatedAt: new Date(),
      };
      this.applications.set(appId, application);
    });

    // Seed VM instances for different regions
    const regions = ['uk-south', 'uk-west'];
    const totalVms = 1000000;
    
    for (let i = 0; i < Math.min(100, totalVms); i++) { // Only create 100 sample VMs for performance
      const vmId = randomUUID();
      const region = regions[i % 2];
      const vm: VmInstance = {
        id: vmId,
        name: `vm-${region}-${String(i + 1).padStart(6, '0')}`,
        region,
        status: ['running', 'stopped', 'deploying'][Math.floor(Math.random() * 3)],
        cpuUsage: Math.floor(Math.random() * 100),
        memoryUsage: Math.floor(Math.random() * 100),
        cost: region === 'uk-south' ? 4587 : 1915, // pence per hour (£45.87 vs £19.15)
        applicationId: Array.from(this.applications.keys())[Math.floor(Math.random() * this.applications.size)],
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      };
      this.vmInstances.set(vmId, vm);
    }
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      role: insertUser.role || 'viewer',
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  // Application methods
  async getApplications(): Promise<Application[]> {
    return Array.from(this.applications.values()).sort((a, b) => 
      (b.updatedAt?.getTime() || 0) - (a.updatedAt?.getTime() || 0)
    );
  }

  async getApplication(id: string): Promise<Application | undefined> {
    return this.applications.get(id);
  }

  async createApplication(insertApp: InsertApplication): Promise<Application> {
    const id = randomUUID();
    const app: Application = {
      ...insertApp,
      id,
      deploymentProgress: insertApp.deploymentProgress ?? null,
      aiConfidenceScore: insertApp.aiConfidenceScore ?? null,
      vmCount: insertApp.vmCount ?? null,
      createdAt: new Date(),
      updatedAt: new Date(),
      packagedBy: Array.from(this.users.keys())[0], // Default to first user
    };
    this.applications.set(id, app);
    return app;
  }

  async updateApplication(id: string, updates: Partial<Application>): Promise<Application | undefined> {
    const existing = this.applications.get(id);
    if (!existing) return undefined;
    
    const updated: Application = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.applications.set(id, updated);
    return updated;
  }

  // VM Instance methods
  async getVmInstances(): Promise<VmInstance[]> {
    return Array.from(this.vmInstances.values());
  }

  async getVmInstancesByApplication(applicationId: string): Promise<VmInstance[]> {
    return Array.from(this.vmInstances.values()).filter(vm => vm.applicationId === applicationId);
  }

  async createVmInstance(insertVm: InsertVmInstance): Promise<VmInstance> {
    const id = randomUUID();
    const vm: VmInstance = {
      ...insertVm,
      id,
      cpuUsage: insertVm.cpuUsage ?? null,
      memoryUsage: insertVm.memoryUsage ?? null,
      cost: insertVm.cost ?? null,
      applicationId: insertVm.applicationId ?? null,
      createdAt: new Date(),
    };
    this.vmInstances.set(id, vm);
    return vm;
  }

  // AI Automation methods
  async getAiAutomations(): Promise<AiAutomation[]> {
    return Array.from(this.aiAutomations.values());
  }

  async getAiAutomation(id: string): Promise<AiAutomation | undefined> {
    return this.aiAutomations.get(id);
  }

  async createAiAutomation(insertAutomation: InsertAiAutomation): Promise<AiAutomation> {
    const id = randomUUID();
    const automation: AiAutomation = {
      ...insertAutomation,
      id,
      config: insertAutomation.config ?? {},
      lastRun: null,
      successCount: 0,
      errorCount: 0,
    };
    this.aiAutomations.set(id, automation);
    return automation;
  }

  async updateAiAutomation(id: string, updates: Partial<AiAutomation>): Promise<AiAutomation | undefined> {
    const existing = this.aiAutomations.get(id);
    if (!existing) return undefined;
    
    const updated: AiAutomation = { ...existing, ...updates };
    this.aiAutomations.set(id, updated);
    return updated;
  }

  // Deployment Log methods
  async getDeploymentLogs(applicationId?: string): Promise<DeploymentLog[]> {
    const logs = Array.from(this.deploymentLogs.values());
    if (applicationId) {
      return logs.filter(log => log.applicationId === applicationId);
    }
    return logs.sort((a, b) => (b.timestamp?.getTime() || 0) - (a.timestamp?.getTime() || 0));
  }

  async createDeploymentLog(insertLog: InsertDeploymentLog): Promise<DeploymentLog> {
    const id = randomUUID();
    const log: DeploymentLog = {
      ...insertLog,
      id,
      applicationId: insertLog.applicationId ?? null,
      timestamp: new Date(),
    };
    this.deploymentLogs.set(id, log);
    return log;
  }

  // Dashboard metrics
  async getDashboardMetrics(): Promise<{
    activeVms: number;
    applicationsPackagedToday: number;
    successRate: number;
    costSavingsThisMonth: number;
    totalApplications: number;
    totalVms: number;
  }> {
    const totalVms = 1000000; // As specified in requirements
    const activeVms = Array.from(this.vmInstances.values()).filter(vm => vm.status === 'running').length * 10000; // Scale up sample
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const applicationsPackagedToday = Array.from(this.applications.values())
      .filter(app => app.createdAt && app.createdAt >= today).length;
    
    const completedApps = Array.from(this.applications.values()).filter(app => app.status === 'completed').length;
    const totalApps = this.applications.size;
    const successRate = totalApps > 0 ? Math.round((completedApps / totalApps) * 100) : 0;
    
    // Cost savings calculation based on traditional vs AI-driven (£45.87 vs £19.15 per VM)
    const costSavingsPerVm = 4587 - 1915; // In pence
    const costSavingsThisMonth = Math.round((costSavingsPerVm * activeVms) / 100); // Convert to pounds
    
    return {
      activeVms,
      applicationsPackagedToday,
      successRate,
      costSavingsThisMonth,
      totalApplications: totalApps,
      totalVms,
    };
  }
}

export const storage = new MemStorage();
