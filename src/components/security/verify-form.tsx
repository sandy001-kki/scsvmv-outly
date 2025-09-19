"use client";

import { useState, useTransition, useEffect, useRef, useCallback } from "react";
import type { OutpassRequest, StudentProfile } from "@/lib/data";
import { getOutpassById, getStudentProfileByOutpassId, recordOutpassScan } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, CameraOff, ScanLine, SwitchCamera } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "../ui/skeleton";
import jsQR from "jsqr";
import { VerificationResult } from "./verification-result";

type VerificationResultType = 'valid_exit' | 'valid_entry' | 'already_exited' | 'already_entered' | 'invalid';
type PassDetails = OutpassRequest & { resultType: VerificationResultType, scanType?: 'exit' | 'entry' | 'none' };
type VerificationData = {
    passDetails: PassDetails;
    studentProfile: StudentProfile;
}

export function VerifyForm() {
  const [isPending, startTransition] = useTransition();
  const [verificationData, setVerificationData] = useState<VerificationData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [isScanning, setIsScanning] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  const getCameraStream = useCallback(async () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode } });
      setHasCameraPermission(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setHasCameraPermission(false);
      toast({
        variant: 'destructive',
        title: 'Camera Access Denied',
        description: 'Please enable camera permissions in your browser settings to use this feature.',
      });
    }
  }, [facingMode, toast]);

  useEffect(() => {
    getCameraStream();

    return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [getCameraStream]);

  useEffect(() => {
    let animationFrameId: number;

    const scanQrCode = () => {
        if (isScanning && videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            const context = canvas.getContext('2d');
            
            if (context) {
                canvas.height = video.videoHeight;
                canvas.width = video.videoWidth;
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
                const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
                const code = jsQR(imageData.data, imageData.width, imageData.height, {
                    inversionAttempts: "dontInvert",
                });

                if (code) {
                    setIsScanning(false); // Stop scanning once a code is found
                    handleVerification(code.data);
                }
            }
        }
        if (isScanning) {
            animationFrameId = requestAnimationFrame(scanQrCode);
        }
    };

    if(hasCameraPermission && !isPending){
      animationFrameId = requestAnimationFrame(scanQrCode);
    }
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasCameraPermission, isPending, isScanning]);

  const handleVerification = (passId: string) => {
    if (!passId || isPending) return;

    setError(null);
    setVerificationData(null);

    startTransition(async () => {
      const passResult: OutpassRequest | null = await getOutpassById(passId);
      if (!passResult) {
        setError("Invalid Outpass ID. No request found.");
        toast({ variant: "destructive", title: "Verification Failed", description: "Invalid Outpass ID." });
        setIsScanning(true); // Resume scanning
        return;
      }

      const profileResult: StudentProfile | null = await getStudentProfileByOutpassId(passId);
      if (!profileResult) {
        setError("Student profile not found for this outpass.");
        toast({ variant: "destructive", title: "Verification Failed", description: "Student profile not found." });
        setIsScanning(true); // Resume scanning
        return;
      }

      const now = new Date();
      const startTime = new Date(passResult.startTime);
      const endTime = new Date(passResult.endTime);
      let resultType: VerificationResultType = 'invalid';
      let scanType: 'exit' | 'entry' | 'none' = 'none';

      if (passResult.status === 'Approved' && now >= startTime && now <= endTime) {
        if (!passResult.exitTimestamp) {
            resultType = 'valid_exit';
            scanType = 'exit';
        } else if (!passResult.entryTimestamp) {
            resultType = 'valid_entry';
            scanType = 'entry';
        } else {
            resultType = 'already_entered';
        }
      } else if (passResult.status === 'Approved' && passResult.exitTimestamp && !passResult.entryTimestamp) {
        // Allow entry even if time is expired
        resultType = 'valid_entry';
        scanType = 'entry';
      }

      if (scanType !== 'none') {
          const scanResult = await recordOutpassScan(passId);
          if (scanResult.success) {
            toast({
                title: `Scan Recorded`,
                description: `Student ${scanType} successfully logged.`,
                variant: 'default',
            });
            // Re-fetch pass details to get updated timestamps
             const updatedPassResult: OutpassRequest | null = await getOutpassById(passId);
             if(updatedPassResult) {
                setVerificationData({
                    passDetails: { ...updatedPassResult, resultType, scanType },
                    studentProfile: profileResult
                });
             }
          } else {
             setError("Failed to record scan. Please try again.");
             toast({ variant: "destructive", title: "Action Failed", description: "Could not record scan." });
             setIsScanning(true); // Resume scanning
          }
      } else {
         setVerificationData({
            passDetails: { ...passResult, resultType, scanType },
            studentProfile: profileResult
         });
      }
    });
  };

  const handleSwitchCamera = () => {
      setFacingMode(prev => prev === 'environment' ? 'user' : 'environment');
  };
  
  const handleReset = () => {
    setVerificationData(null);
    setError(null);
    setIsScanning(true); // Resume scanning
  }
  
  if (isPending) {
     return (
        <div className="flex items-center justify-center gap-2 text-muted-foreground h-48">
          <Loader2 className="h-8 w-8 animate-spin" />
          <span className="text-lg">Verifying...</span>
        </div>
      );
  }

  if (verificationData) {
    return <VerificationResult data={verificationData} onReset={handleReset} />
  }

  return (
    <Card>
        <CardContent className="pt-6 relative">
             <div className="aspect-video w-full overflow-hidden rounded-md bg-muted flex items-center justify-center relative">
                {hasCameraPermission === null && <Skeleton className="h-full w-full" />}
                {hasCameraPermission === false && <div className="flex flex-col items-center gap-2 text-muted-foreground"><CameraOff className="h-12 w-12" /><span>No Camera Access</span></div>}
                 <video ref={videoRef} className={cn("w-full h-full object-cover", { 'hidden': !hasCameraPermission })} autoPlay playsInline muted />
                 <canvas ref={canvasRef} className="hidden" />
                  {hasCameraPermission && (
                    <>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <ScanLine className="h-1/2 w-1/2 text-white/20 animate-pulse" />
                        </div>
                         <Button
                            size="icon"
                            variant="outline"
                            className="absolute bottom-4 right-4 h-10 w-10 bg-black/50 hover:bg-black/70 text-white border-white/50"
                            onClick={handleSwitchCamera}
                            disabled={!isScanning}
                        >
                            <SwitchCamera className="h-5 w-5" />
                            <span className="sr-only">Switch Camera</span>
                        </Button>
                    </>
                  )}
             </div>
             {error && <p className="text-sm font-medium text-destructive mt-2 text-center">{error}</p>}
        </CardContent>
    </Card>
  );
}
