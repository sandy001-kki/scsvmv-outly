export interface OutpassRequest {
  id: string;
  residentName: string;
  residentId: string;
  reason: string;
  startTime: Date;
  endTime: Date;
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: Date;
}

export let outpassRequests: OutpassRequest[] = [
    {
        id: 'OP-001',
        residentName: 'John Smith',
        residentId: 'emp-456',
        reason: 'Family emergency visit to hometown.',
        startTime: new Date(new Date().setDate(new Date().getDate() + 1)),
        endTime: new Date(new Date().setDate(new Date().getDate() + 3)),
        status: 'Approved',
        createdAt: new Date(new Date().setDate(new Date().getDate() - 2)),
    },
    {
        id: 'OP-002',
        residentName: 'Jane Doe',
        residentId: 'user-123',
        reason: 'Attending a tech conference in the city.',
        startTime: new Date(new Date().setDate(new Date().getDate() + 5)),
        endTime: new Date(new Date().setDate(new Date().getDate() + 6)),
        status: 'Pending',
        createdAt: new Date(new Date().setDate(new Date().getDate() - 1)),
    },
    {
        id: 'OP-003',
        residentName: 'Peter Jones',
        residentId: 'emp-789',
        reason: 'Personal leave for a short vacation.',
        startTime: new Date(new Date().setDate(new Date().getDate() - 4)),
        endTime: new Date(new Date().setDate(new Date().getDate() - 2)),
        status: 'Rejected',
        createdAt: new Date(new Date().setDate(new Date().getDate() - 5)),
    },
    {
        id: 'OP-004',
        residentName: 'Jane Doe',
        residentId: 'user-123',
        reason: 'Medical appointment.',
        startTime: new Date(new Date().setDate(new Date().getDate() - 7)),
        endTime: new Date(new Date().setDate(new Date().getDate() - 7)),
        status: 'Approved',
        createdAt: new Date(new Date().setDate(new Date().getDate() - 8)),
    }
];

// Functions to interact with the data
export async function getAllRequests(): Promise<OutpassRequest[]> {
  // sort by most recent
  return outpassRequests.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export async function getRequestsByResidentId(residentId: string): Promise<OutpassRequest[]> {
  return outpassRequests.filter(req => req.residentId === residentId).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export function addRequest(request: Omit<OutpassRequest, 'id' | 'status' | 'createdAt'>): void {
  const newRequest: OutpassRequest = {
    ...request,
    id: `OP-${String(outpassRequests.length + 1).padStart(3, '0')}`,
    status: 'Pending',
    createdAt: new Date(),
  };
  outpassRequests.push(newRequest);
}

export function updateRequestStatus(id: string, status: 'Approved' | 'Rejected'): void {
  const requestIndex = outpassRequests.findIndex(req => req.id === id);
  if (requestIndex !== -1) {
    outpassRequests[requestIndex].status = status;
  }
}
