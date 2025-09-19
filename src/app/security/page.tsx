"use client";

import { VerifyForm } from "@/components/security/verify-form";
import { Logo } from "@/components/logo";

export default function SecurityDashboardPage() {
    return (
        <div className="container mx-auto max-w-2xl space-y-8">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                 <div className="md:hidden">
                    <Logo />
                </div>
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">Security Verification</h1>
                    <p className="text-muted-foreground">Scan a resident's QR code to verify their outpass.</p>
                </div>
                 <div className="hidden md:block">
                    <Logo />
                </div>
            </div>
            <VerifyForm />
        </div>
    )
}
