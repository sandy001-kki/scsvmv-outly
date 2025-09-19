import { RequestForm } from "@/components/resident/request-form";
import { RequestsList } from "@/components/resident/requests-list";
import { getRequestsByResidentId } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProfileCard } from "@/components/resident/profile-card";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { User } from "lucide-react";


const MOCK_RESIDENT_ID = "user-123";
const MOCK_RESIDENT_DETAILS = {
    name: 'Jane Doe',
    registerNo: 'RA2111003010001',
    course: 'B.E. Computer Science and Engineering',
    academicYear: '2024-2025 / III / A',
    institution: 'SCSVMV UNIVERSITY CAMPUS (ENATHUR)',
    dob: '01/01/2003',
    gender: 'Female',
    fatherName: 'John Doe',
    address: '123, Main Street, Kanchipuram, Tamil Nadu - 631561',
    contact: '9876543210',
    email: 'jane.doe@example.com',
    parentContact: '9876543211',
};


export default async function ResidentDashboardPage() {
  const requests = await getRequestsByResidentId(MOCK_RESIDENT_ID);

  return (
    <div className="container mx-auto max-w-4xl space-y-8">
        
        <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">My Dashboard</h1>
            <p className="text-muted-foreground">Manage your profile and outpass requests.</p>
        </div>

        {/* New Outpass Request Section */}
        <Card>
            <CardHeader>
            <CardTitle>New Outpass Request</CardTitle>
            </CardHeader>
            <CardContent>
            <RequestForm residentId={MOCK_RESIDENT_ID} />
            </CardContent>
        </Card>

        {/* My Requests History Section */}
        <RequestsList requests={requests} />

        {/* Profile Section */}
        <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
                <Card>
                <AccordionTrigger className="p-6">
                    <div className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        <span className="font-semibold">Student Details</span>
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                    <ProfileCard details={MOCK_RESIDENT_DETAILS} />
                </AccordionContent>
                </Card>
            </AccordionItem>
        </Accordion>
    </div>
  );
}
