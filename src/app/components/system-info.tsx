import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { 
  Activity, 
  CheckCircle, 
  Database, 
  Cpu, 
  HardDrive, 
  Zap,
  Users,
  TrendingUp,
  Server,
  Shield
} from "lucide-react";

export function SystemInfo() {
  const systemMetrics = {
    status: "operational",
    uptime: "99.96%",
    activeUsers: 1247,
    processingQueue: 23,
    avgResponseTime: "342ms",
    todayAssessments: 8934,
    modelVersion: "3.2.0",
    lastUpdate: "2026-03-07 08:30 IST"
  };

  const serviceHealth = [
    { name: "API Gateway", status: "healthy", latency: "12ms" },
    { name: "ML Model Service", status: "healthy", latency: "185ms" },
    { name: "Database", status: "healthy", latency: "8ms" },
    { name: "Cache (Redis)", status: "healthy", latency: "3ms" },
    { name: "Document Processing", status: "healthy", latency: "520ms" },
    { name: "External APIs", status: "healthy", latency: "245ms" },
  ];

  return (
    <div className="space-y-6">
      {/* System Status Overview */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-green-600" />
            System Status
          </CardTitle>
          <CardDescription>Real-time platform health and performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="p-4 bg-white rounded-lg border"
            >
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium">System Health</span>
              </div>
              <div className="text-2xl font-bold text-green-600">
                {systemMetrics.status.toUpperCase()}
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 }}
              className="p-4 bg-white rounded-lg border"
            >
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium">Uptime</span>
              </div>
              <div className="text-2xl font-bold text-blue-600">
                {systemMetrics.uptime}
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="p-4 bg-white rounded-lg border"
            >
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-indigo-600" />
                <span className="text-sm font-medium">Active Users</span>
              </div>
              <div className="text-2xl font-bold text-indigo-600">
                {systemMetrics.activeUsers.toLocaleString()}
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 }}
              className="p-4 bg-white rounded-lg border"
            >
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-violet-600" />
                <span className="text-sm font-medium">Avg Response</span>
              </div>
              <div className="text-2xl font-bold text-violet-600">
                {systemMetrics.avgResponseTime}
              </div>
            </motion.div>
          </div>
        </CardContent>
      </Card>

      {/* Service Health */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="w-5 h-5 text-blue-600" />
            Microservices Health
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {serviceHealth.map((service, index) => (
            <motion.div
              key={index}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="font-medium">{service.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  {service.status}
                </Badge>
                <span className="text-sm text-slate-500">{service.latency}</span>
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>

      {/* Resource Utilization */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-blue-600" />
            Resource Utilization
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">CPU Usage</span>
              <span className="text-sm text-slate-500">42%</span>
            </div>
            <Progress value={42} className="h-2" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Memory Usage</span>
              <span className="text-sm text-slate-500">58%</span>
            </div>
            <Progress value={58} className="h-2" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Storage Usage</span>
              <span className="text-sm text-slate-500">34%</span>
            </div>
            <Progress value={34} className="h-2" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Network Bandwidth</span>
              <span className="text-sm text-slate-500">28%</span>
            </div>
            <Progress value={28} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Today's Statistics */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-5 h-5 text-blue-600" />
            Today's Statistics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">
                {systemMetrics.todayAssessments.toLocaleString()}
              </div>
              <div className="text-sm text-slate-600 mt-1">Assessments Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {systemMetrics.processingQueue}
              </div>
              <div className="text-sm text-slate-600 mt-1">In Processing Queue</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600">
                {systemMetrics.modelVersion}
              </div>
              <div className="text-sm text-slate-600 mt-1">Current Model Version</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security & Compliance */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-600" />
            Security & Compliance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "SSL Certificate", status: "Valid", expiry: "365 days" },
              { label: "Firewall Status", status: "Active", expiry: "N/A" },
              { label: "Data Encryption", status: "AES-256", expiry: "N/A" },
              { label: "Audit Logs", status: "Enabled", expiry: "N/A" },
              { label: "Backup Status", status: "Up to date", expiry: "Last: 1h ago" },
              { label: "Compliance", status: "RBI Compliant", expiry: "N/A" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                <div>
                  <div className="font-medium text-sm">{item.label}</div>
                  <div className="text-xs text-slate-500">{item.expiry}</div>
                </div>
                <Badge className="bg-green-600">{item.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
