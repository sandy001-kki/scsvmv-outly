import { RequestForm } from "@/components/resident/request-form";
import { RequestsList } from "@/components/resident/requests-list";
import { getRequestsByResidentId } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";


const MOCK_RESIDENT_ID = "user-123";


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
    </div>
  );
}
