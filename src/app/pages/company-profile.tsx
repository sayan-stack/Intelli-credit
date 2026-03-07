import { useState } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Building2, MapPin, Users, Calendar, DollarSign, TrendingUp, Save, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function CompanyProfilePage() {
 const [saved, setSaved] = useState(false);
 const [profile, setProfile] = useState({
 companyName: sessionStorage.getItem("companyName") || "",
 cin: "",
 industry: "",
 sector: "",
 yearEstablished: "",
 annualRevenue: "",
 employeeCount: "",
 address: "",
 city: "",
 state: "",
 pincode: "",
 website: "",
 primaryContact: "",
 designation: "",
 phone: "",
 businessDescription: "",
 });

 const handleSave = () => {
 sessionStorage.setItem("companyProfile", JSON.stringify(profile));
 setSaved(true);
 toast.success("Company profile saved successfully!");
 
 setTimeout(() => setSaved(false), 2000);
 };

 const industries = [
 "Manufacturing",
 "Information Technology",
 "Healthcare & Pharmaceuticals",
 "Financial Services",
 "Retail & E-commerce",
 "Infrastructure & Construction",
 "Automotive",
 "FMCG",
 "Textiles",
 "Energy & Power",
 ];

 const containerVariants = {
 hidden: { opacity: 0 },
 visible: {
 opacity: 1,
 transition: {
 staggerChildren: 0.1,
 },
 },
 };

 const itemVariants: any = {
 hidden: { y: 20, opacity: 0 },
 visible: {
 y: 0,
 opacity: 1,
 transition: { type: "spring", stiffness: 300, damping: 24 },
 },
 };

 return (
 <motion.div
 variants={containerVariants}
 initial="hidden"
 animate="visible"
 className="space-y-6"
 >
 {/* Header */}
 <motion.div variants={itemVariants} className="flex items-center justify-between">
 <div>
 <h1 className="text-3xl font-bold text-foreground">Company Profile</h1>
 <p className="text-muted-foreground dark:text-muted-foreground mt-1">
 Complete your company information for accurate credit assessment
 </p>
        <Badge variant="outline" className="text-primary border-primary/30 bg-primary/10">
          Step 1 of 3
        </Badge>
 </div>
 </motion.div>

 {/* Quick Stats */}
 <motion.div variants={itemVariants} className="grid grid-cols-4 gap-4">
          {[
            { label: "Profile Completion", value: "75%", icon: TrendingUp, colorClass: "text-primary bg-primary/10", containerClass: "border-primary/20" },
            { label: "Documents Required", value: "8", icon: Building2, colorClass: "text-secondary bg-secondary/10", containerClass: "border-secondary/20" },
            { label: "Est. Processing Time", value: "5 mins", icon: Calendar, colorClass: "text-accent bg-accent/10", containerClass: "border-accent/20" },
            { label: "Confidence Score", value: "High", icon: CheckCircle2, colorClass: "text-primary bg-primary/10", containerClass: "border-primary/20" },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02, y: -2 }}
                className={`bg-card p-4 rounded-xl border shadow-sm ${stat.containerClass} ${
                  index === 0 ? 'pattern-radial' : 
                  index === 1 ? 'pattern-flare' : 
                  index === 2 ? 'pattern-wave' : 
                  index === 3 ? 'pattern-diagonal' : 'pattern-radial'
                }`}
              >
                <div className="flex items-center gap-3 relative z-10">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.colorClass}`}>
                    <Icon className="w-5 h-5 currentColor" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <p className="text-lg font-bold text-foreground drop-shadow-md">{stat.value}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
 </motion.div>

 {/* Main Form */}
 <div className="grid lg:grid-cols-3 gap-6">
 {/* Company Details */}
 <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
 <Card className="border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500 pattern-wave">
 <CardHeader>
 <div className="flex items-center gap-2">
 <Building2 className="w-5 h-5 text-primary" />
 <CardTitle>Company Details</CardTitle>
 </div>
 <CardDescription>Basic information about your organization</CardDescription>
 </CardHeader>
 <CardContent className="space-y-4">
 <div className="grid grid-cols-2 gap-4">
 <div className="space-y-2">
 <Label htmlFor="companyName">Legal Company Name *</Label>
 <Input
 id="companyName"
 value={profile.companyName}
 onChange={(e) => setProfile({ ...profile, companyName: e.target.value })}
 placeholder="Acme Corporation Pvt. Ltd."
 />
 </div>
 <div className="space-y-2">
 <Label htmlFor="cin">CIN Number *</Label>
 <Input
 id="cin"
 value={profile.cin}
 onChange={(e) => setProfile({ ...profile, cin: e.target.value })}
 placeholder="U12345MH2020PTC123456"
 />
 </div>
 </div>

 <div className="grid grid-cols-2 gap-4">
 <div className="space-y-2">
 <Label htmlFor="industry">Industry *</Label>
 <Select value={profile.industry} onValueChange={(value) => setProfile({ ...profile, industry: value })}>
 <SelectTrigger>
 <SelectValue placeholder="Select industry" />
 </SelectTrigger>
 <SelectContent>
 {industries.map((ind) => (
 <SelectItem key={ind} value={ind}>
 {ind}
 </SelectItem>
 ))}
 </SelectContent>
 </Select>
 </div>
 <div className="space-y-2">
 <Label htmlFor="sector">Business Sector</Label>
 <Input
 id="sector"
 value={profile.sector}
 onChange={(e) => setProfile({ ...profile, sector: e.target.value })}
 placeholder="e.g., B2B SaaS, Manufacturing"
 />
 </div>
 </div>

 <div className="grid grid-cols-3 gap-4">
 <div className="space-y-2">
 <Label htmlFor="yearEstablished">Year Established *</Label>
 <Input
 id="yearEstablished"
 type="number"
 value={profile.yearEstablished}
 onChange={(e) => setProfile({ ...profile, yearEstablished: e.target.value })}
 placeholder="2020"
 />
 </div>
 <div className="space-y-2">
 <Label htmlFor="annualRevenue">Annual Revenue (₹ Cr) *</Label>
 <Input
 id="annualRevenue"
 type="number"
 value={profile.annualRevenue}
 onChange={(e) => setProfile({ ...profile, annualRevenue: e.target.value })}
 placeholder="100"
 />
 </div>
 <div className="space-y-2">
 <Label htmlFor="employeeCount">Employee Count *</Label>
 <Input
 id="employeeCount"
 type="number"
 value={profile.employeeCount}
 onChange={(e) => setProfile({ ...profile, employeeCount: e.target.value })}
 placeholder="500"
 />
 </div>
 </div>

 <div className="space-y-2">
 <Label htmlFor="businessDescription">Business Description</Label>
 <Textarea
 id="businessDescription"
 value={profile.businessDescription}
 onChange={(e) => setProfile({ ...profile, businessDescription: e.target.value })}
 placeholder="Describe your core business activities, products, and services..."
 rows={4}
 />
 </div>
 </CardContent>
 </Card>

 <Card className="border-0 shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500">
 <CardHeader>
 <div className="flex items-center gap-2">
 <MapPin className="w-5 h-5 text-primary" />
 <CardTitle>Registered Address</CardTitle>
 </div>
 <CardDescription>Primary business location</CardDescription>
 </CardHeader>
 <CardContent className="space-y-4">
 <div className="space-y-2">
 <Label htmlFor="address">Street Address *</Label>
 <Input
 id="address"
 value={profile.address}
 onChange={(e) => setProfile({ ...profile, address: e.target.value })}
 placeholder="123, Business Park, Sector 5"
 />
 </div>

 <div className="grid grid-cols-3 gap-4">
 <div className="space-y-2">
 <Label htmlFor="city">City *</Label>
 <Input
 id="city"
 value={profile.city}
 onChange={(e) => setProfile({ ...profile, city: e.target.value })}
 placeholder="Mumbai"
 />
 </div>
 <div className="space-y-2">
 <Label htmlFor="state">State *</Label>
 <Input
 id="state"
 value={profile.state}
 onChange={(e) => setProfile({ ...profile, state: e.target.value })}
 placeholder="Maharashtra"
 />
 </div>
 <div className="space-y-2">
 <Label htmlFor="pincode">Pincode *</Label>
 <Input
 id="pincode"
 value={profile.pincode}
 onChange={(e) => setProfile({ ...profile, pincode: e.target.value })}
 placeholder="400001"
 />
 </div>
 </div>

 <div className="space-y-2">
 <Label htmlFor="website">Website</Label>
 <Input
 id="website"
 value={profile.website}
 onChange={(e) => setProfile({ ...profile, website: e.target.value })}
 placeholder="https://www.company.com"
 />
 </div>
 </CardContent>
 </Card>

 <Card className="border-0 shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500">
 <CardHeader>
 <div className="flex items-center gap-2">
 <Users className="w-5 h-5 text-primary" />
 <CardTitle>Primary Contact</CardTitle>
 </div>
 <CardDescription>Authorized signatory details</CardDescription>
 </CardHeader>
 <CardContent className="space-y-4">
 <div className="grid grid-cols-2 gap-4">
 <div className="space-y-2">
 <Label htmlFor="primaryContact">Contact Name *</Label>
 <Input
 id="primaryContact"
 value={profile.primaryContact}
 onChange={(e) => setProfile({ ...profile, primaryContact: e.target.value })}
 placeholder="Rajesh Kumar"
 />
 </div>
 <div className="space-y-2">
 <Label htmlFor="designation">Designation *</Label>
 <Input
 id="designation"
 value={profile.designation}
 onChange={(e) => setProfile({ ...profile, designation: e.target.value })}
 placeholder="Chief Financial Officer"
 />
 </div>
 </div>

 <div className="space-y-2">
 <Label htmlFor="phone">Phone Number *</Label>
 <Input
 id="phone"
 value={profile.phone}
 onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
 placeholder="+91 98765 43210"
 />
 </div>
 </CardContent>
 </Card>
 </motion.div>

 {/* Sidebar */}
 <motion.div variants={itemVariants} className="space-y-6">
        <Card className="border-border shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500">
          <CardHeader>
            <CardTitle className="text-lg text-primary">Required Documents</CardTitle>
            <CardDescription>You'll need these in the next step</CardDescription>
          </CardHeader>
 <CardContent className="space-y-3">
 {[
 "GST Returns (Last 12 months)",
 "Income Tax Returns (3 years)",
 "Bank Statements (12 months)",
 "Annual Reports",
 "Board Minutes",
 "Credit Rating Report",
 "Legal Documents",
 "MCA Compliance Certificate",
 ].map((doc, index) => (
 <motion.div
 key={index}
 initial={{ x: 20, opacity: 0 }}
 animate={{ x: 0, opacity: 1 }}
 transition={{ delay: 0.5 + index * 0.05 }}
 className="flex items-center gap-2 text-sm"
 >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-foreground">{doc}</span>
 </motion.div>
 ))}
 </CardContent>
 </Card>

 <Card className="border-0 shadow-lg shadow-[var(--box-shadow-neon)] transition-shadow duration-500">
 <CardHeader>
 <CardTitle className="text-lg">AI Assessment Preview</CardTitle>
 </CardHeader>
 <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-card border border-border rounded-lg">
                <span className="text-sm text-muted-foreground">Industry Risk</span>
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
                  Low
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-card border border-border rounded-lg">
                <span className="text-sm text-muted-foreground">Company Age</span>
                <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30">
                  Medium
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-card border border-border rounded-lg">
                <span className="text-sm text-muted-foreground">Size Category</span>
                <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/30">
                  Mid-Market
                </Badge>
              </div>
 </CardContent>
 </Card>

        <Button
          onClick={handleSave}
          className="w-full bg-primary hover:opacity-90 text-primary-foreground border-none"
          size="lg"
        >
 {saved ? (
 <>
 <CheckCircle2 className="w-4 h-4 mr-2" />
 Saved Successfully
 </>
 ) : (
 <>
 <Save className="w-4 h-4 mr-2" />
 Save Profile
 </>
 )}
 </Button>
 </motion.div>
 </div>
 </motion.div>
 );
}
