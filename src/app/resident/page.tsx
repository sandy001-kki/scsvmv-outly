import { RequestForm } from "@/components/resident/request-form";
import { RequestsList } from "@/components/resident/requests-list";
import { getRequestsByResidentId } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/logo";
import { ProfileCard } from "@/components/resident/profile-card";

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
    <div className="container mx-auto max-w-5xl space-y-8">
       <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">My Dashboard</h1>
            <p className="text-muted-foreground">Submit a new outpass request and track its status.</p>
          </div>
          <div className="hidden md:block">
            <Logo />
          </div>
       </div>

       <ProfileCard details={MOCK_RESIDENT_DETAILS} />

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
  );
}
