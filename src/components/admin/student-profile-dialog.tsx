"use client";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { ProfileCard } from '@/components/resident/profile-card';
import type { StudentProfile } from '@/lib/data';

interface StudentProfileDialogProps {
  student: StudentProfile;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function StudentProfileDialog({ student, open, onOpenChange }: StudentProfileDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Student Profile</DialogTitle>
        </DialogHeader>
        <div className="max-h-[80vh] overflow-y-auto">
            <ProfileCard details={student} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
