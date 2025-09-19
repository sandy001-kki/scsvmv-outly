import Image from "next/image";
import { CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Pencil } from "lucide-react";

interface ProfileDetails {
    name: string;
    registerNo: string;
    course: string;
    academicYear: string;
    institution: string;
    dob: string;
    gender: string;
    fatherName: string;
    address: string;
    contact: string;
    email: string;
    parentContact: string;
}

interface ProfileCardProps {
    details: ProfileDetails;
}

export function ProfileCard({ details }: ProfileCardProps) {
    return (
        <CardContent>
            <div className="flex flex-col items-center gap-4">
                 <div className="relative">
                    <Avatar className="h-24 w-24">
                        <AvatarImage src="https://picsum.photos/seed/1/200/200" alt={details.name} data-ai-hint="profile picture" />
                        <AvatarFallback>{details.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <Button variant="outline" size="icon" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full">
                        <Pencil className="h-4 w-4" />
                        <span className="sr-only">Edit profile picture</span>
                    </Button>
                </div>
                <div className="text-center">
                    <h3 className="text-xl font-bold">{details.name}</h3>
                    <p className="text-sm text-muted-foreground">{details.registerNo}</p>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4">
                <ProfileField label="Course" value={details.course} />
                <ProfileField label="Academic Year / Semester / Section" value={details.academicYear} />
                <ProfileField label="Institution" value={details.institution} />
                <ProfileField label="D.O.B. / Gender" value={`${details.dob} / ${details.gender}`} />
                <ProfileField label="Father Name" value={details.fatherName} />
                <ProfileField label="Residential Address" value={details.address} />
                <ProfileField label="Student Contact Number / Email" value={`${details.contact} / ${details.email}`} />
                <ProfileField label="Parent Contact Number" value={details.parentContact} />
            </div>
        </CardContent>
    );
}

function ProfileField({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex flex-col">
            <span className="text-sm font-medium text-muted-foreground">{label}</span>
            <span className="text-base font-semibold">{value}</span>
        </div>
    )
}
