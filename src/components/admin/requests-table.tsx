"use client";

import { useState, useTransition } from "react";
import type { OutpassRequest, StudentProfile } from "@/lib/data";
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
import { Check, X, ChevronsUpDown, LogIn, LogOut } from "lucide-react";
import { StudentProfileDialog } from "./student-profile-dialog";
import { getStudentProfileById } from "@/lib/data";

type Status = "All" | "Pending" | "Approved" | "Rejected";

export function RequestsTable({ requests }: { requests: OutpassRequest[] }) {
  const [isPending, startTransition] = useTransition();
  const [filter, setFilter] = useState<Status>("All");
  const [selectedStudent, setSelectedStudent] = useState<StudentProfile | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const filteredRequests = requests.filter(req => filter === 'All' || req.status === filter);

  const handleUpdateStatus = (id: string, status: "Approved" | "Rejected") => {
    startTransition(async () => {
      await updateOutpass(id, status);
    });
  };

  const handleViewProfile = async (residentId: string) => {
    const profile = await getStudentProfileById(residentId);
    if (profile) {
        setSelectedStudent(profile);
        setIsDialogOpen(true);
    }
  }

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

  const formatTimestamp = (date: Date | null) => {
      if (!date) return '-';
      return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  return (
    <>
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
                        <TableHead className="hidden md:table-cell">Duration</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="hidden sm:table-cell text-center">Checked Out</TableHead>
                        <TableHead className="hidden sm:table-cell text-center">Checked In</TableHead>
                        <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredRequests.length > 0 ? (
                            filteredRequests.map((req) => (
                                <TableRow key={req.id}>
                                <TableCell>
                                    <Button variant="link" className="p-0 h-auto font-medium" onClick={() => handleViewProfile(req.residentId)}>
                                        {req.residentName}
                                    </Button>
                                    <div className="text-sm text-muted-foreground">{req.residentId}</div>
                                </TableCell>
                                <TableCell className="hidden md:table-cell">
                                    <div className="text-sm">{new Date(req.startTime).toLocaleDateString()}</div>
                                    <div className="text-sm text-muted-foreground">{new Date(req.endTime).toLocaleDateString()}</div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={getStatusVariant(req.status)}>{req.status}</Badge>
                                </TableCell>
                                <TableCell className="hidden sm:table-cell text-center">
                                    {req.exitTimestamp ? (
                                        <div className="flex items-center justify-center gap-2">
                                            <LogOut className="h-4 w-4 text-green-600"/>
                                            <span>{formatTimestamp(req.exitTimestamp)}</span>
                                        </div>
                                    ): ('-')}
                                </TableCell>
                                 <TableCell className="hidden sm:table-cell text-center">
                                    {req.entryTimestamp ? (
                                        <div className="flex items-center justify-center gap-2">
                                            <LogIn className="h-4 w-4 text-blue-600"/>
                                            <span>{formatTimestamp(req.entryTimestamp)}</span>
                                        </div>
                                    ): ('-')}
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
                                            title="Approve"
                                        >
                                            <Check className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            size="icon"
                                            variant="outline"
                                            className="h-8 w-8 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 border-red-200"
                                            onClick={() => handleUpdateStatus(req.id, 'Rejected')}
                                            disabled={isPending}
                                            title="Reject"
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
                                <TableCell colSpan={6} className="text-center h-24">
                                    No requests found for this filter.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
        {selectedStudent && (
            <StudentProfileDialog
                student={selectedStudent}
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
            />
        )}
    </>
  );
}
