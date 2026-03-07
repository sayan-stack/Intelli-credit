import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Database, Cloud, Cpu, Shield, GitBranch, Layers, Server, Zap } from "lucide-react";

export function ArchitectureDiagram() {
  return (
    <div className="space-y-6">
      {/* System Architecture Overview */}
      <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-600" />
            Enterprise System Architecture
          </CardTitle>
          <CardDescription>Microservices-based, cloud-native, scalable design</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            {/* Data Ingestion Layer */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-3">
                <Database className="w-4 h-4 text-blue-600" />
                <h4 className="font-semibold">Data Ingestion Layer</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="p-2 bg-white rounded border">
                  <div className="font-medium">Apache Kafka</div>
                  <div className="text-xs text-slate-500">Event Streaming</div>
                </div>
                <div className="p-2 bg-white rounded border">
                  <div className="font-medium">AWS S3</div>
                  <div className="text-xs text-slate-500">Document Storage</div>
                </div>
                <div className="p-2 bg-white rounded border">
                  <div className="font-medium">API Gateway</div>
                  <div className="text-xs text-slate-500">External Integrations</div>
                </div>
              </div>
            </div>

            {/* Processing Layer */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-3">
                <Cpu className="w-4 h-4 text-indigo-600" />
                <h4 className="font-semibold">AI/ML Processing</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="p-2 bg-white rounded border">
                  <div className="font-medium">Databricks</div>
                  <div className="text-xs text-slate-500">ETL Pipeline</div>
                </div>
                <div className="p-2 bg-white rounded border">
                  <div className="font-medium">SageMaker</div>
                  <div className="text-xs text-slate-500">Model Training</div>
                </div>
                <div className="p-2 bg-white rounded border">
                  <div className="font-medium">MLflow</div>
                  <div className="text-xs text-slate-500">Model Registry</div>
                </div>
              </div>
            </div>

            {/* Serving Layer */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-3">
                <Server className="w-4 h-4 text-violet-600" />
                <h4 className="font-semibold">Serving Layer</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="p-2 bg-white rounded border">
                  <div className="font-medium">FastAPI</div>
                  <div className="text-xs text-slate-500">REST API</div>
                </div>
                <div className="p-2 bg-white rounded border">
                  <div className="font-medium">Redis</div>
                  <div className="text-xs text-slate-500">Caching Layer</div>
                </div>
                <div className="p-2 bg-white rounded border">
                  <div className="font-medium">PostgreSQL</div>
                  <div className="text-xs text-slate-500">Metadata Store</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ML Pipeline */}
      <Card className="border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GitBranch className="w-5 h-5 text-indigo-600" />
            ML Pipeline Architecture
          </CardTitle>
          <CardDescription>End-to-end model training and deployment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            {[
              { stage: "Data Prep", tech: "Spark", color: "blue" },
              { stage: "Feature Eng.", tech: "Feast", color: "indigo" },
              { stage: "Training", tech: "XGBoost", color: "violet" },
              { stage: "Validation", tech: "MLflow", color: "purple" },
              { stage: "Deployment", tech: "KServe", color: "fuchsia" },
              { stage: "Monitoring", tech: "Prometheus", color: "pink" },
            ].map((item, index) => (
              <div key={index} className="flex items-center">
                <div className={`bg-${item.color}-100 border border-${item.color}-300 rounded-lg p-3 text-center`}>
                  <div className="font-semibold text-sm">{item.stage}</div>
                  <Badge variant="outline" className="mt-1 text-xs">{item.tech}</Badge>
                </div>
                {index < 5 && (
                  <div className="w-8 h-0.5 bg-slate-300 mx-2" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Feature Store */}
      <Card className="border-2 border-violet-200 bg-gradient-to-br from-violet-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-violet-600" />
            Feature Store Structure
          </CardTitle>
          <CardDescription>Real-time and batch feature serving</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4 text-sm">
            <div>
              <h4 className="font-semibold mb-2">Financial Features</h4>
              <ul className="space-y-1 text-xs text-slate-600">
                <li>• Current Ratio</li>
                <li>• Debt-to-Equity</li>
                <li>• Interest Coverage</li>
                <li>• ROE / ROA</li>
                <li>• Cash Flow Metrics</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Behavioral Features</h4>
              <ul className="space-y-1 text-xs text-slate-600">
                <li>• Payment History</li>
                <li>• Credit Utilization</li>
                <li>• Account Age</li>
                <li>• Transaction Velocity</li>
                <li>• Seasonality Patterns</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">NLP Features</h4>
              <ul className="space-y-1 text-xs text-slate-600">
                <li>• Sentiment Score</li>
                <li>• Entity Recognition</li>
                <li>• Topic Modeling</li>
                <li>• Risk Keywords</li>
                <li>• Document Similarity</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">External Features</h4>
              <ul className="space-y-1 text-xs text-slate-600">
                <li>• Industry Benchmarks</li>
                <li>• Macro Indicators</li>
                <li>• News Sentiment</li>
                <li>• Regulatory Events</li>
                <li>• Market Trends</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security & Compliance */}
      <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-600" />
            Security & Compliance Framework
          </CardTitle>
          <CardDescription>Enterprise-grade security and regulatory compliance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg border">
              <h4 className="font-semibold mb-2">Authentication</h4>
              <ul className="text-xs text-slate-600 space-y-1">
                <li>• OAuth 2.0 / OIDC</li>
                <li>• Multi-Factor Auth</li>
                <li>• Role-Based Access</li>
                <li>• JWT Tokens</li>
              </ul>
            </div>
            <div className="p-4 bg-white rounded-lg border">
              <h4 className="font-semibold mb-2">Data Protection</h4>
              <ul className="text-xs text-slate-600 space-y-1">
                <li>• AES-256 Encryption</li>
                <li>• TLS 1.3</li>
                <li>• Data Masking</li>
                <li>• Audit Logging</li>
              </ul>
            </div>
            <div className="p-4 bg-white rounded-lg border">
              <h4 className="font-semibold mb-2">Compliance</h4>
              <ul className="text-xs text-slate-600 space-y-1">
                <li>• RBI Guidelines</li>
                <li>• ISO 27001</li>
                <li>• SOC 2 Type II</li>
                <li>• GDPR Ready</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Deployment Strategy */}
      <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cloud className="w-5 h-5 text-blue-600" />
            Deployment & Scalability
          </CardTitle>
          <CardDescription>Cloud-native, containerized architecture</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Infrastructure</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between p-2 bg-white rounded border">
                  <span>Kubernetes (EKS)</span>
                  <Badge>Orchestration</Badge>
                </div>
                <div className="flex items-center justify-between p-2 bg-white rounded border">
                  <span>Docker Containers</span>
                  <Badge>Runtime</Badge>
                </div>
                <div className="flex items-center justify-between p-2 bg-white rounded border">
                  <span>Terraform</span>
                  <Badge>IaC</Badge>
                </div>
                <div className="flex items-center justify-between p-2 bg-white rounded border">
                  <span>ArgoCD</span>
                  <Badge>GitOps</Badge>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Scalability Features</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between p-2 bg-white rounded border">
                  <span>Horizontal Pod Autoscaling</span>
                  <Badge variant="outline">Auto</Badge>
                </div>
                <div className="flex items-center justify-between p-2 bg-white rounded border">
                  <span>Load Balancing (ALB)</span>
                  <Badge variant="outline">HA</Badge>
                </div>
                <div className="flex items-center justify-between p-2 bg-white rounded border">
                  <span>Multi-AZ Deployment</span>
                  <Badge variant="outline">DR</Badge>
                </div>
                <div className="flex items-center justify-between p-2 bg-white rounded border">
                  <span>CDN (CloudFront)</span>
                  <Badge variant="outline">Edge</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
