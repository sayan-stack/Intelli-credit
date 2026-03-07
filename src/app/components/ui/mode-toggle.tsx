import { Settings, Check } from "lucide-react"
import { Button } from "./button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet"
import { useTheme } from "./theme-provider"
import { cn } from "./utils"

export function ModeToggle() {
  const { theme, setTheme, colorTheme, setColorTheme } = useTheme()

  const displayModes = [
    { id: "light", label: "Light Mode" },
    { id: "dark", label: "Dark Mode" },
    { id: "system", label: "System Default" },
  ] as const

  const colorThemes = [
    { id: "default", label: "Default (Blue)" },
    { id: "green", label: "Emerald Green" },
    { id: "rose", label: "Rose Red" },
    { id: "neon-purple", label: "✨ Neon Purple Glow" },
    { id: "neon-cyan", label: "✨ Neon Cyan Glow" },
    { id: "bronze", label: "🔥 Bronze Glow" },
    { id: "cosmic-blue", label: "🌌 Cosmic Blue" },
  ] as const

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="text-slate-500 dark:text-slate-400">
          <Settings className="h-5 w-5" />
          <span className="sr-only">Open Settings</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] sm:w-[540px] overflow-y-auto bg-background/40 backdrop-blur-2xl border-l border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
        <SheetHeader>
          <SheetTitle className="text-2xl font-bold">Appearance Settings</SheetTitle>
          <SheetDescription className="text-foreground/70">
            Customize how Intelli-Credit looks and feels on your device.
          </SheetDescription>
        </SheetHeader>

        <div className="py-6 space-y-8">

          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground uppercase tracking-wider opacity-80">Color Theme</h4>
            <div className="grid gap-3">
              {colorThemes.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setColorTheme(c.id as any)
                    // Auto-switch specific themes to dark mode for best effect
                    if ((c.id.includes("neon") || c.id === "bronze" || c.id === "cosmic-blue") && theme !== "dark") {
                      setTheme("dark")
                    }
                  }}
                  className={cn(
                    "flex items-center justify-between px-5 py-4 border rounded-xl text-sm transition-all duration-300 text-left relative overflow-hidden",
                    colorTheme === c.id
                      ? "border-primary/50 bg-primary/20 text-primary font-medium shadow-[inset_0_0_20px_rgba(236,72,153,0.2)]"
                      : "border-white/10 bg-white/5 hover:bg-white/10 text-foreground"
                  )}
                >
                  <span className="relative z-10">{c.label}</span>
                  {colorTheme === c.id && <Check className="h-5 w-5 relative z-10" />}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground uppercase tracking-wider opacity-80">Display Mode</h4>
            <div className="grid gap-3">
              {displayModes.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setTheme(m.id as any)}
                  className={cn(
                    "flex items-center justify-between px-5 py-4 border rounded-xl text-sm transition-all duration-300 text-left relative overflow-hidden",
                    theme === m.id
                      ? "border-secondary/50 bg-secondary/20 text-secondary font-medium shadow-[inset_0_0_20px_rgba(6,182,212,0.2)]"
                      : "border-white/10 bg-white/5 hover:bg-white/10 text-foreground"
                  )}
                >
                  <span className="relative z-10">{m.label}</span>
                  {theme === m.id && <Check className="h-5 w-5 relative z-10" />}
                </button>
              ))}
            </div>
          </div>

        </div>
      </SheetContent>
    </Sheet>
  )
}
