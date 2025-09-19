import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User } from "lucide-react";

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
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <User className="h-6 w-6" />
                    Student Profile
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
                    <ProfileField label="Student Name" value={details.name} />
                    <ProfileField label="Register No." value={details.registerNo} />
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
        </Card>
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
