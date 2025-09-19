
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, User, Users } from 'lucide-react';
import { Logo } from '@/components/logo';

const roles = [
  {
    name: 'Student',
    href: '/resident/login',
    icon: <User className="h-10 w-10 text-primary" />,
    description: 'Access your dashboard, submit and track outpass requests.',
  },
  {
    name: 'Admin',
    href: '/admin/login',
    icon: <Users className="h-10 w-10 text-primary" />,
    description: 'Manage all student requests and system settings.',
  },
  {
    name: 'Security',
    href: '/security/login',
    icon: <Shield className="h-10 w-10 text-primary" />,
    description: 'Verify outpasses and manage entry/exit logs.',
  },
];

export default function RoleSelectionPage() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-10rem)]">
      <div className="flex-grow flex items-center justify-center">
        <div className="container mx-auto max-w-4xl space-y-8 px-4">
          <div className="flex flex-col items-center space-y-4">
            <Logo />
            <div className="space-y-2 text-center">
                <h1 className="text-4xl font-bold tracking-tight">Welcome to Student local outpass</h1>
                <p className="text-lg text-muted-foreground">
                Please select your role to proceed.
                </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {roles.map((role) => (
              <Card key={role.name} className="flex transform-gpu flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <CardHeader className="flex flex-col items-center gap-4 text-center">
                  {role.icon}
                  <CardTitle className="text-2xl">{role.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col text-center">
                  <p className="flex-1 text-muted-foreground">{role.description}</p>
                  <Button asChild className="mt-6">
                    <Link href={role.href}>
                      Login <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
           <div className="pt-8 text-center text-sm text-muted-foreground">
                <Link href="https://kanchiuniv.ac.in/" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                kanchiuniv.ac.in
                </Link>
            </div>
        </div>
      </div>
    </div>
  );
}
