"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, LayoutDashboard, Shield, Users, Home } from "lucide-react";

import { cn } from "@/lib/utils";

const commonLinks = [
    { href: "/", label: "Home", icon: Home },
];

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

  const linksToShow = navLinks[currentRole] || [];

  if (['', 'resident', 'admin', 'security'].every(p => !pathname.startsWith(`/${p}`) || ['/resident/login', '/admin/login', '/security/login'].includes(pathname))) {
     return (
       <aside className="hidden w-64 flex-col border-r bg-background md:flex">
         <div className="flex h-16 items-center border-b px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
            <ShieldCheck className="h-6 w-6 text-primary" />
            <span className="">Outpassly</span>
            </Link>
        </div>
       </aside>
    );
  }

  return (
    <aside className="hidden w-64 flex-col border-r bg-background md:flex">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <ShieldCheck className="h-6 w-6 text-primary" />
          <span className="">Outpassly</span>
        </Link>
      </div>
      <div className="flex-1 overflow-auto py-2">
        <nav className="grid items-start px-4 text-sm font-medium">
            <Link
              href="/"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              )}
            >
              <Home className="h-4 w-4" />
              Home
            </Link>
          {linksToShow.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                pathname.startsWith(href) && href !== '/' && "bg-muted text-primary"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}
