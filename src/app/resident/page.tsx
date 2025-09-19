import { RequestForm } from "@/components/resident/request-form";
import { RequestsList } from "@/components/resident/requests-list";
import { getRequestsByResidentId } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/logo";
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
    <div className="container mx-auto max-w-6xl space-y-8">
       <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">My Dashboard</h1>
            <p className="text-muted-foreground">Submit a new outpass request and track its status.</p>
          </div>
          <div className="hidden md:block">
            <Logo />
          </div>
       </div>
       
       <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="md:col-span-1">
                 <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                    <AccordionItem value="item-1">
                        <Card>
                        <AccordionTrigger className="p-6">
                             <CardTitle className="flex items-center gap-2 text-xl">
                                <User className="h-5 w-5" />
                                Student Profile
                            </CardTitle>
                        </AccordionTrigger>
                        <AccordionContent>
                           <ProfileCard details={MOCK_RESIDENT_DETAILS} />
                        </AccordionContent>
                        </Card>
                    </AccordionItem>
                </Accordion>
            </div>
            <div className="space-y-8 md:col-span-2">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    <div className="space-y-8">
                    <Card>
                        <CardHeader>
                        <CardTitle>New Outpass Request</CardTitle>
                        </CardHeader>
                        <CardContent>
                        <RequestForm residentId={MOCK_RESIDENT_ID} />
                        </CardContent>
                    </Card>
                    </div>
                    <div className="space-y-8">
                        <RequestsList requests={requests} />
                    </div>
                </div>
            </div>
       </div>
    </div>
  );
}
