import { Outlet, useNavigate, useLocation } from "react-router";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { LogOut, Building2, FileText, BarChart3, Search, Bell, User } from "lucide-react";
import { ModeToggle } from "../components/ui/mode-toggle";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [companyName, setCompanyName] = useState("");

  useEffect(() => {
    // Check if user is logged in
    const storedCompany = sessionStorage.getItem("companyName");
    if (!storedCompany) {
      navigate("/");
      return;
    }
    setCompanyName(storedCompany);
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  const navItems = [
    { path: "/profile", label: "Company Profile", icon: Building2 },
    { path: "/submit", label: "Submit Application", icon: FileText },
    { path: "/results", label: "Analysis & Results", icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-background p-3 md:p-5">
      {/* Outer App Shell — rounded container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-[calc(100vh-2.5rem)] bg-card/40 backdrop-blur-xl rounded-3xl border border-border overflow-hidden shadow-2xl"
      >
        {/* ── Unified Header Bar ── */}
        <motion.header
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="border-b border-border/60 bg-card/30 backdrop-blur-2xl"
        >
          <div className="px-6 py-4 flex items-center gap-4">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shrink-0"
            >
              <span className="text-lg font-bold text-primary-foreground">IC</span>
            </motion.div>

            {/* Search Bar */}
            <div className="relative flex-1 max-w-xs hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search here ..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/40 transition-all"
              />
            </div>

            {/* Navigation Pills */}
            <nav className="flex items-center gap-1 ml-2">
              {navItems.map((item, index) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;

                return (
                  <motion.button
                    key={item.path}
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    onClick={() => navigate(item.path)}
                    className={`relative px-4 py-2.5 text-sm font-medium rounded-xl transition-all whitespace-nowrap ${
                      isActive
                        ? "bg-primary/15 text-primary shadow-sm border border-primary/20"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      <span className="hidden lg:inline">{item.label}</span>
                    </div>
                  </motion.button>
                );
              })}
            </nav>

            {/* Right Side: Notifications, Profile, Settings, Logout */}
            <div className="flex items-center gap-3 ml-auto">
              {/* Notification Bell */}
              <button className="relative p-2.5 rounded-xl bg-muted/30 border border-border hover:bg-muted/50 transition-all">
                <Bell className="w-4 h-4 text-muted-foreground" />
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-blue-500 rounded-full border-2 border-card" />
              </button>

              {/* User Profile Pill */}
              <div className="hidden sm:flex items-center gap-3 pl-3 pr-4 py-1.5 rounded-2xl bg-muted/20 border border-border">
                <div className="w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center">
                  <User className="w-4 h-4 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-foreground leading-tight">
                    {companyName || "User"}
                  </p>
                  <p className="text-[11px] text-muted-foreground leading-tight">Enterprise</p>
                </div>
              </div>

              <ModeToggle />

              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="gap-2 rounded-xl"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </motion.header>

        {/* ── Main Content Area ── */}
        <main className="p-6 md:p-8">
          <Outlet />
        </main>
      </motion.div>
    </div>
  );
}

