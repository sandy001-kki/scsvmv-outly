"use server";

import { z } from "zod";
import { addRequest, updateRequestStatus, outpassRequests, getStudentProfileByResidentId } from "./data";
import { revalidatePath } from "next/cache";

const RequestSchema = z.object({
  id: z.string(),
  residentId: z.string(),
  reason: z.string().min(10, { message: "Reason must be at least 10 characters." }),
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
  status: z.enum(["Pending", "Approved", "Rejected"]),
  createdAt: z.string(),
});

const CreateRequestSchema = RequestSchema.pick({ residentId: true, reason: true, startTime: true, endTime: true }).refine(data => data.endTime > data.startTime, {
    message: "End date must be after start date.",
    path: ["endTime"],
});

export type State = {
  errors?: {
    reason?: string[];
    startTime?: string[];
    endTime?: string[];
  };
  message?: string | null;
};

export async function createOutpassRequest(prevState: State, formData: FormData) {
  const validatedFields = CreateRequestSchema.safeParse({
    residentId: formData.get("residentId"),
    reason: formData.get("reason"),
    startTime: formData.get("startTime"),
    endTime: formData.get("endTime"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Missing Fields. Failed to Create Request.",
    };
  }

  try {
    addRequest({
        ...validatedFields.data,
        residentName: 'Jane Doe', // Mock data
    });
  } catch (error) {
    return {
      message: 'Database Error: Failed to Create Request.',
    };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  return {
    errors: {},
    message: 'Outpass request created successfully.',
  };
}

export async function updateOutpass(id: string, status: 'Approved' | 'Rejected') {
    try {
        updateRequestStatus(id, status);
    } catch (error) {
        return { message: 'Database Error: Failed to Update Request Status.' };
    }
    revalidatePath('/');
    revalidatePath('/admin');
}

export async function getOutpassById(id: string) {
    const request = outpassRequests.find(req => req.id === id);
    if (request) {
        // To avoid passing Date objects to client components
        return JSON.parse(JSON.stringify(request));
    }
    return null;
}

export async function getStudentProfileByOutpassId(outpassId: string) {
    const request = outpassRequests.find(req => req.id === outpassId);
    if (!request) return null;
    
    return getStudentProfileByResidentId(request.residentId);
}