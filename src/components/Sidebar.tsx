import { LayoutDashboard, ArrowLeftRight, ShieldAlert, Settings, LogOut, Shield, Users } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/transactions", icon: ArrowLeftRight, label: "Transactions" },
  { to: "/alerts", icon: ShieldAlert, label: "Alerts" },
  { to: "/admin", icon: Users, label: "Admin Panel" },
  { to: "/settings", icon: Settings, label: "Settings" },
];

const AppSidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-16 flex-col items-center border-r border-border bg-card/50 py-6 backdrop-blur-xl lg:w-56">
      <div className="mb-8 flex items-center gap-2 px-4">
        <Shield className="h-7 w-7 text-primary" />
        <span className="hidden font-display text-sm font-bold tracking-wider text-primary lg:block">
          RURAL SHIELD
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 w-full px-2">
        {navItems.map(item => {
          const isActive = location.pathname === item.to;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-all",
                isActive
                  ? "bg-primary/10 text-primary glow-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              <span className="hidden lg:block">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <button className="flex items-center gap-3 px-3 py-3 text-sm text-muted-foreground transition-all hover:text-destructive">
        <LogOut className="h-5 w-5" />
        <span className="hidden lg:block">Logout</span>
      </button>
    </aside>
  );
};

export default AppSidebar;
