import { RequestsTable } from "@/components/admin/requests-table";
import { Logo } from "@/components/logo";
import { getAllRequests } from "@/lib/data";

export default async function AdminDashboardPage() {
    const requests = await getAllRequests();
    
    return (
        <div className="container mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
                    <p className="text-muted-foreground">Manage and review all outpass requests.</p>
                </div>
                <div className="hidden md:block">
                    <Logo />
                </div>
            </div>
            <RequestsTable requests={requests} />
        </div>
    )
}
