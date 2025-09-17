"use client";

import { VerifyForm } from "@/components/security/verify-form";

export default function SecurityDashboardPage() {
    return (
        <div className="container mx-auto max-w-2xl space-y-8">
            <div className="space-y-2 text-center">
                <h1 className="text-3xl font-bold tracking-tight">Security Verification</h1>
                <p className="text-muted-foreground">Scan a resident's QR code to verify their outpass.</p>
            </div>
            <VerifyForm />
        </div>
    )
}
