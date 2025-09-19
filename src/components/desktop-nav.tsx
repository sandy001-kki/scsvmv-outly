"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Shield, Users, Home, PanelLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { useState } from "react";
import { Logo } from "./logo";

const navLinks: Record<string, { href: string; label: string; icon: React.ElementType }[]> = {
  resident: [
    { href: "/resident", label: "My Dashboard", icon: LayoutDashboard },
  ],
  admin: [
    { href: "/admin", label: "Admin", icon: Users },
  ],
  security: [
    { href: "/security", label: "Security", icon: Shield },
  ],
};


export function DesktopNav() {
  const pathname = usePathname();
  const currentRole = pathname.split('/')[1];
  const [isCollapsed, setIsCollapsed] = useState(false);

  const linksToShow = navLinks[currentRole] || [];

  const isLoginPage = ['/resident/login', '/admin/login', '/security/login'].includes(pathname);
  const isHomePage = pathname === '/';

  if (isLoginPage || isHomePage) {
    return null;
  }

  return (
    <aside className={cn("hidden md:flex flex-col border-r bg-background transition-all duration-300", isCollapsed ? "w-16" : "w-64")}>
      <div className={cn("flex h-16 items-center border-b px-3", isCollapsed ? "justify-center" : "justify-between")}>
        {!isCollapsed && (
             <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
                Student local outpass
             </Link>
        )}
        <Button variant="ghost" size="icon" onClick={() => setIsCollapsed(!isCollapsed)}>
            <PanelLeft className="h-5 w-5" />
            <span className="sr-only">Toggle Sidebar</span>
        </Button>
      </div>
        <div className="flex-1 overflow-auto py-2">
          <nav className="grid items-start px-4 text-sm font-medium">
              <Link
                href="/"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                   isCollapsed && "justify-center"
                )}
                 title="Home"
              >
                <Home className="h-4 w-4" />
                {!isCollapsed && "Home"}
              </Link>
            {linksToShow.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  pathname.startsWith(href) && href !== '/' && "bg-muted text-primary",
                  isCollapsed && "justify-center"
                )}
                title={label}
              >
                <Icon className="h-4 w-4" />
                {!isCollapsed && label}
              </Link>
            ))}
          </nav>
        </div>
    </aside>
  );
}
