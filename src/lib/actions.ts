"use server";

import { z } from "zod";
import { addRequest, updateRequestStatus, outpassRequests, getStudentProfileByResidentId, recordOutpassScan as recordScan } from "./data";
import { revalidatePath } from "next/cache";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp", "application/pdf"];


const RequestSchema = z.object({
  id: z.string(),
  residentId: z.string(),
  reason: z.string().min(10, { message: "Reason must be at least 10 characters." }),
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
  status: z.enum(["Pending", "Approved", "Rejected"]),
  createdAt: z.string(),
  attachment: z.any().optional()
});

const CreateRequestSchema = RequestSchema.pick({ residentId: true, reason: true, startTime: true, endTime: true, attachment: true }).refine(data => data.endTime > data.startTime, {
    message: "End date must be after start date.",
    path: ["endTime"],
}).refine(data => !data.attachment || data.attachment.size <= MAX_FILE_SIZE, {
    message: `File is too big. Max size is 5MB.`,
    path: ["attachment"]
}).refine(data => !data.attachment || data.attachment.size === 0 || ACCEPTED_FILE_TYPES.includes(data.attachment.type), {
    message: "Invalid file type. Only JPG, PNG, WebP and PDF files are accepted.",
    path: ["attachment"]
});

export type State = {
  errors?: {
    reason?: string[];
    startTime?: string[];
    endTime?: string[];
    attachment?: string[];
  };
  message?: string | null;
};

export async function createOutpassRequest(prevState: State, formData: FormData) {
    const file = formData.get('attachment') as File;

  const validatedFields = CreateRequestSchema.safeParse({
    residentId: formData.get("residentId"),
    reason: formData.get("reason"),
    startTime: formData.get("startTime"),
    endTime: formData.get("endTime"),
    attachment: file.size > 0 ? file : undefined,
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Missing Fields. Failed to Create Request.",
    };
  }
  
  const { attachment, ...rest } = validatedFields.data;

  try {
    addRequest({
        ...rest,
        attachment: attachment?.name,
        residentName: 'Jane Doe', // Mock data
    });
  } catch (error) {
    return {
      message: 'Database Error: Failed to Create Request.',
    };
  }

  revalidatePath("/resident");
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
    revalidatePath('/resident');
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

export async function recordOutpassScan(outpassId: string) {
    try {
        const result = recordScan(outpassId);
        if (result !== 'error') {
            revalidatePath('/admin');
            revalidatePath('/security');
            return { success: true, type: result };
        }
        return { success: false, message: 'Failed to record scan.' };
    } catch (error) {
        return { success: false, message: 'Database Error: Failed to record scan.' };
    }
}
