"use client";

import type { OutpassRequest } from "@/lib/data";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { QrCodeDialog } from "./qr-code-dialog";
import { QrCode } from "lucide-react";

export function RequestsList({ requests }: { requests: OutpassRequest[] }) {
  const [selectedRequest, setSelectedRequest] = useState<OutpassRequest | null>(null);

  const getStatusVariant = (status: OutpassRequest["status"]) => {
    switch (status) {
      case "Approved":
        return "default";
      case "Pending":
        return "secondary";
      case "Rejected":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>My Requests</CardTitle>
          <CardDescription>A history of your past and current outpass requests.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Request ID</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.length > 0 ? (
                requests.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell>
                      <div className="font-medium">{req.id}</div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(req.createdAt).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(req.status)}>{req.status}</Badge>
                    </TableCell>
                    <TableCell>
                      {req.status === 'Approved' && (
                        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setSelectedRequest(req)}>
                          <QrCode className="h-4 w-4" />
                          <span className="sr-only">View QR Code</span>
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                    <TableCell colSpan={3} className="text-center h-24">
                        You have no outpass requests.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      {selectedRequest && (
        <QrCodeDialog
          request={selectedRequest}
          open={!!selectedRequest}
          onOpenChange={(isOpen) => !isOpen && setSelectedRequest(null)}
        />
      )}
    </>
  );
}
