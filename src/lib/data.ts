export interface OutpassRequest {
  id: string;
  residentName: string;
  residentId: string;
  reason: string;
  startTime: Date;
  endTime: Date;
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: Date;
  exitTimestamp: Date | null;
  entryTimestamp: Date | null;
  attachment?: string;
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
        exitTimestamp: null,
        entryTimestamp: null,
        attachment: 'doctor_note.pdf',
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
        exitTimestamp: null,
        entryTimestamp: null,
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
        exitTimestamp: null,
        entryTimestamp: null,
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
        exitTimestamp: new Date(new Date().setDate(new Date().getDate() - 7)),
        entryTimestamp: new Date(new Date().setDate(new Date().getDate() - 7)),
    }
];

export interface StudentProfile {
    id: string;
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

const studentProfiles: StudentProfile[] = [
    {
        id: 'user-123',
        name: 'Jane Doe',
        registerNo: 'SCSVMV-2024-0123',
        course: 'B.E. Computer Science and Engineering',
        academicYear: '2022-26 / IV / B',
        institution: 'Sri Chandrasekharendra Saraswathi Viswa Mahavidyalaya',
        dob: '15/08/2004',
        gender: 'Female',
        fatherName: 'John Doe',
        address: '123 University Quarters, Enathur, Kanchipuram',
        contact: '9876543210',
        email: 'jane.doe@university.edu',
        parentContact: '9876543211',
    },
    {
        id: 'emp-456',
        name: 'John Smith',
        registerNo: 'SCSVMV-2023-0456',
        course: 'B.Com General',
        academicYear: '2021-24 / VI / A',
        institution: 'Sri Chandrasekharendra Saraswathi Viswa Mahavidyalaya',
        dob: '20/05/2003',
        gender: 'Male',
        fatherName: 'Robert Smith',
        address: '456 University Quarters, Enathur, Kanchipuram',
        contact: '9988776655',
        email: 'john.smith@university.edu',
        parentContact: '9988776656',
    },
    {
        id: 'emp-789',
        name: 'Peter Jones',
        registerNo: 'SCSVMV-2025-0789',
        course: 'M.B.A',
        academicYear: '2023-25 / II / C',
        institution: 'Sri Chandrasekharendra Saraswathi Viswa Mahavidyalaya',
        dob: '10/11/2002',
        gender: 'Male',
        fatherName: 'David Jones',
        address: '789 University Quarters, Enathur, Kanchipuram',
        contact: '9786543210',
        email: 'peter.jones@university.edu',
        parentContact: '9786543211',
    },
];

// Functions to interact with the data
export async function getAllRequests(): Promise<OutpassRequest[]> {
  // sort by most recent
  return outpassRequests.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export async function getRequestsByResidentId(residentId: string): Promise<OutpassRequest[]> {
  return outpassRequests.filter(req => req.residentId === residentId).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export function addRequest(request: Omit<OutpassRequest, 'id' | 'status' | 'createdAt' | 'exitTimestamp' | 'entryTimestamp'>): void {
  const newRequest: OutpassRequest = {
    ...request,
    id: `OP-${String(outpassRequests.length + 1).padStart(3, '0')}`,
    status: 'Pending',
    createdAt: new Date(),
    exitTimestamp: null,
    entryTimestamp: null,
  };
  outpassRequests.push(newRequest);
}

export function updateRequestStatus(id: string, status: 'Approved' | 'Rejected'): void {
  const requestIndex = outpassRequests.findIndex(req => req.id === id);
  if (requestIndex !== -1) {
    outpassRequests[requestIndex].status = status;
  }
}

export function recordOutpassScan(id: string): 'exit' | 'entry' | 'error' {
    const requestIndex = outpassRequests.findIndex(req => req.id === id);
    if (requestIndex !== -1) {
        const request = outpassRequests[requestIndex];
        if (request.status === 'Approved') {
            if (!request.exitTimestamp) {
                outpassRequests[requestIndex].exitTimestamp = new Date();
                return 'exit';
            } else if (!request.entryTimestamp) {
                outpassRequests[requestIndex].entryTimestamp = new Date();
                return 'entry';
            }
        }
    }
    return 'error';
}

export async function getStudentProfileById(id: string): Promise<StudentProfile | null> {
    const profile = studentProfiles.find(p => p.id === id);
    if (profile) {
        // To avoid passing complex objects to client components
        return JSON.parse(JSON.stringify(profile));
    }
    return null;
}

export async function getStudentProfileByResidentId(residentId: string): Promise<StudentProfile | null> {
    const profile = studentProfiles.find(p => p.id === residentId);
    if (profile) {
        // To avoid passing complex objects to client components
        return JSON.parse(JSON.stringify(profile));
    }
    return null;
}
