
import { ProfileCard } from '@/components/resident/profile-card';
import type { OutpassRequest, StudentProfile } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle2, User, Calendar, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

type PassDetails = OutpassRequest & { isValid: boolean };
type VerificationData = {
    passDetails: PassDetails;
    studentProfile: StudentProfile;
}

interface VerificationResultProps {
    data: VerificationData;
    onReset: () => void;
}

export function VerificationResult({ data, onReset }: VerificationResultProps) {
    const { passDetails, studentProfile } = data;
    const getCardBorderColor = () => {
        return passDetails.isValid ? "border-green-500" : "border-destructive";
    };
    
    return (
        <div className="space-y-6">
            <Card className={cn("transition-all border-2", getCardBorderColor())}>
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                    {passDetails.isValid ? (
                        <CheckCircle2 className="h-8 w-8 text-green-500" />
                    ) : (
                        <AlertCircle className="h-8 w-8 text-destructive" />
                    )}
                    <span className={cn(passDetails.isValid ? 'text-green-600' : 'text-destructive', 'text-2xl font-bold')}>
                        {passDetails.isValid ? "PASS IS VALID" : "PASS IS INVALID"}
                    </span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 text-sm">
                    <div className="flex items-center gap-4 p-3 rounded-md bg-muted">
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p>From: <span className="font-semibold">{new Date(passDetails.startTime).toLocaleString()}</span></p>
                            <p>To: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="font-semibold">{new Date(passDetails.endTime).toLocaleString()}</span></p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4 p-3 rounded-md bg-muted">
                        <FileText className="h-5 w-5 text-muted-foreground mt-1" />
                        <div>
                             <p className="text-muted-foreground">Reason:</p>
                             <p className="font-semibold">{passDetails.reason}</p>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="justify-between">
                    <p className="text-sm text-muted-foreground">Status: {passDetails.status}</p>
                    <p className="text-sm text-muted-foreground">ID: {passDetails.id}</p>
                </CardFooter>
            </Card>

            <ProfileCard details={studentProfile} />
            
            <Button onClick={onReset} className="w-full" size="lg">Scan Another Pass</Button>
        </div>
    )
}
