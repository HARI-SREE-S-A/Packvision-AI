import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertApplicationSchema, insertVmInstanceSchema, insertAiAutomationSchema, insertDeploymentLogSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Dashboard metrics
  app.get("/api/dashboard/metrics", async (req, res) => {
    try {
      const metrics = await storage.getDashboardMetrics();
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dashboard metrics" });
    }
  });

  // Applications routes
  app.get("/api/applications", async (req, res) => {
    try {
      const applications = await storage.getApplications();
      res.json(applications);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch applications" });
    }
  });

  app.get("/api/applications/:id", async (req, res) => {
    try {
      const application = await storage.getApplication(req.params.id);
      if (!application) {
        return res.status(404).json({ error: "Application not found" });
      }
      res.json(application);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch application" });
    }
  });

  app.post("/api/applications", async (req, res) => {
    try {
      const validatedData = insertApplicationSchema.parse(req.body);
      const application = await storage.createApplication(validatedData);
      res.status(201).json(application);
    } catch (error) {
      res.status(400).json({ error: "Invalid application data" });
    }
  });

  app.put("/api/applications/:id", async (req, res) => {
    try {
      const updates = req.body;
      const application = await storage.updateApplication(req.params.id, updates);
      if (!application) {
        return res.status(404).json({ error: "Application not found" });
      }
      res.json(application);
    } catch (error) {
      res.status(500).json({ error: "Failed to update application" });
    }
  });

  // VM Instances routes
  app.get("/api/vms", async (req, res) => {
    try {
      const vms = await storage.getVmInstances();
      res.json(vms);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch VM instances" });
    }
  });

  app.get("/api/applications/:id/vms", async (req, res) => {
    try {
      const vms = await storage.getVmInstancesByApplication(req.params.id);
      res.json(vms);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch VM instances for application" });
    }
  });

  app.post("/api/vms", async (req, res) => {
    try {
      const validatedData = insertVmInstanceSchema.parse(req.body);
      const vm = await storage.createVmInstance(validatedData);
      res.status(201).json(vm);
    } catch (error) {
      res.status(400).json({ error: "Invalid VM instance data" });
    }
  });

  // AI Automations routes
  app.get("/api/ai-automations", async (req, res) => {
    try {
      const automations = await storage.getAiAutomations();
      res.json(automations);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch AI automations" });
    }
  });

  app.get("/api/ai-automations/:id", async (req, res) => {
    try {
      const automation = await storage.getAiAutomation(req.params.id);
      if (!automation) {
        return res.status(404).json({ error: "AI automation not found" });
      }
      res.json(automation);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch AI automation" });
    }
  });

  app.post("/api/ai-automations", async (req, res) => {
    try {
      const validatedData = insertAiAutomationSchema.parse(req.body);
      const automation = await storage.createAiAutomation(validatedData);
      res.status(201).json(automation);
    } catch (error) {
      res.status(400).json({ error: "Invalid AI automation data" });
    }
  });

  app.put("/api/ai-automations/:id", async (req, res) => {
    try {
      const updates = req.body;
      const automation = await storage.updateAiAutomation(req.params.id, updates);
      if (!automation) {
        return res.status(404).json({ error: "AI automation not found" });
      }
      res.json(automation);
    } catch (error) {
      res.status(500).json({ error: "Failed to update AI automation" });
    }
  });

  // Deployment Logs routes
  app.get("/api/deployment-logs", async (req, res) => {
    try {
      const applicationId = req.query.applicationId as string | undefined;
      const logs = await storage.getDeploymentLogs(applicationId);
      res.json(logs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch deployment logs" });
    }
  });

  app.post("/api/deployment-logs", async (req, res) => {
    try {
      const validatedData = insertDeploymentLogSchema.parse(req.body);
      const log = await storage.createDeploymentLog(validatedData);
      res.status(201).json(log);
    } catch (error) {
      res.status(400).json({ error: "Invalid deployment log data" });
    }
  });

  // AI Chat endpoint for MCP integration
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      
      // Simulate AI response based on message content
      let response = "I'm here to help with PackIntel queries. You can ask about application status, deployment progress, cost analysis, and more.";
      
      if (message.toLowerCase().includes("status")) {
        const apps = await storage.getApplications();
        const inProgress = apps.filter(app => app.status === "in-progress").length;
        response = `Currently ${inProgress} applications are in progress. Would you like details on any specific application?`;
      } else if (message.toLowerCase().includes("cost") || message.toLowerCase().includes("savings")) {
        const metrics = await storage.getDashboardMetrics();
        response = `This month you've saved £${metrics.costSavingsThisMonth.toLocaleString()} through AI automation. Traditional deployment costs £45.87 per VM vs £19.15 with AI-driven approach.`;
      } else if (message.toLowerCase().includes("performance") || message.toLowerCase().includes("packaged today")) {
        const metrics = await storage.getDashboardMetrics();
        response = `Today ${metrics.applicationsPackagedToday} applications have been packaged with a ${metrics.successRate}% success rate. AI automation has improved cycle time by 60% and reduced errors by 75%.`;
      }
      
      res.json({ response, timestamp: new Date().toISOString() });
    } catch (error) {
      res.status(500).json({ error: "Failed to process chat message" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
