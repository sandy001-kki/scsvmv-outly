"use client";

import Image from 'next/image';
import type { OutpassRequest } from '@/lib/data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Skeleton } from '../ui/skeleton';

interface QrCodeDialogProps {
  request: OutpassRequest;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QrCodeDialog({ request, open, onOpenChange }: QrCodeDialogProps) {
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);

  useEffect(() => {
    if (request?.id) {
      QRCode.toDataURL(request.id, { width: 250 })
        .then(url => {
          setQrCodeUrl(url);
        })
        .catch(err => {
          console.error(err);
        });
    }
  }, [request?.id]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Outpass QR Code</DialogTitle>
          <DialogDescription>
            Show this QR code to security for verification.
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center justify-center p-4">
          {qrCodeUrl ? (
            <Image
              src={qrCodeUrl}
              alt={`QR Code for outpass ${request.id}`}
              width={250}
              height={250}
              className="rounded-lg"
            />
          ) : (
            <Skeleton className="h-[250px] w-[250px]" />
          )}
        </div>
        <div className="text-center text-sm text-muted-foreground">
            <strong>ID:</strong> {request.id}
        </div>
      </DialogContent>
    </Dialog>
  );
}
