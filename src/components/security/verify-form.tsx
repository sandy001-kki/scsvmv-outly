"use client";

import { useState, useTransition } from "react";
import type { OutpassRequest } from "@/lib/data";
import { getOutpassById } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, Loader2, User, Calendar, FileText } from "lucide-radix-icon";
import { cn } from "@/lib/utils";

type PassDetails = OutpassRequest & { isValid: boolean };

export function VerifyForm() {
  const [isPending, startTransition] = useTransition();
  const [passId, setPassId] = useState("");
  const [passDetails, setPassDetails] = useState<PassDetails | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!passId) {
        setError("Please enter an Outpass ID.");
        return;
    }
    setError(null);
    setPassDetails(null);

    startTransition(async () => {
      const result: OutpassRequest | null = await getOutpassById(passId);
      if (result) {
        const now = new Date();
        const startTime = new Date(result.startTime);
        const endTime = new Date(result.endTime);
        const isValid = result.status === 'Approved' && now >= startTime && now <= endTime;
        setPassDetails({ ...result, isValid });
      } else {
        setError("Invalid Outpass ID. No request found.");
      }
    });
  };

  const getCardBorderColor = () => {
    if (!passDetails) return "";
    return passDetails.isValid ? "border-accent" : "border-destructive";
  };
  
  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="flex gap-4">
            <Input
                type="text"
                placeholder="Enter Outpass ID (e.g., OP-001)"
                value={passId}
                onChange={(e) => setPassId(e.target.value)}
                className="text-base"
            />
            <Button type="submit" disabled={isPending}>
                {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Verify"}
            </Button>
            </form>
        </CardContent>
      </Card>
      
      {error && <p className="text-sm font-medium text-destructive">{error}</p>}

      {passDetails && (
        <Card className={cn("transition-all", getCardBorderColor())}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {passDetails.isValid ? (
                <CheckCircle2 className="h-6 w-6 text-accent" />
              ) : (
                <AlertCircle className="h-6 w-6 text-destructive" />
              )}
              Verification Result
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
              <div className="flex items-center gap-4">
                <User className="h-5 w-5 text-muted-foreground" />
                <div className="text-sm">
                    <p className="font-semibold">{passDetails.residentName}</p>
                    <p className="text-muted-foreground">{passDetails.residentId}</p>
                </div>
              </div>
               <div className="flex items-center gap-4">
                <FileText className="h-5 w-5 text-muted-foreground" />
                <p className="text-sm">{passDetails.reason}</p>
              </div>
              <div className="flex items-center gap-4">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <div className="text-sm">
                    <p>From: {new Date(passDetails.startTime).toLocaleString()}</p>
                    <p>To: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{new Date(passDetails.endTime).toLocaleString()}</p>
                </div>
              </div>
          </CardContent>
          <CardFooter>
            {passDetails.isValid ? (
                 <p className="text-accent font-bold text-lg">PASS IS VALID</p>
            ): (
                 <p className="text-destructive font-bold text-lg">PASS IS INVALID</p>
            )}
            <p className="text-sm text-muted-foreground ml-auto">Status: {passDetails.status}</p>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
