import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { 
 FileText, 
 Upload, 
 CheckCircle2, 
 Clock, 
 AlertCircle, 
 TrendingUp,
 FileSpreadsheet,
 FileBarChart,
 Scale,
 Newspaper,
 Users,
 Loader2
} from "lucide-react";
import { toast } from "sonner";

interface Document {
 id: string;
 name: string;
 category: string;
 status: "pending" | "uploading" | "uploaded" | "processing" | "verified";
 size?: string;
 icon: any;
 required: boolean;
}

export default function DataInputPage() {
 const navigate = useNavigate();
 const [activeTab, setActiveTab] = useState("structured");
 const [processing, setProcessing] = useState(false);
 const [uploadProgress, setUploadProgress] = useState(0);

 const [documents, setDocuments] = useState<Document[]>([
 { id: "gst", name: "GST Returns", category: "structured", status: "pending", icon: FileSpreadsheet, required: true },
 { id: "itr", name: "Income Tax Returns", category: "structured", status: "pending", icon: FileSpreadsheet, required: true },
 { id: "bank", name: "Bank Statements", category: "structured", status: "pending", icon: FileSpreadsheet, required: true },
 { id: "annual", name: "Annual Reports", category: "unstructured", status: "pending", icon: FileBarChart, required: true },
 { id: "board", name: "Board Minutes", category: "unstructured", status: "pending", icon: FileText, required: false },
 { id: "rating", name: "Credit Rating Report", category: "unstructured", status: "pending", icon: TrendingUp, required: false },
 { id: "mca", name: "MCA Filings", category: "external", status: "pending", icon: Scale, required: true },
 { id: "news", name: "News & Media Intelligence", category: "external", status: "pending", icon: Newspaper, required: false },
 { id: "site", name: "Site Visit Notes", category: "primary", status: "pending", icon: FileText, required: false },
 { id: "interview", name: "Management Interview", category: "primary", status: "pending", icon: Users, required: false },
 ]);

 const handleFileUpload = (docId: string) => {
 setDocuments(docs =>
 docs.map(doc =>
 doc.id === docId ? { ...doc, status: "uploading" as const } : doc
 )
 );

 // Simulate upload
 let progress = 0;
 const interval = setInterval(() => {
 progress += 10;
 setUploadProgress(progress);
 
 if (progress >= 100) {
 clearInterval(interval);
 setDocuments(docs =>
 docs.map(doc =>
 doc.id === docId 
 ? { ...doc, status: "verified" as const, size: `${Math.floor(Math.random() * 5 + 1)} MB` } 
 : doc
 )
 );
 setUploadProgress(0);
 toast.success("Document uploaded and verified successfully!");
 }
 }, 200);
 };

 const handleAutoFetch = (docId: string) => {
 setDocuments(docs =>
 docs.map(doc =>
 doc.id === docId ? { ...doc, status: "processing" as const } : doc
 )
 );

 setTimeout(() => {
 setDocuments(docs =>
 docs.map(doc =>
 doc.id === docId 
 ? { ...doc, status: "verified" as const, size: "Auto-fetched" } 
 : doc
 )
 );
 toast.success("Data fetched and verified successfully!");
 }, 2000);
 };

 const handleSubmitForAnalysis = () => {
 const requiredDocs = documents.filter(d => d.required);
 const uploadedRequired = requiredDocs.filter(d => d.status === "verified");

 if (uploadedRequired.length < requiredDocs.length) {
 toast.error("Please upload all required documents before proceeding");
 return;
 }

 setProcessing(true);
 toast.loading("Initiating AI-powered analysis...");

 setTimeout(() => {
 sessionStorage.setItem("documentsData", JSON.stringify(documents));
 navigate("/results");
 }, 3000);
 };

 const getCategoryDocs = (category: string) => {
 return documents.filter(d => d.category === category);
 };

 const getUploadedCount = (category: string) => {
 return getCategoryDocs(category).filter(d => d.status === "verified").length;
 };

 const getTotalCount = (category: string) => {
 return getCategoryDocs(category).length;
 };

 const getStatusIcon = (status: string) => {
 switch (status) {
 case "verified":
 return <CheckCircle2 className="w-4 h-4 text-green-600" />;
 case "uploading":
 case "processing":
 return <Loader2 className="w-4 h-4 text-primary animate-spin" />;
 default:
 return <Clock className="w-4 h-4 text-muted-foreground" />;
 }
 };

  const categories = [
    { id: "structured", label: "Structured Data", icon: FileSpreadsheet, colorClass: "text-primary", bgClass: "bg-primary/10", borderClass: "border-primary/50" },
    { id: "unstructured", label: "Unstructured Data", icon: FileText, colorClass: "text-secondary", bgClass: "bg-secondary/10", borderClass: "border-secondary/50" },
    { id: "external", label: "External Intelligence", icon: Newspaper, colorClass: "text-accent", bgClass: "bg-accent/10", borderClass: "border-accent/50" },
    { id: "primary", label: "Primary Research", icon: Users, colorClass: "text-primary", bgClass: "bg-primary/10", borderClass: "border-primary/50" },
  ];

 const totalUploaded = documents.filter(d => d.status === "verified").length;
 const totalDocs = documents.length;
 const overallProgress = (totalUploaded / totalDocs) * 100;

 return (
 <motion.div
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 className="space-y-6"
 >
 {/* Header */}
 <div className="flex items-center justify-between">
 <div>
 <h1 className="text-3xl font-bold text-foreground">Document Submission</h1>
 <p className="text-muted-foreground dark:text-muted-foreground mt-1">
 Upload financial data and documents for AI-powered credit analysis
 </p>
        <Badge variant="outline" className="text-primary border-primary/30 bg-primary/10">
          Step 2 of 3
        </Badge>
      </div>
 </div>

      {/* Progress Overview */}
      <Card className="border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500 pattern-diagonal">
 <CardContent className="pt-6 relative z-10">
 <div className="flex items-center justify-between mb-4">
 <div>
 <h3 className="font-semibold text-lg">Overall Upload Progress</h3>
 <p className="text-sm text-muted-foreground dark:text-muted-foreground">
 {totalUploaded} of {totalDocs} documents processed
 </p>
 </div>
 <div className="text-right">
 <div className="text-3xl font-bold text-primary">{Math.round(overallProgress)}%</div>
 <p className="text-xs text-muted-foreground dark:text-muted-foreground">Complete</p>
 </div>
 </div>
 <Progress value={overallProgress} className="h-3" />
 </CardContent>
 </Card>

 {/* Category Cards */}
 <div className="grid grid-cols-4 gap-4">
 {categories.map((cat, index) => {
 const Icon = cat.icon;
 const uploaded = getUploadedCount(cat.id);
 const total = getTotalCount(cat.id);
 const percentage = total > 0 ? (uploaded / total) * 100 : 0;

 return (
 <motion.button
 key={cat.id}
 onClick={() => setActiveTab(cat.id)}
 whileHover={{ scale: 1.02, y: -2 }}
 whileTap={{ scale: 0.98 }}
 className={`p-4 rounded-xl border-2 transition-all relative overflow-hidden ${
                    activeTab === cat.id
                      ? `${cat.borderClass} ${cat.bgClass}`
                      : "border-border bg-card hover:border-border"
                  } ${
                    index === 0 ? 'pattern-radial' : 
                    index === 1 ? 'pattern-flare' : 
                    index === 2 ? 'pattern-wave' : 
                    index === 3 ? 'pattern-diagonal' : ''
                  }`}
                >
                  <div className="relative z-10">
                  <Icon className={`w-8 h-8 mx-auto mb-2 ${
                    activeTab === cat.id ? cat.colorClass : "text-muted-foreground"
                  }`} />
 <h4 className="font-semibold text-sm mb-1">{cat.label}</h4>
 <p className="text-xs text-muted-foreground dark:text-muted-foreground mb-2">
 {uploaded}/{total} uploaded
 </p>
 <Progress value={percentage} className="h-1.5" />
 </div>
 </motion.button>
 );
 })}
 </div>

 {/* Document Upload Area */}
 <Card className="border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500 pattern-radial">
 <Tabs value={activeTab} onValueChange={setActiveTab}>
 <CardHeader className="relative z-10">
 <TabsList className="grid grid-cols-4 w-full">
 {categories.map((cat) => (
 <TabsTrigger key={cat.id} value={cat.id}>
 {cat.label}
 </TabsTrigger>
 ))}
 </TabsList>
 </CardHeader>

 <CardContent className="relative z-10">
 {categories.map((cat) => (
 <TabsContent key={cat.id} value={cat.id} className="space-y-4">
 {getCategoryDocs(cat.id).map((doc, index) => {
 const Icon = doc.icon;
 return (
 <motion.div
 key={doc.id}
 initial={{ opacity: 0, x: -20 }}
 animate={{ opacity: 1, x: 0 }}
 transition={{ delay: index * 0.05 }}
 >
                      <Card className={`border ${
                        doc.status === "verified" 
                          ? "border-primary/50 bg-primary/10 text-primary" 
                          : "border-border"
                      }`}>
 <CardContent className="p-4">
 <div className="flex items-center justify-between">
 <div className="flex items-center gap-4 flex-1">
                              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                                doc.status === "verified"
                                  ? "bg-primary/20"
                                  : "bg-muted"
                              }`}>
                                <Icon className={`w-6 h-6 ${
                                  doc.status === "verified"
                                    ? "text-primary"
                                    : "text-muted-foreground dark:text-muted-foreground"
                                }`} />
 </div>
 <div className="flex-1">
 <div className="flex items-center gap-2">
 <h4 className="font-semibold">{doc.name}</h4>
 {doc.required && (
 <Badge variant="outline" className="text-xs">Required</Badge>
 )}
 </div>
 <div className="flex items-center gap-2 mt-1">
 {getStatusIcon(doc.status)}
 <p className="text-sm text-muted-foreground dark:text-muted-foreground capitalize">
 {doc.status === "verified" ? `Verified • ${doc.size}` : doc.status}
 </p>
 </div>
 {doc.status === "uploading" && (
 <Progress value={uploadProgress} className="h-1.5 mt-2" />
 )}
 </div>
 </div>

 <div className="flex items-center gap-2">
 {doc.status === "pending" && (
 <>
 {cat.id === "external" ? (
 <Button
 onClick={() => handleAutoFetch(doc.id)}
 variant="outline"
 size="sm"
 >
 <TrendingUp className="w-4 h-4 mr-2" />
 Auto-Fetch
 </Button>
 ) : (
 <Button
 onClick={() => handleFileUpload(doc.id)}
 variant="outline"
 size="sm"
 >
 <Upload className="w-4 h-4 mr-2" />
 Upload
 </Button>
 )}
 </>
 )}
 </div>
 </div>
 </CardContent>
 </Card>
 </motion.div>
 );
 })}
 </TabsContent>
 ))}
 </CardContent>
 </Tabs>
 </Card>

 {/* Action Buttons */}
 <div className="flex items-center justify-between">
 <div className="flex items-center gap-2 text-sm text-muted-foreground dark:text-muted-foreground">
 <AlertCircle className="w-4 h-4" />
 <span>All required documents must be uploaded before analysis</span>
 </div>
 <Button
 onClick={handleSubmitForAnalysis}
 disabled={processing || documents.filter(d => d.required).some(d => d.status !== "verified")}
          size="lg"
          className="bg-primary hover:opacity-90 text-primary-foreground border-none"
        >
 {processing ? (
 <>
 <Loader2 className="w-4 h-4 mr-2 animate-spin" />
 Processing...
 </>
 ) : (
 <>
 <TrendingUp className="w-4 h-4 mr-2" />
 Submit for AI Analysis
 </>
 )}
 </Button>
 </div>
 </motion.div>
 );
}
