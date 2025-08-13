import { apiRequest } from "./queryClient";

export interface DashboardMetrics {
  activeVms: number;
  applicationsPackagedToday: number;
  successRate: number;
  costSavingsThisMonth: number;
  totalApplications: number;
  totalVms: number;
}

export interface ChatMessage {
  message: string;
}

export interface ChatResponse {
  response: string;
  timestamp: string;
}

export const api = {
  dashboard: {
    getMetrics: async (): Promise<DashboardMetrics> => {
      const response = await apiRequest("GET", "/api/dashboard/metrics");
      return response.json();
    },
  },

  applications: {
    getAll: async () => {
      const response = await apiRequest("GET", "/api/applications");
      return response.json();
    },
    
    create: async (data: any) => {
      const response = await apiRequest("POST", "/api/applications", data);
      return response.json();
    },
    
    update: async (id: string, data: any) => {
      const response = await apiRequest("PUT", `/api/applications/${id}`, data);
      return response.json();
    },
  },

  vms: {
    getAll: async () => {
      const response = await apiRequest("GET", "/api/vms");
      return response.json();
    },
  },

  aiAutomations: {
    getAll: async () => {
      const response = await apiRequest("GET", "/api/ai-automations");
      return response.json();
    },
    
    update: async (id: string, data: any) => {
      const response = await apiRequest("PUT", `/api/ai-automations/${id}`, data);
      return response.json();
    },
  },

  chat: {
    sendMessage: async (message: string): Promise<ChatResponse> => {
      const response = await apiRequest("POST", "/api/chat", { message });
      return response.json();
    },
  },
};
