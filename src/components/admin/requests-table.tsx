"use client";

import { useState, useTransition } from "react";
import type { OutpassRequest } from "@/lib/data";
import { updateOutpass } from "@/lib/actions";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Check, X, ChevronsUpDown, Loader2 } from "lucide-react";

type Status = "All" | "Pending" | "Approved" | "Rejected";

export function RequestsTable({ requests }: { requests: OutpassRequest[] }) {
  const [isPending, startTransition] = useTransition();
  const [filter, setFilter] = useState<Status>("All");
  
  const filteredRequests = requests.filter(req => filter === 'All' || req.status === filter);

  const handleUpdateStatus = (id: string, status: "Approved" | "Rejected") => {
    startTransition(async () => {
      await updateOutpass(id, status);
    });
  };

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
    <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>All Requests</CardTitle>
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="ml-auto">
                        Filter: {filter} <ChevronsUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuRadioGroup value={filter} onValueChange={(value) => setFilter(value as Status)}>
                        <DropdownMenuRadioItem value="All">All</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="Pending">Pending</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="Approved">Approved</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="Rejected">Rejected</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Resident</TableHead>
                    <TableHead className="hidden md:table-cell">Reason</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredRequests.length > 0 ? (
                        filteredRequests.map((req) => (
                            <TableRow key={req.id}>
                            <TableCell>
                                <div className="font-medium">{req.residentName}</div>
                                <div className="text-sm text-muted-foreground">{req.residentId}</div>
                            </TableCell>
                            <TableCell className="hidden md:table-cell max-w-xs truncate">{req.reason}</TableCell>
                            <TableCell>
                                <div className="text-sm">{new Date(req.startTime).toLocaleDateString()}</div>
                                <div className="text-sm text-muted-foreground">{new Date(req.endTime).toLocaleDateString()}</div>
                            </TableCell>
                            <TableCell>
                                <Badge variant={getStatusVariant(req.status)}>{req.status}</Badge>
                            </TableCell>
                            <TableCell>
                                {req.status === 'Pending' ? (
                                <div className="flex gap-2">
                                    <Button
                                        size="icon"
                                        variant="outline"
                                        className="h-8 w-8 bg-green-50 text-green-600 hover:bg-green-100 hover:text-green-700 border-green-200"
                                        onClick={() => handleUpdateStatus(req.id, 'Approved')}
                                        disabled={isPending}
                                    >
                                        <Check className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        size="icon"
                                        variant="outline"
                                        className="h-8 w-8 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 border-red-200"
                                        onClick={() => handleUpdateStatus(req.id, 'Rejected')}
                                        disabled={isPending}
                                    >
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                                ) : (
                                    <span className="text-sm text-muted-foreground">-</span>
                                )}
                            </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center h-24">
                                No requests found for this filter.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
  );
}
