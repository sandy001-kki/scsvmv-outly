"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, ShieldCheck, LayoutDashboard, Shield, Users, Home } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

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

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const currentRole = pathname.split('/')[1];

  const linksToShow = navLinks[currentRole] || [];

  if (['', 'resident', 'admin', 'security'].every(p => !pathname.startsWith(`/${p}`) || ['/resident/login', '/admin/login', '/security/login'].includes(pathname))) {
    return (
        <header className="flex h-14 items-center gap-4 border-b bg-background px-4 md:hidden">
             <Link href="/" className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="h-6 w-6 text-primary" />
                <span className="">Outpassly</span>
            </Link>
        </header>
    )
  }

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-background px-4 md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="h-8 w-8">
            <Menu className="h-4 w-4" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href="/"
              className="mb-4 flex items-center gap-2 text-lg font-semibold"
              onClick={() => setOpen(false)}
            >
              <ShieldCheck className="h-6 w-6 text-primary" />
              <span className="">Outpassly</span>
            </Link>
             <Link
                href="/"
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
                )}
              >
                <Home className="h-5 w-5" />
                Home
              </Link>
            {linksToShow.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground",
                  pathname.startsWith(href) && href !== '/' && "text-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
      <Link href="/" className="flex items-center gap-2 font-semibold md:hidden">
        <ShieldCheck className="h-6 w-6 text-primary" />
        <span className="">Outpassly</span>
      </Link>
    </header>
  );
}
