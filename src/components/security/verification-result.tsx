
import { ProfileCard } from '@/components/resident/profile-card';
import type { OutpassRequest, StudentProfile } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle2, LogIn, LogOut, Info } from "lucide-react";
import { cn } from "@/lib/utils";

type VerificationResultType = 'valid_exit' | 'valid_entry' | 'already_exited' | 'already_entered' | 'invalid';
type PassDetails = OutpassRequest & { resultType: VerificationResultType, scanType?: 'exit' | 'entry' | 'none' };
type VerificationData = {
    passDetails: PassDetails;
    studentProfile: StudentProfile;
}

interface VerificationResultProps {
    data: VerificationData;
    onReset: () => void;
}

const resultConfig = {
    valid_exit: {
        title: "VALID FOR EXIT",
        icon: LogOut,
        color: "text-green-600",
        borderColor: "border-green-500",
        message: "Exit successfully logged."
    },
    valid_entry: {
        title: "VALID FOR ENTRY",
        icon: LogIn,
        color: "text-green-600",
        borderColor: "border-green-500",
        message: "Entry successfully logged."
    },
    already_exited: {
        title: "ALREADY EXITED",
        icon: Info,
        color: "text-orange-500",
        borderColor: "border-orange-500",
        message: "This pass has been used for exit. Awaiting entry scan."
    },
    already_entered: {
        title: "PASS COMPLETED",
        icon: CheckCircle2,
        color: "text-blue-500",
        borderColor: "border-blue-500",
        message: "This pass has already been used for exit and entry."
    },
    invalid: {
        title: "PASS IS INVALID",
        icon: AlertCircle,
        color: "text-destructive",
        borderColor: "border-destructive",
        message: "This pass is not approved, is expired, or is outside the allowed time window."
    }
}


export function VerificationResult({ data, onReset }: VerificationResultProps) {
    const { passDetails, studentProfile } = data;
    const config = resultConfig[passDetails.resultType];
    const Icon = config.icon;
    
    return (
        <div className="space-y-6">
            <Card className={cn("transition-all border-2", config.borderColor)}>
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                    <Icon className={cn("h-8 w-8", config.color)} />
                    <span className={cn('text-2xl font-bold', config.color)}>
                        {config.title}
                    </span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 text-sm">
                    <p className="text-center text-muted-foreground">{config.message}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex flex-col items-center p-3 rounded-md bg-muted">
                            <p className="text-muted-foreground">From</p>
                            <p className="font-semibold">{new Date(passDetails.startTime).toLocaleString()}</p>
                        </div>
                        <div className="flex flex-col items-center p-3 rounded-md bg-muted">
                            <p className="text-muted-foreground">To</p>
                            <p className="font-semibold">{new Date(passDetails.endTime).toLocaleString()}</p>
                        </div>
                        <div className="flex flex-col items-center p-3 rounded-md bg-muted">
                            <p className="text-muted-foreground">Checked Out</p>
                            <p className="font-semibold">{passDetails.exitTimestamp ? new Date(passDetails.exitTimestamp).toLocaleTimeString() : 'N/A'}</p>
                        </div>
                        <div className="flex flex-col items-center p-3 rounded-md bg-muted">
                            <p className="text-muted-foreground">Checked In</p>
                            <p className="font-semibold">{passDetails.entryTimestamp ? new Date(passDetails.entryTimestamp).toLocaleTimeString() : 'N/A'}</p>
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
