import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Progress } from "../components/ui/progress";
import { Separator } from "../components/ui/separator";
import {
 TrendingUp,
 TrendingDown,
 AlertTriangle,
 CheckCircle2,
 Download,
 FileText,
 Brain,
 Shield,
 Target,
 DollarSign,
 BarChart3,
 PieChart,
 Activity,
 Zap,
 Eye,
} from "lucide-react";
import { 
 LineChart, 
 Line, 
 BarChart, 
 Bar, 
 RadarChart,
 Radar,
 PolarGrid,
 PolarAngleAxis,
 PolarRadiusAxis,
 XAxis, 
 YAxis, 
 CartesianGrid, 
 Tooltip, 
 Legend, 
 ResponsiveContainer,
 PieChart as RePieChart,
 Pie,
 Cell,
 Area,
 AreaChart
} from "recharts";
import { toast } from "sonner";

export default function AnalysisResultsPage() {
 const [loading, setLoading] = useState(true);
 const [activeTab, setActiveTab] = useState("overview");

 useEffect(() => {
 // Simulate AI analysis processing
 setTimeout(() => {
 setLoading(false);
 toast.success("AI Analysis completed successfully!");
 }, 2000);
 }, []);

 // Mock ML Analysis Results
 const creditScore = 742;
 const probabilityOfDefault = 8.5;
 const recommendedLimit = 15.5;
 const riskRating = "A-";
 const confidenceScore = 94;

 // Financial Ratios
 const financialRatios = [
 { name: "Current Ratio", value: 1.85, benchmark: 1.5, status: "good", category: "Liquidity" },
 { name: "Quick Ratio", value: 1.42, benchmark: 1.0, status: "good", category: "Liquidity" },
 { name: "Debt-to-Equity", value: 0.65, benchmark: 1.0, status: "good", category: "Leverage" },
 { name: "Interest Coverage", value: 8.2, benchmark: 3.0, status: "excellent", category: "Coverage" },
 { name: "ROE", value: 18.5, benchmark: 15.0, status: "excellent", category: "Profitability" },
 { name: "ROA", value: 12.3, benchmark: 10.0, status: "good", category: "Profitability" },
 { name: "Operating Margin", value: 22.5, benchmark: 15.0, status: "excellent", category: "Efficiency" },
 { name: "Asset Turnover", value: 1.4, benchmark: 1.2, status: "good", category: "Efficiency" },
 ];

 // Risk Factors
 const riskFactors = [
 { category: "Financial Health", score: 85, color: "#10b981" },
 { category: "Industry Risk", score: 72, color: "#3b82f6" },
 { category: "Management Quality", score: 88, color: "#8b5cf6" },
 { category: "Legal Compliance", score: 95, color: "#06b6d4" },
 { category: "Market Position", score: 78, color: "#f59e0b" },
 { category: "Operational Efficiency", score: 82, color: "#ec4899" },
 ];

 // Revenue Trend
 const revenueTrend = [
 { month: "Apr '25", revenue: 8.5, profit: 1.8 },
 { month: "May '25", revenue: 9.2, profit: 2.1 },
 { month: "Jun '25", revenue: 8.8, profit: 1.9 },
 { month: "Jul '25", revenue: 10.1, profit: 2.4 },
 { month: "Aug '25", revenue: 11.3, profit: 2.8 },
 { month: "Sep '25", revenue: 10.8, profit: 2.6 },
 { month: "Oct '25", revenue: 12.5, profit: 3.2 },
 { month: "Nov '25", revenue: 13.2, profit: 3.5 },
 { month: "Dec '25", revenue: 14.8, profit: 4.1 },
 { month: "Jan '26", revenue: 13.5, profit: 3.6 },
 { month: "Feb '26", revenue: 15.2, profit: 4.3 },
 { month: "Mar '26", revenue: 16.5, profit: 4.8 },
 ];

 // Sentiment Analysis
 const sentimentData = [
 { name: "Positive", value: 68, color: "#10b981" },
 { name: "Neutral", value: 24, color: "#94a3b8" },
 { name: "Negative", value: 8, color: "#ef4444" },
 ];

 // Red Flags & Green Signals
 const redFlags = [
 { severity: "low", message: "Slight increase in debtor days (65 to 72 days)" },
 { severity: "low", message: "Minor litigation pending (₹2.5 Cr)" },
 ];

 const greenSignals = [
 { message: "Consistent revenue growth over 12 months (15% YoY)" },
 { message: "Strong cash flow generation (₹8.5 Cr operating cash flow)" },
 { message: "No adverse regulatory findings in last 3 years" },
 { message: "Diversified customer base (Top 5 clients < 40% revenue)" },
 { message: "Strong management pedigree with 20+ years experience" },
 ];

 // Stress Testing Scenarios
 const stressScenarios = [
 { scenario: "Base Case", pd: 8.5, rating: "A-", limit: 15.5 },
 { scenario: "Revenue Drop 20%", pd: 12.3, rating: "BBB+", limit: 12.0 },
 { scenario: "Interest Rate +2%", pd: 10.8, rating: "A-", limit: 14.0 },
 { scenario: "Severe Recession", pd: 18.5, rating: "BBB", limit: 8.5 },
 ];

 // Feature Importance (SHAP values)
 const featureImportance = [
 { feature: "Interest Coverage Ratio", impact: 0.28, direction: "positive" },
 { feature: "Revenue Growth Trend", impact: 0.22, direction: "positive" },
 { feature: "Debt-to-Equity Ratio", impact: 0.18, direction: "positive" },
 { feature: "Industry Outlook", impact: 0.15, direction: "positive" },
 { feature: "Management Sentiment", impact: 0.12, direction: "positive" },
 { feature: "Legal Exposure", impact: 0.05, direction: "negative" },
 ];

 if (loading) {
 return (
 <div className="flex items-center justify-center min-h-[60vh]">
 <motion.div
 initial={{ opacity: 0, scale: 0.8 }}
 animate={{ opacity: 1, scale: 1 }}
 className="text-center"
 >
 <motion.div
 animate={{ rotate: 360 }}
 transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
 className="w-20 h-20 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"
 />
 <h2 className="text-2xl font-bold text-foreground mb-2">AI Analysis in Progress</h2>
 <p className="text-muted-foreground dark:text-muted-foreground">Processing documents and computing risk metrics...</p>
 </motion.div>
 </div>
 );
 }

 return (
 <motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 className="space-y-8"
 >
 {/* Header */}
 <div className="flex items-center justify-between">
 <div>
 <h1 className="text-3xl font-bold text-foreground">Credit Assessment Report</h1>
 <p className="text-muted-foreground dark:text-muted-foreground mt-1">
 AI-powered analysis completed on {new Date().toLocaleDateString('en-IN', { 
 day: 'numeric', 
 month: 'long', 
 year: 'numeric' 
 })}
 </p>
 </div>
 <div className="flex items-center gap-3">
 <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
 Step 3 of 3 - Complete
 </Badge>
 <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
 <Download className="w-4 h-4 mr-2" />
 Download CAM Report
 </Button>
 </div>
 </div>

 {/* Key Metrics Dashboard */}
 <div className="grid grid-cols-5 gap-6">
 {[
 { 
 label: "Credit Score", 
 value: creditScore.toString(), 
 subtext: "Excellent", 
 icon: Target, 
 colorClass: "text-primary bg-primary/10",
 containerClass: "bg-card border border-primary/20",
 trend: "+12 pts"
 },
 { 
 label: "Risk Rating", 
 value: riskRating, 
 subtext: "Investment Grade", 
 icon: Shield, 
 colorClass: "text-secondary bg-secondary/10",
 containerClass: "bg-card border border-secondary/20",
 trend: "Stable"
 },
 { 
 label: "Probability of Default", 
 value: `${probabilityOfDefault}%`, 
 subtext: "Low Risk", 
 icon: TrendingDown, 
 colorClass: "text-accent bg-accent/10",
 containerClass: "bg-card border border-accent/20",
 trend: "-1.2%"
 },
 { 
 label: "Recommended Limit", 
 value: `₹${recommendedLimit} Cr`, 
 subtext: "Working Capital", 
 icon: DollarSign, 
 colorClass: "text-primary bg-primary/10",
 containerClass: "bg-card border border-primary/20",
 trend: "+₹2 Cr"
 },
 { 
 label: "AI Confidence", 
 value: `${confidenceScore}%`, 
 subtext: "Very High", 
 icon: Brain, 
 colorClass: "text-secondary bg-secondary/10",
 containerClass: "bg-card border border-secondary/20",
 trend: "Reliable"
 },
 ].map((metric, index) => {
 const Icon = metric.icon;
 return (
 <motion.div
 key={index}
 initial={{ scale: 0, rotate: -10 }}
 animate={{ scale: 1, rotate: 0 }}
 transition={{ delay: index * 0.1, type: "spring" }}
 whileHover={{ scale: 1.05, y: -5 }}
 >
 <Card className={`shadow-lg ${metric.containerClass} ${
    index === 0 ? 'pattern-radial' : 
    index === 1 ? 'pattern-flare' : 
    index === 2 ? 'pattern-wave' : 
    index === 3 ? 'pattern-diagonal' : 'pattern-radial'
  }`}>
 <CardContent className="p-8 relative z-10">
 <div className="flex items-start justify-between mb-4">
 <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${metric.colorClass}`}>
 {/* Icon itself needs to inherit text color properly or force it */}
 <Icon className="w-6 h-6 currentColor" />
 </div>
 {/* Ensure badge has some contrast from background */}
 <Badge variant="outline" className="text-xs bg-background/50 backdrop-blur-sm">{metric.trend}</Badge>
 </div>
 <div className="text-3xl font-bold text-foreground mb-1 drop-shadow-md">{metric.value}</div>
 <div className="text-sm text-foreground/80">{metric.label}</div>
 <div className="text-xs text-muted-foreground mt-1">{metric.subtext}</div>
 </CardContent>
 </Card>
 </motion.div>
 );
 })}
 </div>

 {/* Main Content Tabs */}
 <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
 <TabsList className="grid grid-cols-6 w-full h-14 rounded-xl border-border bg-card/50 backdrop-blur-sm p-1">
 <TabsTrigger value="overview">Overview</TabsTrigger>
 <TabsTrigger value="financial">Financial Analysis</TabsTrigger>
 <TabsTrigger value="risk">Risk Assessment</TabsTrigger>
 <TabsTrigger value="ml">ML Insights</TabsTrigger>
 <TabsTrigger value="stress">Stress Testing</TabsTrigger>
 <TabsTrigger value="cam">CAM Preview</TabsTrigger>
 </TabsList>

 {/* Overview Tab */}
 <TabsContent value="overview" className="space-y-8">
 <div className="grid lg:grid-cols-3 gap-8">
 {/* Executive Summary */}
 <Card className="lg:col-span-2 border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500 pattern-wave">
 <CardHeader>
 <CardTitle className="flex items-center gap-2">
 <FileText className="w-5 h-5 text-primary" />
 Executive Summary
 </CardTitle>
 </CardHeader>
 <CardContent className="space-y-4">
 <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
 <div className="flex items-start gap-3">
 <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
 <div>
 <h4 className="font-semibold text-green-900 mb-1">Recommendation: APPROVE</h4>
 <p className="text-sm text-green-700">
 The applicant demonstrates strong financial health, robust operational metrics, and low credit risk. 
 Recommended for approval with standard terms and conditions.
 </p>
 </div>
 </div>
 </div>

 <Separator />

 <div className="space-y-3">
 <h4 className="font-semibold">Key Highlights</h4>
 {greenSignals.map((signal, index) => (
 <motion.div
 key={index}
 initial={{ x: -20, opacity: 0 }}
 animate={{ x: 0, opacity: 1 }}
 transition={{ delay: index * 0.05 }}
 className="flex items-start gap-2 text-sm"
 >
 <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
 <span className="text-foreground">{signal.message}</span>
 </motion.div>
 ))}
 </div>

 {redFlags.length > 0 && (
 <>
 <Separator />
 <div className="space-y-3">
 <h4 className="font-semibold">Areas of Attention</h4>
 {redFlags.map((flag, index) => (
 <div key={index} className="flex items-start gap-2 text-sm">
 <AlertTriangle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
 flag.severity === "high" ? "text-red-600" : "text-yellow-600"
 }`} />
 <span className="text-foreground">{flag.message}</span>
 </div>
 ))}
 </div>
 </>
 )}
 </CardContent>
 </Card>

 {/* Sentiment Analysis */}
 <Card className="border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500 pattern-radial">
 <CardHeader>
 <CardTitle className="flex items-center gap-2">
 <Activity className="w-5 h-5 text-primary" />
 Sentiment Analysis
 </CardTitle>
 <CardDescription>News & Media Intelligence</CardDescription>
 </CardHeader>
 <CardContent>
 <ResponsiveContainer width="100%" height={200}>
 <RePieChart>
 <Pie
 data={sentimentData}
 cx="50%"
 cy="50%"
 innerRadius={60}
 outerRadius={80}
 dataKey="value"
 label={(entry) => `${entry.value}%`}
 >
 {sentimentData.map((entry, index) => (
 <Cell key={index} fill={entry.color} />
 ))}
 </Pie>
 <Tooltip />
 </RePieChart>
 </ResponsiveContainer>
 <div className="space-y-2 mt-4">
 {sentimentData.map((item, index) => (
 <div key={index} className="flex items-center justify-between text-sm">
 <div className="flex items-center gap-2">
 <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
 <span>{item.name}</span>
 </div>
 <span className="font-semibold">{item.value}%</span>
 </div>
 ))}
 </div>
 </CardContent>
 </Card>
 </div>

 {/* Revenue Trend */}
 <Card className="border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500 pattern-flare">
 <CardHeader>
 <CardTitle className="flex items-center gap-2">
 <TrendingUp className="w-5 h-5 text-primary" />
 Revenue & Profitability Trend (Last 12 Months)
 </CardTitle>
 </CardHeader>
 <CardContent>
 <ResponsiveContainer width="100%" height={300}>
 <AreaChart data={revenueTrend}>
 <defs>
 <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
 <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
 <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
 </linearGradient>
 <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
 <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
 <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
 </linearGradient>
 </defs>
 <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
 <XAxis dataKey="month" stroke="#64748b" />
 <YAxis stroke="#64748b" label={{ value: '₹ Crores', angle: -90, position: 'insideLeft' }} />
 <Tooltip />
 <Legend />
 <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRevenue)" name="Revenue" />
 <Area type="monotone" dataKey="profit" stroke="#10b981" fillOpacity={1} fill="url(#colorProfit)" name="Net Profit" />
 </AreaChart>
 </ResponsiveContainer>
 </CardContent>
 </Card>
 </TabsContent>

 {/* Financial Analysis Tab */}
 <TabsContent value="financial" className="space-y-8">
 <div className="grid lg:grid-cols-2 gap-8">
 <Card className="border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500">
 <CardHeader>
 <CardTitle>Financial Ratios Analysis</CardTitle>
 <CardDescription>Key metrics vs industry benchmarks</CardDescription>
 </CardHeader>
 <CardContent className="space-y-4">
 {financialRatios.map((ratio, index) => (
 <motion.div
 key={index}
 initial={{ x: -20, opacity: 0 }}
 animate={{ x: 0, opacity: 1 }}
 transition={{ delay: index * 0.05 }}
 className="space-y-2"
 >
 <div className="flex items-center justify-between">
 <div className="flex items-center gap-2">
 <span className="text-sm font-medium">{ratio.name}</span>
 <Badge variant="outline" className="text-xs">{ratio.category}</Badge>
 </div>
 <div className="flex items-center gap-2">
 <span className="text-sm font-bold">{ratio.value}</span>
 {ratio.value >= ratio.benchmark ? (
 <TrendingUp className="w-4 h-4 text-green-600" />
 ) : (
 <TrendingDown className="w-4 h-4 text-red-600" />
 )}
 </div>
 </div>
 <div className="relative">
 <Progress 
 value={Math.min((ratio.value / ratio.benchmark) * 50, 100)} 
 className="h-2"
 />
 <div 
 className="absolute top-0 left-1/2 w-0.5 h-2 bg-slate-400"
 title="Industry Benchmark"
 />
 </div>
 <div className="flex justify-between text-xs text-muted-foreground dark:text-muted-foreground">
 <span>Benchmark: {ratio.benchmark}</span>
 <Badge 
 variant="outline" 
 className={
 ratio.status === "excellent" 
 ? "bg-green-50 text-green-700 border-green-200" 
 : "bg-blue-50 text-primary border-primary/30"
 }
 >
 {ratio.status}
 </Badge>
 </div>
 </motion.div>
 ))}
 </CardContent>
 </Card>

 <Card className="border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500">
 <CardHeader>
 <CardTitle>Balance Sheet Strength</CardTitle>
 <CardDescription>Asset quality and capital structure</CardDescription>
 </CardHeader>
 <CardContent>
 <ResponsiveContainer width="100%" height={400}>
 <BarChart data={[
 { category: 'Current Assets', value: 125, color: '#3b82f6' },
 { category: 'Fixed Assets', value: 185, color: '#8b5cf6' },
 { category: 'Current Liabilities', value: 68, color: '#f59e0b' },
 { category: 'Long-term Debt', value: 95, color: '#ef4444' },
 { category: 'Equity', value: 147, color: '#10b981' },
 ]}>
 <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
 <XAxis dataKey="category" stroke="#64748b" />
 <YAxis stroke="#64748b" label={{ value: '₹ Crores', angle: -90, position: 'insideLeft' }} />
 <Tooltip />
 <Bar dataKey="value" radius={[8, 8, 0, 0]}>
 {[
 { category: 'Current Assets', value: 125, color: '#3b82f6' },
 { category: 'Fixed Assets', value: 185, color: '#8b5cf6' },
 { category: 'Current Liabilities', value: 68, color: '#f59e0b' },
 { category: 'Long-term Debt', value: 95, color: '#ef4444' },
 { category: 'Equity', value: 147, color: '#10b981' },
 ].map((entry, index) => (
 <Cell key={index} fill={entry.color} />
 ))}
 </Bar>
 </BarChart>
 </ResponsiveContainer>
 </CardContent>
 </Card>
 </div>
 </TabsContent>

 {/* Risk Assessment Tab */}
 <TabsContent value="risk" className="space-y-8">
 <div className="grid lg:grid-cols-2 gap-8">
 <Card className="border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500">
 <CardHeader>
 <CardTitle>Risk Radar Analysis</CardTitle>
 <CardDescription>Multi-dimensional risk assessment</CardDescription>
 </CardHeader>
 <CardContent>
 <ResponsiveContainer width="100%" height={400}>
 <RadarChart data={riskFactors}>
 <PolarGrid stroke="#e2e8f0" />
 <PolarAngleAxis dataKey="category" stroke="#64748b" />
 <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#64748b" />
 <Radar name="Risk Score" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.5} />
 <Tooltip />
 </RadarChart>
 </ResponsiveContainer>
 </CardContent>
 </Card>

 <Card className="border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500">
 <CardHeader>
 <CardTitle>Risk Score Breakdown</CardTitle>
 <CardDescription>Individual risk component scores</CardDescription>
 </CardHeader>
 <CardContent className="space-y-4">
 {riskFactors.map((factor, index) => (
 <motion.div
 key={index}
 initial={{ x: 20, opacity: 0 }}
 animate={{ x: 0, opacity: 1 }}
 transition={{ delay: index * 0.05 }}
 className="space-y-2"
 >
 <div className="flex items-center justify-between">
 <span className="text-sm font-medium">{factor.category}</span>
 <span className="text-sm font-bold">{factor.score}/100</span>
 </div>
 <Progress value={factor.score} className="h-2" style={{ 
 // @ts-ignore
 '--progress-background': factor.color 
 }} />
 </motion.div>
 ))}
 
 <Separator className="my-4" />
 
  <div className="p-5 bg-primary/10 border border-primary/20 rounded-xl">
  <div className="flex items-center justify-between mb-2">
  <span className="font-semibold text-foreground">Overall Risk Score</span>
  <span className="text-2xl font-bold text-primary">83/100</span>
  </div>
  <Badge className="bg-secondary text-secondary-foreground border-none">Low Risk Profile</Badge>
  </div>
 </CardContent>
 </Card>
 </div>
 </TabsContent>

 {/* ML Insights Tab */}
 <TabsContent value="ml" className="space-y-8">
 <Card className="border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500">
 <CardHeader>
 <CardTitle className="flex items-center gap-2">
 <Brain className="w-5 h-5 text-primary" />
 Model Explainability (SHAP Values)
 </CardTitle>
 <CardDescription>Feature importance and contribution to credit decision</CardDescription>
 </CardHeader>
 <CardContent>
 <div className="space-y-4">
 {featureImportance.map((feature, index) => (
 <motion.div
 key={index}
 initial={{ scale: 0 }}
 animate={{ scale: 1 }}
 transition={{ delay: index * 0.1 }}
 className="space-y-2"
 >
 <div className="flex items-center justify-between">
 <div className="flex items-center gap-2">
 <Eye className="w-4 h-4 text-muted-foreground" />
 <span className="text-sm font-medium">{feature.feature}</span>
 </div>
 <div className="flex items-center gap-2">
 <span className="text-sm font-bold">{(feature.impact * 100).toFixed(0)}%</span>
 {feature.direction === "positive" ? (
 <TrendingUp className="w-4 h-4 text-green-600" />
 ) : (
 <TrendingDown className="w-4 h-4 text-red-600" />
 )}
 </div>
 </div>
 <div className="relative h-8 bg-muted rounded-full overflow-hidden">
 <motion.div
 initial={{ width: 0 }}
 animate={{ width: `${feature.impact * 100}%` }}
 transition={{ delay: index * 0.1 + 0.2, duration: 0.8 }}
 className={`h-full rounded-full ${
 feature.direction === "positive" 
 ? "bg-gradient-to-r from-green-400 to-green-600" 
 : "bg-gradient-to-r from-red-400 to-red-600"
 }`}
 />
 </div>
 </motion.div>
 ))}
 </div>

 <Separator className="my-6" />

  <div className="grid grid-cols-3 gap-4">
  <div className="p-5 bg-black/20 border border-white/5 rounded-xl shadow-[inset_0_0_15px_rgba(0,0,0,0.2)]">
  <div className="text-sm text-muted-foreground mb-1">Model Type</div>
  <div className="font-semibold text-primary">XGBoost Ensemble</div>
  </div>
  <div className="p-5 bg-black/20 border border-white/5 rounded-xl shadow-[inset_0_0_15px_rgba(0,0,0,0.2)]">
  <div className="text-sm text-muted-foreground mb-1">Training Accuracy</div>
  <div className="font-semibold text-secondary">96.8%</div>
  </div>
  <div className="p-5 bg-black/20 border border-white/5 rounded-xl shadow-[inset_0_0_15px_rgba(0,0,0,0.2)]">
  <div className="text-sm text-muted-foreground mb-1">Validation AUC-ROC</div>
  <div className="font-semibold text-accent">0.94</div>
  </div>
  </div>
 </CardContent>
 </Card>

 <Card className="border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500">
 <CardHeader>
 <CardTitle>Prediction Confidence Distribution</CardTitle>
 </CardHeader>
 <CardContent>
 <ResponsiveContainer width="100%" height={300}>
 <AreaChart data={[
 { range: '0-20%', count: 2 },
 { range: '20-40%', count: 5 },
 { range: '40-60%', count: 12 },
 { range: '60-80%', count: 28 },
 { range: '80-100%', count: 53 },
 ]}>
 <defs>
 <linearGradient id="confidence" x1="0" y1="0" x2="0" y2="1">
 <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
 <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
 </linearGradient>
 </defs>
 <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
 <XAxis dataKey="range" stroke="#64748b" />
 <YAxis stroke="#64748b" />
 <Tooltip />
 <Area type="monotone" dataKey="count" stroke="#8b5cf6" fillOpacity={1} fill="url(#confidence)" />
 </AreaChart>
 </ResponsiveContainer>
 </CardContent>
 </Card>
 </TabsContent>

 {/* Stress Testing Tab */}
 <TabsContent value="stress" className="space-y-8">
 <Card className="border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500">
 <CardHeader>
 <CardTitle className="flex items-center gap-2">
 <Zap className="w-5 h-5 text-primary" />
 Stress Testing Scenarios
 </CardTitle>
 <CardDescription>Credit performance under adverse conditions</CardDescription>
 </CardHeader>
 <CardContent>
 <div className="space-y-4">
 {stressScenarios.map((scenario, index) => (
 <motion.div
 key={index}
 initial={{ y: 20, opacity: 0 }}
 animate={{ y: 0, opacity: 1 }}
 transition={{ delay: index * 0.1 }}
  className={`p-5 rounded-xl border-2 transition-all ${
  index === 0 
  ? "border-primary/50 bg-primary/10 shadow-[inner_0_0_20px_rgba(236,72,153,0.1)]" 
  : "border-white/5 bg-black/20"
  }`}
  >
  <div className="flex items-center justify-between mb-4">
  <div>
  <h4 className="font-semibold text-foreground/90">{scenario.scenario}</h4>
  {index === 0 && (
  <Badge variant="outline" className="mt-1 text-xs text-primary border-primary/30">Current Scenario</Badge>
  )}
  </div>
  <Badge variant="outline" className={
  scenario.rating.startsWith('A') 
  ? "bg-secondary/10 text-secondary border-secondary/30" 
  : "bg-accent/10 text-accent border-accent/30"
  }>
 {scenario.rating}
 </Badge>
 </div>
 <div className="grid grid-cols-3 gap-4">
 <div>
 <div className="text-xs text-muted-foreground dark:text-muted-foreground">Probability of Default</div>
 <div className="text-lg font-bold">{scenario.pd}%</div>
 </div>
 <div>
 <div className="text-xs text-muted-foreground dark:text-muted-foreground">Credit Limit</div>
 <div className="text-lg font-bold">₹{scenario.limit} Cr</div>
 </div>
 <div>
 <div className="text-xs text-muted-foreground dark:text-muted-foreground">Impact</div>
 <div className="text-lg font-bold">
 {index === 0 ? "—" : `${((scenario.pd / stressScenarios[0].pd - 1) * 100).toFixed(0)}%`}
 </div>
 </div>
 </div>
 </motion.div>
 ))}
 </div>

 <Separator className="my-6" />

  <div className="p-5 bg-secondary/10 rounded-xl border border-secondary/30">
  <div className="flex items-start gap-3">
  <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
  <div>
  <h4 className="font-semibold text-secondary mb-1">Resilience Assessment</h4>
  <p className="text-sm text-secondary/80">
 The applicant demonstrates strong resilience across stress scenarios. 
 Even under severe recession conditions, the credit rating remains investment grade with acceptable default probability.
 </p>
 </div>
 </div>
 </div>
 </CardContent>
 </Card>
 </TabsContent>

 {/* CAM Preview Tab */}
 <TabsContent value="cam" className="space-y-8">
 <Card className="border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500">
 <CardHeader>
 <CardTitle className="flex items-center gap-2">
 <FileText className="w-5 h-5 text-primary" />
 Credit Appraisal Memorandum (CAM) - Preview
 </CardTitle>
 <CardDescription>RBI compliant comprehensive credit assessment report</CardDescription>
 </CardHeader>
 <CardContent className="space-y-6">
 {/* CAM Structure */}
 <div className="space-y-4">
 <div className="p-5 bg-black/20 rounded-xl border border-white/5">
 <h3 className="font-semibold mb-2">1. Executive Summary</h3>
 <p className="text-sm text-muted-foreground dark:text-muted-foreground">
 Brief overview of applicant, facility requested, recommendation, and key decision factors.
 </p>
 </div>

 <div className="p-5 bg-black/20 rounded-xl border border-white/5">
 <h3 className="font-semibold mb-2">2. Borrower Profile</h3>
 <ul className="text-sm text-muted-foreground dark:text-muted-foreground list-disc list-inside space-y-1">
 <li>Company background and management</li>
 <li>Business model and operations</li>
 <li>Industry analysis and positioning</li>
 <li>Promoter background and governance</li>
 </ul>
 </div>

 <div className="p-5 bg-black/20 rounded-xl border border-white/5">
 <h3 className="font-semibold mb-2">3. Financial Analysis</h3>
 <ul className="text-sm text-muted-foreground dark:text-muted-foreground list-disc list-inside space-y-1">
 <li>Historical financial performance (3 years)</li>
 <li>Ratio analysis and trend assessment</li>
 <li>Cash flow analysis</li>
 <li>Projections and assumptions</li>
 </ul>
 </div>

 <div className="p-5 bg-black/20 rounded-xl border border-white/5">
 <h3 className="font-semibold mb-2">4. Credit Risk Assessment</h3>
 <ul className="text-sm text-muted-foreground dark:text-muted-foreground list-disc list-inside space-y-1">
 <li>AI-powered probability of default: {probabilityOfDefault}%</li>
 <li>Risk rating: {riskRating} (Investment Grade)</li>
 <li>SWOT analysis</li>
 <li>Key risk factors and mitigants</li>
 </ul>
 </div>

 <div className="p-5 bg-black/20 rounded-xl border border-white/5">
 <h3 className="font-semibold mb-2">5. Facility Structure & Terms</h3>
 <ul className="text-sm text-muted-foreground dark:text-muted-foreground list-disc list-inside space-y-1">
 <li>Recommended limit: ₹{recommendedLimit} Crores</li>
 <li>Pricing: MCLR + 2.50% (indicative)</li>
 <li>Tenor: 12 months, renewable</li>
 <li>Security: Primary and collateral details</li>
 </ul>
 </div>

 <div className="p-5 bg-black/20 rounded-xl border border-white/5">
 <h3 className="font-semibold mb-2">6. Compliance & Due Diligence</h3>
 <ul className="text-sm text-muted-foreground dark:text-muted-foreground list-disc list-inside space-y-1">
 <li>KYC and AML verification: Completed</li>
 <li>Legal due diligence: No adverse findings</li>
 <li>Regulatory compliance: Satisfactory</li>
 <li>Credit bureau check: No delinquency</li>
 </ul>
 </div>

 <div className="p-5 bg-black/20 rounded-xl border border-white/5">
 <h3 className="font-semibold mb-2">7. AI Model Explainability</h3>
 <ul className="text-sm text-muted-foreground dark:text-muted-foreground list-disc list-inside space-y-1">
 <li>Model confidence score: {confidenceScore}%</li>
 <li>Key decision drivers with SHAP values</li>
 <li>Stress test results and scenario analysis</li>
 <li>Bias detection report: No significant bias detected</li>
 </ul>
 </div>

  <div className="p-5 bg-primary/10 rounded-xl border-2 border-primary/30 shadow-[inset_0_0_20px_rgba(236,72,153,0.1)]">
  <h3 className="font-semibold text-primary mb-2">8. Recommendation & Approval</h3>
  <div className="flex items-center gap-2 mb-3">
  <Badge className="bg-secondary text-secondary-foreground border-none">APPROVED</Badge>
  <span className="text-sm text-foreground/80">Subject to standard terms and conditions</span>
  </div>
  <p className="text-sm text-muted-foreground mt-2">
  <strong>Prepared by:</strong> AI Credit Engine v3.2<br />
  <strong>Reviewed by:</strong> Credit Officer (Human-in-the-loop)<br />
  <strong>Date:</strong> {new Date().toLocaleDateString('en-IN')}
  </p>
  </div>
 </div>

 <div className="flex gap-3">
 <Button className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600">
 <Download className="w-4 h-4 mr-2" />
 Download Full CAM (PDF)
 </Button>
 <Button variant="outline" className="flex-1">
 <FileText className="w-4 h-4 mr-2" />
 Export to Excel
 </Button>
 </div>
 </CardContent>
 </Card>
 </TabsContent>
 </Tabs>
 </motion.div>
 );
}
