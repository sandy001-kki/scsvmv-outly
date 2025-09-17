"use client";

import { useState, useTransition, useEffect, useRef, useCallback } from "react";
import type { OutpassRequest } from "@/lib/data";
import { getOutpassById } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, Loader2, User, Calendar, FileText, CameraOff, ScanLine, SwitchCamera } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "../ui/skeleton";
import jsQR from "jsqr";

type PassDetails = OutpassRequest & { isValid: boolean };

export function VerifyForm() {
  const [isPending, startTransition] = useTransition();
  const [passDetails, setPassDetails] = useState<PassDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  const getCameraStream = useCallback(async () => {
    // Stop any existing stream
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
        if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA && canvasRef.current) {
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
                    handleVerification(code.data);
                }
            }
        }
        animationFrameId = requestAnimationFrame(scanQrCode);
    };

    if(hasCameraPermission && !passDetails && !isPending){
      animationFrameId = requestAnimationFrame(scanQrCode);
    }
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasCameraPermission, isPending, passDetails]);

  const handleVerification = (passId: string) => {
    if (!passId || isPending) return;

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
        toast({
          variant: "destructive",
          title: "Verification Failed",
          description: "Invalid Outpass ID. No request found.",
        });
        setTimeout(() => setError(null), 3000);
      }
    });
  };

  const handleSwitchCamera = () => {
      setFacingMode(prev => prev === 'environment' ? 'user' : 'environment');
  };
  
  const getCardBorderColor = () => {
    if (!passDetails) return "";
    return passDetails.isValid ? "border-accent" : "border-destructive";
  };
  
  return (
    <div className="space-y-6">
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
                            >
                                <SwitchCamera className="h-5 w-5" />
                                <span className="sr-only">Switch Camera</span>
                            </Button>
                        </>
                      )}
                 </div>
            </CardContent>
             {passDetails && (
                 <CardFooter>
                    <Button onClick={() => setPassDetails(null)} className="w-full" variant="outline">Scan Another Pass</Button>
                </CardFooter>
            )}
        </Card>
      
      {error && <p className="text-sm font-medium text-destructive">{error}</p>}

      {isPending && !passDetails && (
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Verifying...</span>
        </div>
      )}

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
