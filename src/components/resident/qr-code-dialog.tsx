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

interface QrCodeDialogProps {
  request: OutpassRequest;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QrCodeDialog({ request, open, onOpenChange }: QrCodeDialogProps) {
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(request.id)}`;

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
          <Image
            src={qrCodeUrl}
            alt={`QR Code for outpass ${request.id}`}
            width={250}
            height={250}
            className="rounded-lg"
          />
        </div>
        <div className="text-center text-sm text-muted-foreground">
            <strong>ID:</strong> {request.id}
        </div>
      </DialogContent>
    </Dialog>
  );
}
